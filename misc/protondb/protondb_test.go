package protondb

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/playnux/core/plugins/api"
)

func TestDisplayVersionCanonicalizesReportedBuilds(t *testing.T) {
	tests := []struct {
		input, want string
	}{
		{"10.0-3", "Proton 10.0-3"},
		{"Proton 10.0-3", "Proton 10.0-3"},
		{"proton-10.0-3-x86_64", "Proton 10.0-3"},
		{"GE-Proton11-11", "GE-Proton 11-11"},
		{"GE-Proton 11-11-x86_64", "GE-Proton 11-11"},
		{"Proton 4.11-7", "Proton 4.11-7"},
		{"unknown-build", ""},
	}
	for _, test := range tests {
		if got := displayVersion(test.input); got != test.want {
			t.Errorf("displayVersion(%q) = %q, want %q", test.input, got, test.want)
		}
	}
}

func TestProtonReportHashMatchesProtonDBPageToken(t *testing.T) {
	if got := protonReportHash("678960", 464478, 1797136733, 1); got != "67587186" {
		t.Fatalf("report hash = %q, want %q", got, "67587186")
	}
}

func TestBuildRankingMergesNormalizedVersionNames(t *testing.T) {
	ranked := rankBuilds([]Report{
		{Rating: "gold", ProtonVersion: "10.0-3"},
		{Rating: "platinum", ProtonVersion: "Proton 10.0-3"},
		{Rating: "borked", ProtonVersion: "GE-Proton11-11"},
	})
	if len(ranked) != 2 || ranked[0].Version != "Proton 10.0-3" || ranked[0].PositiveReports != 2 ||
		ranked[1].Version != "GE-Proton 11-11" || ranked[1].NegativeReports != 1 {
		t.Fatalf("ranked builds = %+v", ranked)
	}
}

func TestBuildCategoriesUseHardwareWindowsAndAllPCWindow(t *testing.T) {
	now := time.Now().Unix()
	reports := []Report{
		{Rating: "gold", ProtonVersion: "10.0-3", CPU: "AMD Ryzen", GPU: "AMD Radeon", Timestamp: now - 10*86400},
		{Rating: "platinum", ProtonVersion: "10.0-3", CPU: "AMD Ryzen", GPU: "AMD Radeon", Timestamp: now - 20*86400},
		{Rating: "silver", ProtonVersion: "9.0-4", CPU: "AMD Ryzen", GPU: "AMD Radeon", Timestamp: now - 400*86400},
		{Rating: "gold", ProtonVersion: "8.0-5", CPU: "Intel Core", GPU: "NVIDIA GeForce", Timestamp: now - 800*86400},
	}
	var intel Intelligence
	deriveForHardware(&intel, reports, hardware{cpuVendor: "amd", gpuVendor: "amd"})
	if len(intel.BuildCategories) != 3 {
		t.Fatalf("categories = %+v", intel.BuildCategories)
	}
	lastYear := intel.BuildCategories[0]
	if lastYear.ID != "hardware_1y" || lastYear.Reports != 2 || len(lastYear.RankedBuilds) == 0 || lastYear.RankedBuilds[0].Version != "Proton 10.0-3" {
		t.Fatalf("last-year hardware category = %+v", lastYear)
	}
	threeYearsHardware := intel.BuildCategories[1]
	if threeYearsHardware.Reports != 3 || len(threeYearsHardware.RankedBuilds) < 2 {
		t.Fatalf("three-year hardware category = %+v", threeYearsHardware)
	}
	allPC := intel.BuildCategories[2]
	if allPC.ID != "all_pc_3y" || allPC.Reports != 4 || len(allPC.RankedBuilds) < 3 {
		t.Fatalf("all-PC category = %+v", allPC)
	}
}

