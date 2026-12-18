// Package protondb reads community reports from ProtonDB and derives the best
// Proton version for a Steam game. It is intentionally network-only and does
// not depend on the database or the UI.
package protondb

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

const (
	reportsURL        = "https://www.proton-pulse.com/data/%s/latest.json"
	fallbackReportURL = "https://protondb.max-p.me/games/%s/reports/"
	summaryURL        = "https://www.protondb.com/api/v1/reports/summaries/%s.json"
	countsURL         = "https://www.protondb.com/data/counts.json"
	liveReportsURL    = "https://www.protondb.com/data/reports/%s/app/%s.json"
	cacheTTL          = 15 * time.Minute
)

// Report is one community compatibility report.
type Report struct {
	Rating        string `json:"rating"`
	ProtonVersion string `json:"protonVersion"`
	GPU           string `json:"gpu"`
	CPU           string `json:"cpu"`
	Device        string `json:"device"`
	Timestamp     int64  `json:"timestamp"`
}

// RecentReport is a compact report chip for the UI.
type RecentReport struct {
	Rating        string `json:"rating"`
	ProtonVersion string `json:"proton_version"`
	GPU           string `json:"gpu,omitempty"`
	Timestamp     int64  `json:"timestamp"`
}

// BuildRanking summarizes reports over the longer hardware-matched window.
type BuildRanking struct {
	Version         string `json:"version"`
	PositiveReports int    `json:"positive_reports"`
	NegativeReports int    `json:"negative_reports"`
}

// BuildCategory ranks versions under one explicit hardware and time filter.
type BuildCategory struct {
	ID           string         `json:"id"`
	Hardware     string         `json:"hardware"`
	Years        int            `json:"years"`
	Reports      int            `json:"reports"`
	RankedBuilds []BuildRanking `json:"ranked_builds,omitempty"`
}

// Intelligence is the derived ProtonDB summary shown in game details.
type Intelligence struct {
	Summary             string          `json:"summary,omitempty"`
	AppID               string          `json:"app_id"`
	SteamAppName        string          `json:"steam_app_name,omitempty"`
	Available           bool            `json:"available"`
	Tier                string          `json:"tier"`
	Confidence          string          `json:"confidence,omitempty"`
	TotalReports        int             `json:"total_reports"`
	Recommended         string          `json:"recommended,omitempty"`
	RecommendedTier     string          `json:"recommended_tier,omitempty"`
	SampleSize          int             `json:"sample_size,omitempty"`
	PositiveReports     int             `json:"positive_reports,omitempty"`
	HardwareReports     int             `json:"hardware_reports,omitempty"`
	HardwareYears       int             `json:"hardware_years,omitempty"`
	RecommendationYears int             `json:"recommendation_years,omitempty"`
	RankedBuilds        []BuildRanking  `json:"ranked_builds,omitempty"`
	BuildCategories     []BuildCategory `json:"build_categories,omitempty"`
	NativeAvailable     bool            `json:"native_available,omitempty"`
	Basis               string          `json:"basis,omitempty"`
	Hardware            string          `json:"hardware,omitempty"`
	Recent              []RecentReport  `json:"recent,omitempty"`
	URL                 string          `json:"url"`
	Error               string          `json:"error,omitempty"`
}

type summary struct {
	Tier             string `json:"tier"`
	ProvisionalTier  string `json:"provisionalTier"`
	BestReportedTier string `json:"bestReportedTier"`
	TrendingTier     string `json:"trendingTier"`
	Confidence       string `json:"confidence"`
	Total            int    `json:"total"`
}

type cached struct {
	value   Intelligence
	expires time.Time
}

// Client fetches and caches ProtonDB intelligence.
type Client struct {
	ReportsURL         string
	FallbackReportsURL string
	SummaryURL         string
	CountsURL          string
	LiveReportsURL     string
	HTTP               *http.Client

	mu    sync.Mutex
	cache map[string]cached
}

