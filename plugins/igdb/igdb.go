// Package igdb queries the IGDB (Twitch) API for synopsis, date, genres,
// companies, critic score and YouTube trailer IDs.
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"math"
	"net/http"
	"net/url"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/playnux/core/plugins/api"
)

const (
	defaultAuthURL = "https://id.twitch.tv/oauth2/token"
	defaultAPIURL  = "https://api.igdb.com/v4/games"
	gameFields     = "name,summary,storyline,rating,game_modes.name,platforms.name,themes.name,keywords.name,first_release_date,genres.name,involved_companies.company.name,involved_companies.developer,involved_companies.publisher,aggregated_rating,videos.video_id"
)

var romBracketTags = regexp.MustCompile(`\s*[\[{][^\]}]*[\]}]`)
var romRegionTags = regexp.MustCompile(`(?i)\s*\((?:(?:USA|Europe|EU|Japan|JP|World|Canada|Australia|Brazil|Korea|Asia|U|W|En|Ja|Fr|De|Es|It|Pt)(?:\s*,\s*(?:USA|Europe|EU|Japan|JP|World|Canada|Australia|Brazil|Korea|Asia|U|W|En|Ja|Fr|De|Es|It|Pt))*|(?:Rev(?:ision)?|Disc|Disk|Side|Proto(?:type)?|Beta|Sample|Demo|Unl|v(?:ersion)?\s*\d)[^)]*)\)`)

var romExtensions = map[string]bool{
	".zip": true, ".7z": true, ".rar": true, ".nes": true, ".sfc": true, ".smc": true,
	".gb": true, ".gbc": true, ".gba": true, ".nds": true, ".n64": true, ".z64": true,
	".v64": true, ".iso": true, ".cso": true, ".chd": true, ".cue": true, ".bin": true,
	".wbfs": true, ".wud": true, ".wux": true, ".nsp": true, ".xci": true, ".3ds": true,
	".cia": true, ".md": true, ".gen": true, ".gdi": true, ".cdi": true, ".32x": true,
	".sms": true, ".gg": true, ".pce": true, ".pbp": true, ".pkg": true, ".wad": true,
	".rvz": true, ".gcm": true, ".dol": true, ".elf": true, ".dsk": true, ".adf": true,
	".tap": true, ".tzx": true, ".a26": true, ".a52": true, ".a78": true, ".lnx": true,
	".jag": true, ".rom": true, ".smd": true,
}

var titleDiacritics = strings.NewReplacer(
	"á", "a", "à", "a", "â", "a", "ã", "a", "ä", "a", "å", "a",
	"é", "e", "è", "e", "ê", "e", "ë", "e", "í", "i", "ì", "i", "î", "i", "ï", "i",
	"ó", "o", "ò", "o", "ô", "o", "õ", "o", "ö", "o", "ø", "o",
	"ú", "u", "ù", "u", "û", "u", "ü", "u", "ý", "y", "ÿ", "y",
	"ç", "c", "ñ", "n", "æ", "ae", "œ", "oe", "ß", "ss",
)

// Client caches the Twitch application token.
type Client struct {
	clientID     string
	clientSecret string
	http         *http.Client
	authURL      string
	apiURL       string

	mu          sync.Mutex
	token       string
	tokenExpiry time.Time
	nextRequest time.Time
}

func NewIGDB(clientID, clientSecret string) *Client {
	return &Client{
		clientID:     strings.TrimSpace(clientID),
		clientSecret: strings.TrimSpace(clientSecret),
		http:         &http.Client{Timeout: 20 * time.Second},
		authURL:      defaultAuthURL,
		apiURL:       defaultAPIURL,
	}
}

type igdbGame struct {
	Name      string   `json:"name"`
	Summary   string   `json:"summary"`
	Storyline string   `json:"storyline"`
	Rating    *float64 `json:"rating"`
	GameModes []struct {
		Name string `json:"name"`
	} `json:"game_modes"`
	Platforms []struct {
		Name string `json:"name"`
	} `json:"platforms"`
	Themes []struct {
		Name string `json:"name"`
	} `json:"themes"`
	Keywords []struct {
		Name string `json:"name"`
	} `json:"keywords"`
	FirstReleaseDate int64    `json:"first_release_date"`
	AggregatedRating *float64 `json:"aggregated_rating"`
	Genres           []struct {
		Name string `json:"name"`
	} `json:"genres"`
	InvolvedCompanies []struct {
		Developer bool `json:"developer"`
		Publisher bool `json:"publisher"`
		Company   struct {
			Name string `json:"name"`
		} `json:"company"`
	} `json:"involved_companies"`
	Videos []struct {
		VideoID string `json:"video_id"`
	} `json:"videos"`
}