func TestRecommendationRecordsTheSelectedEvidenceWindow(t *testing.T) {
	now := time.Now().Unix()
	reports := []Report{
		{Rating: "gold", ProtonVersion: "10.0-3", CPU: "AMD Ryzen", GPU: "AMD Radeon", Timestamp: now - 10*86400},
		{Rating: "gold", ProtonVersion: "10.0-3", CPU: "AMD Ryzen", GPU: "AMD Radeon", Timestamp: now - 20*86400},
		{Rating: "platinum", ProtonVersion: "10.0-3", CPU: "AMD Ryzen", GPU: "AMD Radeon", Timestamp: now - 30*86400},
	}
	var intel Intelligence
	deriveForHardware(&intel, reports, hardware{cpuVendor: "amd", gpuVendor: "amd"})
	if intel.Recommended == "" || intel.RecommendationYears != 1 {
		t.Fatalf("recommendation window = %d years for %+v", intel.RecommendationYears, intel)
	}
}

func TestFetchDerivesRecommendationFromRecentPositiveReports(t *testing.T) {
	now := time.Now().Unix()
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/summary/123.json" {
			_, _ = w.Write([]byte(`{}`))
			return
		}
		if r.URL.Path != "/games/123/reports/" {
			t.Fatalf("unexpected path: %s", r.URL.Path)
		}
		w.Header().Set("Content-Type", "application/json")
		reports := []string{
			fmt.Sprintf(`{"rating":"borked","protonVersion":"Proton 8.0","timestamp":%d}`, now),
			fmt.Sprintf(`{"rating":"gold","protonVersion":"Proton 9.0-3","timestamp":"%d"}`, now-1),
		}
		for i := 2; i < 10; i++ {
			reports = append(reports, fmt.Sprintf(`{"rating":"platinum","protonVersion":"GE-Proton 9-24","timestamp":%d}`, now-int64(i)))
		}
		_, _ = w.Write([]byte("[" + strings.Join(reports, ",") + "]"))
	}))
	defer server.Close()

	client := NewClient()
	client.LiveReportsURL = ""
	client.CountsURL = ""
	client.ReportsURL = server.URL + "/games/%s/reports/"
	client.SummaryURL = server.URL + "/summary/%s.json"
	intel, err := client.Fetch(context.Background(), "123")
	if err != nil {
		t.Fatal(err)
	}
	if !intel.Available || intel.Tier != "platinum" {
		t.Fatalf("intelligence = %+v", intel)
	}
	if intel.Recommended != "GE-Proton 9-24" || intel.RecommendedTier != "platinum" || intel.PositiveReports != 8 {
		t.Fatalf("recommendation = %q (%s)", intel.Recommended, intel.RecommendedTier)
	}
	if intel.TotalReports != 10 || len(intel.Recent) != 9 {
		t.Fatalf("reports = %d recent=%d", intel.TotalReports, len(intel.Recent))
	}
	if intel.Recent[0].Rating != "gold" || intel.Recent[0].Timestamp != now-1 {
		t.Fatalf("recent = %+v", intel.Recent)
	}
	if intel.URL != "https://www.protondb.com/app/123" {
		t.Fatalf("url = %q", intel.URL)
	}
}

func TestFetchKeepsOfficialTotalSeparateFromRecommendationSample(t *testing.T) {
	now := time.Now().Unix()
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch {
		case r.URL.Path == "/summary/678960.json":
			_, _ = w.Write([]byte(`{"tier":"gold","total":223}`))
		case r.URL.Path == "/data/counts.json":
			_, _ = fmt.Fprintf(w, `{"reports":40,"timestamp":%d}`, now)
		case strings.HasPrefix(r.URL.Path, "/data/reports/pc/app/"):
			_, _ = fmt.Fprintf(w, `{"page":1,"perPage":40,"reports":[{"rating":"gold","protonVersion":"10.0-3","timestamp":%d},{"rating":"platinum","protonVersion":"10.0-3","timestamp":%d},{"rating":"gold","protonVersion":"10.0-3","timestamp":%d}]}`, now, now-1, now-2)
		default:
			t.Fatalf("unexpected path: %s", r.URL.Path)
		}
	}))
	defer server.Close()

	client := NewClient()
	client.CountsURL = server.URL + "/data/counts.json"
	client.LiveReportsURL = server.URL + "/data/reports/%s/app/%s.json"
	client.SummaryURL = server.URL + "/summary/%s.json"
	intel, err := client.Fetch(context.Background(), "678960")
	if err != nil {
		t.Fatal(err)
	}
	if intel.TotalReports != 223 {
		t.Fatalf("official total = %d, want 223 (recommendation sample was %d)", intel.TotalReports, intel.PositiveReports)
	}
	if intel.PositiveReports != 3 || intel.Recommended != "Proton 10.0-3" {
		t.Fatalf("recommendation sample = %+v", intel)
	}
}