func NewClient() *Client {
	return &Client{
		ReportsURL:         reportsURL,
		FallbackReportsURL: fallbackReportURL,
		SummaryURL:         summaryURL,
		CountsURL:          countsURL,
		LiveReportsURL:     liveReportsURL,
		HTTP:               &http.Client{Timeout: 10 * time.Second},
		cache:              make(map[string]cached),
	}
}

// Fetch returns the ProtonDB intelligence for a Steam AppID.
func (c *Client) Fetch(ctx context.Context, appID string) (Intelligence, error) {
	appID = strings.TrimSpace(appID)
	if appID == "" {
		return Intelligence{}, fmt.Errorf("protondb: empty app id")
	}
	if c == nil {
		return Intelligence{}, fmt.Errorf("protondb: client is not configured")
	}

	c.mu.Lock()
	if entry, ok := c.cache[appID]; ok && time.Now().Before(entry.expires) {
		c.mu.Unlock()
		return entry.value, nil
	}
	c.mu.Unlock()

	intel := Intelligence{
		AppID: appID,
		URL:   "https://www.protondb.com/app/" + appID,
	}
	type summaryResponse struct {
		value summary
		err   error
	}
	summaries := make(chan summaryResponse, 1)
	go func() {
		value, err := c.fetchSummary(ctx, appID)
		summaries <- summaryResponse{value, err}
	}()
	var reports []Report
	var reportsErr error
	if c.LiveReportsURL != "" && c.CountsURL != "" {
		reports, reportsErr = c.fetchLiveReports(ctx, appID)
	} else {
		reports, reportsErr = c.fetchReports(ctx, c.ReportsURL, appID)
	}
	if c.LiveReportsURL == "" && len(reports) == 0 && c.FallbackReportsURL != "" {
		// Prefer the monthly mirror. The legacy mirror can still cover older titles.
		if fallback, fallbackErr := c.fetchReports(ctx, c.FallbackReportsURL, appID); len(fallback) > 0 {
			reports = fallback
			reportsErr = nil
		} else if fallbackErr != nil && reportsErr == nil {
			reportsErr = fallbackErr
		}
	}
	if len(reports) > 0 {
		deriveForHardware(&intel, reports, detectHardware())
	}
	storeSummary := <-summaries
	if storeSummary.err == nil {
		value := storeSummary.value
		officialTier := normalizedTier(value.Tier)
		if officialTier == "" || officialTier == "pending" {
			if provisional := normalizedTier(value.ProvisionalTier); provisional != "" {
				officialTier = provisional
			}
		}
		if officialTier == "" {
			officialTier = normalizedTier(value.BestReportedTier)
		}
		if officialTier != "" && len(reports) == 0 && c.LiveReportsURL == "" {
			intel.Available = true
			intel.Tier = officialTier
			intel.NativeAvailable = intel.NativeAvailable || officialTier == "native"
			if value.Confidence != "" {
				intel.Confidence = value.Confidence
			}
		}
		// Keep ProtonDB's all-time total separate from the smaller, filtered
		// report window used to derive a current build recommendation.
		if value.Total > 0 {
			intel.TotalReports = value.Total
		}
	}
	if !intel.Available && storeSummary.err != nil {
		if reportsErr != nil {
			return Intelligence{}, reportsErr
		}
		return Intelligence{}, storeSummary.err
	}
	if intel.Basis == "" {
		intel.Basis = "The available reports do not indicate a specific Proton version."
	}

	c.mu.Lock()
	c.cache[appID] = cached{value: intel, expires: time.Now().Add(cacheTTL)}
	c.mu.Unlock()
	return intel, nil
}

type reportCounts struct {
	Reports   int64 `json:"reports"`
	Timestamp int64 `json:"timestamp"`
}

type liveReportPage struct {
	Page    int      `json:"page"`
	PerPage int      `json:"perPage"`
	Reports []Report `json:"reports"`
}