// Lookup searches by name and returns the first relevant IGDB result.
func (c *Client) Lookup(ctx context.Context, name string) (*pluginapi.Metadata, error) {
	name = strings.TrimSpace(name)
	if name == "" {
		return nil, fmt.Errorf("IGDB: empty name")
	}
	if c.clientID == "" || c.clientSecret == "" {
		return nil, fmt.Errorf("IGDB: credentials are not configured")
	}
	queryName := normalizeROMName(name)
	if queryName == "" {
		queryName = name
	}
	if err := c.ensureToken(ctx); err != nil {
		return nil, err
	}

	query := fmt.Sprintf(`search %s; fields %s; limit 5;`, quote(queryName), gameFields)
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.apiURL, strings.NewReader(query))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Client-ID", c.clientID)
	token, err := c.waitForRequest(ctx)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+token)
	req.Header.Set("Accept", "application/json")

	resp, err := c.http.Do(req)
	if err != nil {
		return nil, fmt.Errorf("IGDB: %w", err)
	}
	defer resp.Body.Close()
	body, err := io.ReadAll(io.LimitReader(resp.Body, 4<<20))
	if err != nil {
		return nil, err
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("IGDB returned status %d: %s", resp.StatusCode, snippet(body))
	}

	var games []igdbGame
	if err := json.Unmarshal(body, &games); err != nil {
		return nil, fmt.Errorf("IGDB: invalid response: %w", err)
	}
	if len(games) == 0 {
		return nil, pluginapi.ErrMetadataNotFound
	}
	matched := bestGame(games, queryName)
	metadata := fromGame(matched)
	if normalizeTitle(matched.Name) != normalizeTitle(queryName) {
		metadata.Name = ""
	}
	return metadata, nil
}

// normalizeROMName removes common filename noise before searching. The clean
// canonical title is then used to replace a long ROM filename only on an exact
// normalized match from IGDB.
func normalizeROMName(value string) string {
	value = filepath.Base(strings.TrimSpace(value))
	if extension := strings.ToLower(filepath.Ext(value)); romExtensions[extension] {
		value = strings.TrimSuffix(value, filepath.Ext(value))
	}
	value = romBracketTags.ReplaceAllString(value, " ")
	value = romRegionTags.ReplaceAllString(value, " ")
	value = strings.NewReplacer("_", " ", ".", " ").Replace(value)
	return strings.Join(strings.Fields(value), " ")
}

// bestGame prevents a port for another console or a merely similar result
// from being chosen instead of the exact game. Among equal names, the
// PC/Windows/Linux version takes priority.
func bestGame(games []igdbGame, name string) igdbGame {
	wanted := normalizeTitle(name)
	candidates := make([]igdbGame, 0, len(games))
	for _, game := range games {
		if normalizeTitle(game.Name) == wanted {
			candidates = append(candidates, game)
		}
	}
	if len(candidates) == 0 {
		candidates = games
	}
	for _, game := range candidates {
		if hasPCPlatform(game) {
			return game
		}
	}
	return candidates[0]
}

func normalizeTitle(value string) string {
	value = titleDiacritics.Replace(strings.ToLower(value))
	var b strings.Builder
	for _, r := range value {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') {
			b.WriteRune(r)
		}
	}
	return b.String()
}

func hasPCPlatform(game igdbGame) bool {
	for _, platform := range game.Platforms {
		lower := strings.ToLower(platform.Name)
		if strings.Contains(lower, "pc") || strings.Contains(lower, "windows") || strings.Contains(lower, "linux") {
			return true
		}
	}
	return false
}