func TestFetchUsesFallbackReportsWhenLegacyDatasetIsEmpty(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/games/555/reports/":
			_, _ = w.Write([]byte(`[]`))
		case "/pulse/555/latest.json":
			_, _ = w.Write([]byte(fmt.Sprintf(`[{"rating":"platinum","protonVersion":"GE-Proton 9-24","timestamp":%d}]`, time.Now().Unix())))
		case "/summary/555.json":
			_, _ = w.Write([]byte(`{"tier":"native"}`))
		default:
			t.Fatalf("unexpected path: %s", r.URL.Path)
		}
	}))
	defer server.Close()

	client := NewClient()
	client.LiveReportsURL = ""
	client.CountsURL = ""
	client.ReportsURL = server.URL + "/games/%s/reports/"
	client.FallbackReportsURL = server.URL + "/pulse/%s/latest.json"
	client.SummaryURL = server.URL + "/summary/%s.json"
	intel, err := client.Fetch(context.Background(), "555")
	if err != nil {
		t.Fatal(err)
	}
	if !intel.Available || intel.Tier != "pending" || intel.NativeAvailable || intel.Recommended != "" || len(intel.Recent) != 1 {
		t.Fatalf("intelligence = %+v", intel)
	}
}

func TestFetchFallsBackToSummaryWhenReportsAreUnavailable(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/games/999/reports/", "/pulse/999/latest.json":
			http.Error(w, "not found", http.StatusNotFound)
		case "/summary/999.json":
			w.Header().Set("Content-Type", "application/json")
			_, _ = w.Write([]byte(`{"tier":"silver","confidence":"moderate","total":12}`))
		default:
			t.Fatalf("unexpected path: %s", r.URL.Path)
		}
	}))
	defer server.Close()

	client := NewClient()
	client.LiveReportsURL = ""
	client.CountsURL = ""
	client.ReportsURL = server.URL + "/games/%s/reports/"
	client.FallbackReportsURL = server.URL + "/pulse/%s/latest.json"
	client.SummaryURL = server.URL + "/summary/%s.json"
	intel, err := client.Fetch(context.Background(), "999")
	if err != nil {
		t.Fatal(err)
	}
	if !intel.Available || intel.Tier != "silver" || intel.TotalReports != 12 {
		t.Fatalf("intelligence = %+v", intel)
	}
	if intel.Recommended != "" || intel.Basis == "" {
		t.Fatalf("expected no recommendation with explicit fallback basis: %+v", intel)
	}
}

func TestRecommendationRejectsSparseAndConflictingReports(t *testing.T) {
	now := time.Now().Unix()
	for _, counts := range [][2]int{{2, 0}, {8, 5}} {
		reports := make([]Report, 0, counts[0]+counts[1])
		for i := 0; i < counts[0]; i++ {
			reports = append(reports, Report{Rating: "gold", ProtonVersion: "GE-Proton11-11", Timestamp: now})
		}
		for i := 0; i < counts[1]; i++ {
			reports = append(reports, Report{Rating: "borked", ProtonVersion: "GE-Proton11-11", Timestamp: now})
		}
		var intel Intelligence
		derive(&intel, reports)
		if intel.Recommended != "" || len(intel.Recent) == 0 {
			t.Fatalf("expected reports without a recommendation for %v, got %+v", counts, intel)
		}
	}
}

type fakeGameDataAPI struct {
	game   map[string]json.RawMessage
	stored map[string]json.RawMessage
	update pluginapi.GameDataUpdate
}

func (f *fakeGameDataAPI) GetGameData(context.Context, string, ...string) (pluginapi.GameData, error) {
	fields := make(map[string]json.RawMessage, len(f.stored))
	for key, value := range f.stored {
		fields[key] = value
	}
	return pluginapi.GameData{
		Game: f.game,
		Plugins: map[string]pluginapi.PluginGameData{
			"protondb": {Fields: fields},
		},
	}, nil
}