// fetchLiveReports follows ProtonDB's current paged report endpoint. The
// legacy mirrors are deliberately not used when this endpoint is configured:
// they can contain only years-old reports and produce false recommendations.
func (c *Client) fetchLiveReports(ctx context.Context, appID string) ([]Report, error) {
	counts, err := c.fetchCounts(ctx)
	if err != nil {
		return nil, err
	}
	if counts.Reports <= 0 || counts.Timestamp <= 0 {
		return nil, fmt.Errorf("protondb: invalid report index")
	}
	const pageSize = 40
	pages := int((counts.Reports + pageSize - 1) / pageSize)
	if pages > 20 {
		pages = 20
	}
	all := make([]Report, 0, min(pages*pageSize, 1000))
	for page := 1; page <= pages; page++ {
		if page > 1 {
			timer := time.NewTimer(450 * time.Millisecond)
			select {
			case <-ctx.Done():
				timer.Stop()
				return nil, ctx.Err()
			case <-timer.C:
			}
		}
		hash := protonReportHash(appID, counts.Reports, counts.Timestamp, page)
		endpoint := fmt.Sprintf(c.LiveReportsURL, "pc", hash)
		request, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
		if err != nil {
			return nil, err
		}
		request.Header.Set("User-Agent", "Playnux/1.0 (+https://github.com/playnux-launcher)")
		request.Header.Set("Accept", "application/json")
		response, err := c.client().Do(request)
		if err != nil {
			return nil, fmt.Errorf("protondb: fetch report page %d: %w", page, err)
		}
		var payload liveReportPage
		decodeErr := json.NewDecoder(io.LimitReader(response.Body, 8<<20)).Decode(&payload)
		response.Body.Close()
		if response.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("protondb: report page %d returned status %d", page, response.StatusCode)
		}
		if decodeErr != nil {
			return nil, fmt.Errorf("protondb: decode report page %d: %w", page, decodeErr)
		}
		all = append(all, payload.Reports...)
		if payload.PerPage > 0 && len(payload.Reports) < payload.PerPage {
			break
		}
	}
	return all, nil
}

func (c *Client) fetchCounts(ctx context.Context) (reportCounts, error) {
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, c.CountsURL, nil)
	if err != nil {
		return reportCounts{}, err
	}
	request.Header.Set("User-Agent", "Playnux/1.0 (+https://github.com/playnux-launcher)")
	request.Header.Set("Accept", "application/json")
	response, err := c.client().Do(request)
	if err != nil {
		return reportCounts{}, fmt.Errorf("protondb: fetch report index: %w", err)
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		return reportCounts{}, fmt.Errorf("protondb: report index returned status %d", response.StatusCode)
	}
	var counts reportCounts
	if err := json.NewDecoder(io.LimitReader(response.Body, 1<<20)).Decode(&counts); err != nil {
		return reportCounts{}, fmt.Errorf("protondb: decode report index: %w", err)
	}
	return counts, nil
}

func protonReportHash(appID string, reports, timestamp int64, page int) string {
	id, _ := strconv.ParseInt(appID, 10, 64)
	first := fmt.Sprintf("%dp%d", reports, id*(reports%timestamp))
	second := fmt.Sprintf("%sp%d", appID, int64(page)*(id%timestamp))
	value := "p" + first + "*vRT" + second + "undefinedm"
	var hash uint32
	for _, char := range []byte(value) {
		hash = hash*31 + uint32(char)
	}
	signed := int32(hash)
	if signed < 0 {
		return strconv.FormatInt(-int64(signed), 10)
	}
	return strconv.FormatInt(int64(signed), 10)
}