func (c *Client) waitForRequest(ctx context.Context) (string, error) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if delay := time.Until(c.nextRequest); delay > 0 {
		timer := time.NewTimer(delay)
		defer timer.Stop()
		select {
		case <-timer.C:
		case <-ctx.Done():
			return "", ctx.Err()
		}
	}
	if err := ctx.Err(); err != nil {
		return "", err
	}
	c.nextRequest = time.Now().Add(260 * time.Millisecond)
	return c.token, nil
}

func (c *Client) ensureToken(ctx context.Context) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.token != "" && time.Now().Before(c.tokenExpiry.Add(-time.Minute)) {
		return nil
	}

	form := url.Values{
		"client_id":     {c.clientID},
		"client_secret": {c.clientSecret},
		"grant_type":    {"client_credentials"},
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, c.authURL, strings.NewReader(form.Encode()))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")

	resp, err := c.http.Do(req)
	if err != nil {
		return fmt.Errorf("IGDB oauth: %w", err)
	}
	defer resp.Body.Close()
	body, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return err
	}
	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("IGDB oauth returned status %d: %s", resp.StatusCode, snippet(body))
	}

	var token struct {
		AccessToken string `json:"access_token"`
		ExpiresIn   int64  `json:"expires_in"`
	}
	if err := json.Unmarshal(body, &token); err != nil {
		return fmt.Errorf("IGDB OAuth: invalid response: %w", err)
	}
	if token.AccessToken == "" {
		return fmt.Errorf("IGDB oauth: response without access_token")
	}
	expires := time.Duration(token.ExpiresIn) * time.Second
	if expires <= 0 {
		expires = time.Hour
	}
	c.token = token.AccessToken
	c.tokenExpiry = time.Now().Add(expires)
	return nil
}

func fromGame(game igdbGame) *pluginapi.Metadata {
	info := &pluginapi.Metadata{
		Name:        strings.TrimSpace(game.Name),
		Description: strings.TrimSpace(game.Summary),
	}
	if info.Description == "" {
		info.Description = strings.TrimSpace(game.Storyline)
	}
	for _, mode := range game.GameModes {
		if name := strings.TrimSpace(mode.Name); name != "" {
			info.Features = append(info.Features, name)
		}
	}
	seenTags := make(map[string]bool)
	for _, tags := range [][]struct {
		Name string `json:"name"`
	}{game.Themes, game.Keywords} {
		for _, tag := range tags {
			name := strings.TrimSpace(tag.Name)
			if key := strings.ToLower(name); name != "" && !seenTags[key] {
				info.Tags = append(info.Tags, name)
				seenTags[key] = true
			}
		}
	}
	for _, platform := range game.Platforms {
		if name := strings.TrimSpace(platform.Name); name != "" {
			info.Platforms = append(info.Platforms, name)
		}
	}
	if game.FirstReleaseDate > 0 {
		release := time.Unix(game.FirstReleaseDate, 0).UTC()
		info.ReleaseDate = &release
	}
	for _, genre := range game.Genres {
		if genre.Name != "" {
			info.Genres = append(info.Genres, genre.Name)
		}
	}
	for _, company := range game.InvolvedCompanies {
		name := strings.TrimSpace(company.Company.Name)
		if name == "" {
			continue
		}
		if company.Developer {
			info.Developers = append(info.Developers, name)
		}
		if company.Publisher {
			info.Publishers = append(info.Publishers, name)
		}
	}
	info.CriticScore = ratingScore(game.AggregatedRating)
	info.CommunityScore = ratingScore(game.Rating)
	for _, video := range game.Videos {
		if id := strings.TrimSpace(video.VideoID); id != "" {
			info.TrailerURL = "https://www.youtube.com/watch?v=" + url.QueryEscape(id)
			break
		}
	}
	return info
}

func ratingScore(value *float64) *int {
	if value == nil {
		return nil
	}
	score := min(100, max(0, int(math.Round(*value))))
	return &score
}

// quote escapes the term for the IGDB query language. The API does not
// accept SQL parameters; the term goes in quotes and must not contain line
// breaks.
func quote(value string) string {
	value = strings.NewReplacer("\r", " ", "\n", " ").Replace(value)
	return strconv.Quote(value)
}

func snippet(body []byte) string {
	text := strings.TrimSpace(string(body))
	if len(text) > 300 {
		text = text[:300] + "…"
	}
	return text
}