func (f *fakeGameDataAPI) AddGameData(_ context.Context, _ string, update pluginapi.GameDataUpdate) (pluginapi.GameData, error) {
	f.update = update
	if f.stored == nil {
		f.stored = map[string]json.RawMessage{}
	}
	for key, value := range update.Fields {
		f.stored[key] = value
	}
	return f.GetGameData(context.Background(), "")
}

func (f *fakeGameDataAPI) GetGameLaunch(context.Context, string) (pluginapi.GameLaunch, error) {
	return pluginapi.GameLaunch{}, nil
}

func (f *fakeGameDataAPI) AddGameLaunch(context.Context, string, pluginapi.GameLaunchUpdate) (pluginapi.GameLaunch, error) {
	return pluginapi.GameLaunch{}, nil
}

func TestRefreshGameDataLinksSteamGameAppIDAndStoresSnapshot(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/games/620/reports/":
			_, _ = w.Write([]byte(`[]`))
		case "/summary/620.json":
			_, _ = w.Write([]byte(`{"tier":"gold","total":7}`))
		default:
			t.Fatalf("unexpected path: %s", r.URL.Path)
		}
	}))
	defer server.Close()

	client := NewClient()
	client.LiveReportsURL = ""
	client.CountsURL = ""
	client.ReportsURL = server.URL + "/games/%s/reports/"
	client.FallbackReportsURL = ""
	client.SummaryURL = server.URL + "/summary/%s.json"

	api := &fakeGameDataAPI{game: map[string]json.RawMessage{
		"id":        json.RawMessage(`"game-1"`),
		"plugin_id": json.RawMessage(`"steam"`),
		"game_id":   json.RawMessage(`"620"`),
		"name":      json.RawMessage(`"Portal 2"`),
	}}
	plugin := &Plugin{client: client, gameData: api}
	if err := plugin.RefreshGameData(context.Background(), "game-1"); err != nil {
		t.Fatal(err)
	}
	var link struct {
		AppID string `json:"app_id"`
		Name  string `json:"name"`
	}
	if err := json.Unmarshal(api.stored["steam_app"], &link); err != nil {
		t.Fatalf("steam_app not stored: %v", err)
	}
	if link.AppID != "620" || link.Name != "Portal 2" {
		t.Fatalf("steam_app = %+v", link)
	}
	var intel Intelligence
	if err := json.Unmarshal(api.stored["protondb"], &intel); err != nil {
		t.Fatalf("protondb snapshot not stored: %v", err)
	}
	if !intel.Available || intel.Tier != "gold" || intel.TotalReports != 7 || intel.SteamAppName != "Portal 2" {
		t.Fatalf("intelligence = %+v", intel)
	}
}

func TestRunActionRefreshReportsReturnsUpdatedJSON(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/games/620/reports/":
			_, _ = w.Write([]byte(`[]`))
		case "/summary/620.json":
			_, _ = w.Write([]byte(`{"tier":"gold","total":7}`))
		default:
			t.Fatalf("unexpected path: %s", r.URL.Path)
		}
	}))
	defer server.Close()
	client := NewClient()
	client.LiveReportsURL = ""
	client.CountsURL = ""
	client.ReportsURL = server.URL + "/games/%s/reports/"
	client.FallbackReportsURL = ""
	client.SummaryURL = server.URL + "/summary/%s.json"
	api := &fakeGameDataAPI{game: map[string]json.RawMessage{
		"id": json.RawMessage(`"game-1"`), "plugin_id": json.RawMessage(`"steam"`),
		"game_id": json.RawMessage(`"620"`), "name": json.RawMessage(`"Portal 2"`),
	}}
	plugin := &Plugin{client: client, gameData: api}
	raw, err := plugin.RunAction(context.Background(), "protondb.refresh-reports", json.RawMessage(`{"game_id":"game-1"}`))
	if err != nil {
		t.Fatal(err)
	}
	var result map[string]string
	if err := json.Unmarshal(raw, &result); err != nil || result["status"] != "updated" {
		t.Fatalf("action result = %s (err %v)", raw, err)
	}
	if _, err := plugin.RunAction(context.Background(), "protondb.refresh-reports", json.RawMessage(`{}`)); err == nil {
		t.Fatal("missing game_id should fail")
	}
}