func (c *Client) fetchReports(ctx context.Context, template, appID string) ([]Report, error) {
	endpoint := fmt.Sprintf(template, appID)
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
	if err != nil {
		return nil, err
	}
	request.Header.Set("User-Agent", "Playnux/1.0 (+https://github.com/playnux-launcher)")
	request.Header.Set("Accept", "application/json")

	response, err := c.client().Do(request)
	if err != nil {
		return nil, fmt.Errorf("protondb: %w", err)
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("protondb: reports returned status %d", response.StatusCode)
	}
	body, err := io.ReadAll(io.LimitReader(response.Body, 16<<20))
	if err != nil {
		return nil, err
	}
	if len(strings.TrimSpace(string(body))) == 0 || strings.TrimSpace(string(body)) == "null" {
		return nil, nil
	}
	var reports []Report
	if err := json.Unmarshal(body, &reports); err != nil {
		return nil, fmt.Errorf("protondb: decode reports: %w", err)
	}
	return reports, nil
}

func (c *Client) fetchSummary(ctx context.Context, appID string) (summary, error) {
	endpoint := fmt.Sprintf(c.SummaryURL, appID)
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
	if err != nil {
		return summary{}, err
	}
	request.Header.Set("User-Agent", "Playnux/1.0 (+https://github.com/playnux-launcher)")
	request.Header.Set("Accept", "application/json")

	response, err := c.client().Do(request)
	if err != nil {
		return summary{}, fmt.Errorf("protondb: %w", err)
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		return summary{}, fmt.Errorf("protondb: summary returned status %d", response.StatusCode)
	}
	var value summary
	if err := json.NewDecoder(io.LimitReader(response.Body, 1<<20)).Decode(&value); err != nil {
		return summary{}, err
	}
	return value, nil
}

func (c *Client) client() *http.Client {
	if c.HTTP != nil {
		return c.HTTP
	}
	return http.DefaultClient
}

func derive(intel *Intelligence, reports []Report) {
	deriveForHardware(intel, reports, hardware{})
}

type hardware struct{ gpuVendor, cpuVendor string }

func detectHardware() hardware {
	var result hardware
	if data, err := os.ReadFile("/proc/cpuinfo"); err == nil {
		lower := strings.ToLower(string(data))
		switch {
		case strings.Contains(lower, "authenticamd") || strings.Contains(lower, "amd"):
			result.cpuVendor = "amd"
		case strings.Contains(lower, "genuineintel") || strings.Contains(lower, "intel"):
			result.cpuVendor = "intel"
		}
	}
	if devices, err := filepath.Glob("/sys/bus/pci/devices/*/vendor"); err == nil {
		for _, path := range devices {
			class, classErr := os.ReadFile(filepath.Join(filepath.Dir(path), "class"))
			if classErr != nil || !strings.HasPrefix(strings.TrimSpace(string(class)), "0x03") {
				continue
			}
			data, err := os.ReadFile(path)
			if err != nil {
				continue
			}
			switch strings.TrimSpace(string(data)) {
			case "0x1002":
				result.gpuVendor = "amd"
			case "0x10de":
				if result.gpuVendor == "" {
					result.gpuVendor = "nvidia"
				}
			case "0x8086":
				if result.gpuVendor == "" {
					result.gpuVendor = "intel"
				}
			}
			if result.gpuVendor == "amd" {
				break
			}
		}
	}
	return result
}

func vendorOf(value string) string {
	value = strings.ToLower(value)
	switch {
	case strings.Contains(value, "amd"), strings.Contains(value, "radeon"):
		return "amd"
	case strings.Contains(value, "nvidia"), strings.Contains(value, "geforce"):
		return "nvidia"
	case strings.Contains(value, "intel"), strings.Contains(value, "arc "):
		return "intel"
	default:
		return ""
	}
}

func deriveForHardware(intel *Intelligence, reports []Report, target hardware) {
	pcReports := make([]Report, 0, len(reports))
	for _, report := range reports {
		rating := normalizedTier(report.Rating)
		if rating == "" || rating == "pending" {
			continue
		}
		if isDeckReport(report.Device) {
			continue
		}
		report.Rating = rating
		pcReports = append(pcReports, report)
	}
	if len(pcReports) == 0 {
		return
	}
	sort.SliceStable(pcReports, func(i, j int) bool { return pcReports[i].Timestamp > pcReports[j].Timestamp })
	// Progressively broaden evidence in the requested order: matching CPU+GPU
	// over 1, 2, then 3 years; matching CPU only; then all PC reports. Old builds
	// outside the three-year window are never presented as current recommendations.
	now := time.Now().Unix()
	within := func(years int) []Report {
		cutoff := time.Now().AddDate(-years, 0, 0).Unix()
		result := make([]Report, 0, len(pcReports))
		for _, report := range pcReports {
			if report.Timestamp >= cutoff && report.Timestamp <= now+86400 {
				result = append(result, report)
			}
		}
		return result
	}
	byVendor := func(reports []Report, cpu, gpu string) []Report {
		result := make([]Report, 0, len(reports))
		for _, report := range reports {
			if cpu != "" && vendorOf(report.CPU) != cpu {
				continue
			}
			if gpu != "" && vendorOf(report.GPU) != gpu {
				continue
			}
			result = append(result, report)
		}
		return result
	}
	threeYears := within(3)
	hardwareLabel := hardwareDescription(target.cpuVendor, target.gpuVendor)
	if target.cpuVendor != "" && target.gpuVendor != "" {
		oneYearHardware := byVendor(within(1), target.cpuVendor, target.gpuVendor)
		threeYearHardware := byVendor(threeYears, target.cpuVendor, target.gpuVendor)
		intel.BuildCategories = append(intel.BuildCategories,
			BuildCategory{ID: "hardware_1y", Hardware: hardwareLabel, Years: 1, Reports: len(oneYearHardware), RankedBuilds: rankBuilds(oneYearHardware)},
			BuildCategory{ID: "hardware_3y", Hardware: hardwareLabel, Years: 3, Reports: len(threeYearHardware), RankedBuilds: rankBuilds(threeYearHardware)},
		)
	} else {
		intel.BuildCategories = append(intel.BuildCategories,
			BuildCategory{ID: "hardware_1y", Hardware: "Hardware not detected", Years: 1},
			BuildCategory{ID: "hardware_3y", Hardware: "Hardware not detected", Years: 3},
		)
	}
	intel.BuildCategories = append(intel.BuildCategories,
		BuildCategory{ID: "all_pc_3y", Hardware: "All PC", Years: 3, Reports: len(threeYears), RankedBuilds: rankBuilds(threeYears)},
	)
	var selected []Report
	yearsUsed := 3
	scopeCPU, scopeGPU := target.cpuVendor, target.gpuVendor
	for _, years := range []int{1, 2, 3} {
		window := within(years)
		matching := byVendor(window, target.cpuVendor, target.gpuVendor)
		if len(matching) >= 3 && hasRecommendation(matching) {
			selected, yearsUsed = matching, years
			hardwareLabel = hardwareDescription(target.cpuVendor, target.gpuVendor)
			break
		}
	}
	if len(selected) == 0 && target.cpuVendor != "" {
		matching := byVendor(threeYears, target.cpuVendor, "")
		if len(matching) >= 3 && hasRecommendation(matching) {
			selected, hardwareLabel = matching, hardwareDescription(target.cpuVendor, "")
			scopeGPU = ""
		}
	}
	if len(selected) == 0 && len(threeYears) >= 3 && hasRecommendation(threeYears) {
		selected = threeYears
		hardwareLabel = ""
		scopeCPU, scopeGPU = "", ""
	}
	longWindow := byVendor(threeYears, scopeCPU, scopeGPU)
	intel.HardwareYears = 3
	intel.HardwareReports = len(longWindow)
	intel.RankedBuilds = rankBuilds(longWindow)
	if len(selected) == 0 && len(threeYears) > 0 {
		selected = threeYears
		yearsUsed = 3
		scopeCPU, scopeGPU = "", ""
		hardwareLabel = ""
	}
	if len(selected) == 0 {
		intel.Basis = "There are not enough positive PC reports from the last three years to recommend a Proton build."
		return
	}

	intel.Available = true
	intel.TotalReports = len(selected)
	intel.Hardware = hardwareLabel
	intel.Tier = winningTier(selected)
	intel.Confidence = confidenceFor(len(selected))
	intel.NativeAvailable = intel.Tier == "native"
	const sampleLimit = 100
	sample := selected[:min(sampleLimit, len(selected))]
	intel.SampleSize = len(sample)
	intel.Recent = make([]RecentReport, 0, min(len(sample), 10))
	type versionScore struct {
		version  string
		positive int
		negative int
		gold     int
		platinum int
	}
	tallies := make(map[string]*versionScore)
	var ranked []*versionScore
	for _, report := range sample {
		version := displayVersion(report.ProtonVersion)
		if len(intel.Recent) < 10 && (report.Rating == "gold" || report.Rating == "platinum") {
			intel.Recent = append(intel.Recent, RecentReport{
				Rating: report.Rating, ProtonVersion: version, GPU: report.GPU, Timestamp: report.Timestamp,
			})
		}
		if report.Rating == "native" {
			intel.NativeAvailable = true
			continue
		}
		if !exactProtonBuild.MatchString(version) {
			continue
		}
		key := strings.NewReplacer(" ", "", "-x86_64", "", "-arm64", "").Replace(strings.ToLower(version))
		entry := tallies[key]
		if entry == nil {
			entry = &versionScore{version: version}
			tallies[key] = entry
			ranked = append(ranked, entry)
		}
		switch report.Rating {
		case "platinum", "gold":
			entry.positive++
			if report.Rating == "platinum" {
				entry.platinum++
			} else {
				entry.gold++
			}
		case "silver", "bronze", "borked":
			entry.negative++
		}
	}
	var best *versionScore
	for _, candidate := range ranked {
		score := candidate.positive - candidate.negative
		if candidate.positive >= 3 && candidate.positive >= 2*candidate.negative &&
			(best == nil || score > best.positive-best.negative ||
				(score == best.positive-best.negative && candidate.positive > best.positive)) {
			best = candidate
		}
	}
	if best != nil {
		intel.Recommended = best.version
		if best.platinum >= best.gold {
			intel.RecommendedTier = "platinum"
		} else {
			intel.RecommendedTier = "gold"
		}
		intel.PositiveReports = best.positive
		intel.RecommendationYears = yearsUsed
		intel.Basis = fmt.Sprintf("%d Gold or Platinum reports for this build in the past %d year(s).", best.positive, yearsUsed)
		if intel.Hardware != "" {
			intel.Basis += " Filtered for " + intel.Hardware + "."
		}
	} else {
		intel.Tier = "pending"
		intel.Basis = "There are not enough positive PC reports from the last three years to recommend a Proton build."
	}

}

func rankBuilds(reports []Report) []BuildRanking {
	type score struct {
		version  string
		positive int
		negative int
		latest   int64
	}
	byVersion := make(map[string]*score)
	for _, report := range reports {
		version := displayVersion(report.ProtonVersion)
		if !exactProtonBuild.MatchString(version) {
			continue
		}
		entry := byVersion[version]
		if entry == nil {
			entry = &score{version: version}
			byVersion[version] = entry
		}
		if report.Timestamp > entry.latest {
			entry.latest = report.Timestamp
		}
		switch report.Rating {
		case "gold", "platinum":
			entry.positive++
		case "silver", "bronze", "borked":
			entry.negative++
		}
	}
	entries := make([]*score, 0, len(byVersion))
	for _, entry := range byVersion {
		entries = append(entries, entry)
	}
	sort.Slice(entries, func(i, j int) bool {
		if entries[i].positive != entries[j].positive {
			return entries[i].positive > entries[j].positive
		}
		if entries[i].negative != entries[j].negative {
			return entries[i].negative < entries[j].negative
		}
		if entries[i].latest != entries[j].latest {
			return entries[i].latest > entries[j].latest
		}
		return entries[i].version < entries[j].version
	})
	if len(entries) > 5 {
		entries = entries[:5]
	}
	ranked := make([]BuildRanking, 0, len(entries))
	for _, entry := range entries {
		ranked = append(ranked, BuildRanking{Version: entry.version, PositiveReports: entry.positive, NegativeReports: entry.negative})
	}
	return ranked
}

func isDeckReport(device string) bool {
	value := strings.ToLower(strings.TrimSpace(device))
	return strings.Contains(value, "deck") || strings.Contains(value, "handheld")
}

func hardwareDescription(cpu, gpu string) string {
	parts := make([]string, 0, 2)
	if cpu != "" {
		parts = append(parts, strings.ToUpper(cpu)+" CPU")
	}
	if gpu != "" {
		parts = append(parts, strings.ToUpper(gpu)+" GPU")
	}
	return strings.Join(parts, " + ")
}

func hasRecommendation(reports []Report) bool {
	type score struct{ positive, negative int }
	versions := make(map[string]*score)
	for _, report := range reports {
		version := displayVersion(report.ProtonVersion)
		if !exactProtonBuild.MatchString(version) {
			continue
		}
		key := strings.ToLower(strings.ReplaceAll(version, " ", ""))
		entry := versions[key]
		if entry == nil {
			entry = &score{}
			versions[key] = entry
		}
		switch report.Rating {
		case "gold", "platinum":
			entry.positive++
		case "silver", "bronze", "borked":
			entry.negative++
		}
	}
	for _, entry := range versions {
		if entry.positive >= 3 && entry.positive >= 2*entry.negative {
			return true
		}
	}
	return false
}

func winningTier(reports []Report) string {
	limit := len(reports)
	if limit > 30 {
		limit = 30
	}
	counts := make(map[string]int)
	for _, report := range reports[:limit] {
		counts[report.Rating]++
	}
	best := ""
	for tier, count := range counts {
		if best == "" || count > counts[best] || (count == counts[best] && tierRank(tier) > tierRank(best)) {
			best = tier
		}
	}
	return best
}

func confidenceFor(count int) string {
	switch {
	case count >= 50:
		return "strong"
	case count >= 20:
		return "high"
	case count >= 10:
		return "moderate"
	case count >= 3:
		return "low"
	default:
		return "inadequate"
	}
}

func tierRank(tier string) int {
	switch tier {
	case "native":
		return 6
	case "platinum":
		return 5
	case "gold":
		return 4
	case "silver":
		return 3
	case "bronze":
		return 2
	case "borked":
		return 1
	}
	return 0
}

func normalizedTier(value string) string {
	value = strings.ToLower(strings.TrimSpace(value))
	switch value {
	case "platinum", "gold", "silver", "bronze", "borked", "pending", "native":
		return value
	}
	return ""
}

var (
	reportedValveBuild   = regexp.MustCompile(`(?i)^(?:proton[ -]*)?(\d+\.\d+(?:-\d+[a-z]?)?)$`)
	reportedGEBuild      = regexp.MustCompile(`(?i)^ge[- ]proton[ -]*(\d+-\d+[a-z]?)$`)
	reportedArchitecture = regexp.MustCompile(`(?i)-(x86_64(?:_v[0-9]+)?|arm64|aarch64)$`)
	exactProtonBuild     = regexp.MustCompile(`^(Proton \d+\.\d+-\d+[a-z]?|GE-Proton \d+-\d+[a-z]?)$`)
)

func displayVersion(value string) string {
	value = reportedArchitecture.ReplaceAllString(strings.TrimSpace(value), "")
	switch strings.ToLower(value) {
	case "experimental", "proton experimental", "proton - experimental", "proton-experimental":
		return "Proton Experimental"
	case "hotfix", "proton hotfix", "proton - hotfix", "proton-hotfix":
		return "Proton Hotfix"
	}
	if match := reportedValveBuild.FindStringSubmatch(value); match != nil {
		return "Proton " + strings.ToLower(match[1])
	}
	if match := reportedGEBuild.FindStringSubmatch(value); match != nil {
		return "GE-Proton " + strings.ToLower(match[1])
	}
	return ""
}

// UnmarshalJSON accepts timestamps encoded as numbers or strings.
func (r *Report) UnmarshalJSON(data []byte) error {
	var raw struct {
		Rating        string          `json:"rating"`
		ProtonVersion string          `json:"protonVersion"`
		GPU           string          `json:"gpu"`
		CPU           string          `json:"cpu"`
		Device        json.RawMessage `json:"device"`
		Timestamp     json.RawMessage `json:"timestamp"`
		Responses     struct {
			Verdict           string `json:"verdict"`
			VerdictOOB        string `json:"verdictOob"`
			ProtonVersion     string `json:"protonVersion"`
			AudioFaults       string `json:"audioFaults"`
			GraphicalFaults   string `json:"graphicalFaults"`
			InputFaults       string `json:"inputFaults"`
			PerformanceFaults string `json:"performanceFaults"`
			SaveGameFaults    string `json:"saveGameFaults"`
			StabilityFaults   string `json:"stabilityFaults"`
			WindowingFaults   string `json:"windowingFaults"`
		} `json:"responses"`
	}
	if err := json.Unmarshal(data, &raw); err != nil {
		return err
	}
	r.Rating = raw.Rating
	r.ProtonVersion = raw.ProtonVersion
	r.GPU = raw.GPU
	r.CPU = raw.CPU
	if len(raw.Device) > 0 {
		_ = json.Unmarshal(raw.Device, &r.Device)
	}
	r.Timestamp = parseTimestamp(raw.Timestamp)
	var hardware struct {
		Type     string `json:"hardwareType"`
		Inferred struct {
			Steam struct {
				CPU string `json:"cpu"`
				GPU string `json:"gpu"`
			} `json:"steam"`
		} `json:"inferred"`
	}
	if len(raw.Device) > 0 && raw.Device[0] == '{' {
		_ = json.Unmarshal(raw.Device, &hardware)
	}
	if r.ProtonVersion == "" {
		r.ProtonVersion = raw.Responses.ProtonVersion
	}
	if r.CPU == "" {
		r.CPU = hardware.Inferred.Steam.CPU
	}
	if r.GPU == "" {
		r.GPU = hardware.Inferred.Steam.GPU
	}
	if r.Device == "" {
		r.Device = hardware.Type
	}
	if r.Rating == "" {
		switch strings.ToLower(strings.TrimSpace(raw.Responses.Verdict)) {
		case "yes":
			r.Rating = "gold"
			faults := []string{raw.Responses.AudioFaults, raw.Responses.GraphicalFaults, raw.Responses.InputFaults,
				raw.Responses.PerformanceFaults, raw.Responses.SaveGameFaults, raw.Responses.StabilityFaults, raw.Responses.WindowingFaults}
			clean := strings.EqualFold(raw.Responses.VerdictOOB, "yes")
			for _, fault := range faults {
				if fault != "" && !strings.EqualFold(fault, "no") {
					clean = false
					break
				}
			}
			if clean {
				r.Rating = "platinum"
			}
		case "no":
			r.Rating = "borked"
		}
	}
	return nil
}

func parseTimestamp(raw json.RawMessage) int64 {
	value := strings.Trim(strings.TrimSpace(string(raw)), `"`)
	if value == "" || value == "null" {
		return 0
	}
	if parsed, err := time.Parse(time.RFC3339, value); err == nil {
		return parsed.Unix()
	}
	if parsed, err := strconv.ParseFloat(value, 64); err == nil {
		if parsed >= 1e12 {
			parsed /= 1000
		}
		return int64(parsed)
	}
	return 0
}
