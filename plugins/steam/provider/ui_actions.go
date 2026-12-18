package steam

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"

	"github.com/playnux/core/plugins/api"
)

// storeSearchEndpoint is a variable so tests can point the search at a local
// fake store without touching the network.
var storeSearchEndpoint = "https://store.steampowered.com/api/storesearch/?"

// RunAction serves the manifest-declared game-link picker through the unified
// namespaced action dispatcher. Steam owns its catalog query and returns a JSON
// array of options; the Core only transports the structured result.
func (p *Provider) RunAction(ctx context.Context, actionID string, args json.RawMessage) (json.RawMessage, error) {
	if actionID != "steam.search-games" {
		return nil, fmt.Errorf("steam: unsupported action %q", actionID)
	}
	var input struct {
		Query string `json:"query"`
	}
	if len(args) > 0 && string(args) != "null" {
		if err := json.Unmarshal(args, &input); err != nil {
			return nil, fmt.Errorf("steam: invalid search arguments: %w", err)
		}
	}
	options, err := searchGameOptions(ctx, input.Query)
	if err != nil {
		return nil, err
	}
	return json.Marshal(options)
}

func searchGameOptions(ctx context.Context, rawQuery string) ([]pluginapi.UIOption, error) {
	query := strings.TrimSpace(rawQuery)
	if len([]rune(query)) < 2 {
		return []pluginapi.UIOption{}, nil
	}
	endpoint := storeSearchEndpoint + url.Values{
		"term": {query}, "l": {"english"}, "cc": {"US"},
	}.Encode()
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
	if err != nil {
		return nil, err
	}
	client := &http.Client{Timeout: 8 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("Steam search returned %s", resp.Status)
	}
	var payload struct {
		Items []struct {
			ID    int    `json:"id"`
			Name  string `json:"name"`
			Type  string `json:"type"`
			Image string `json:"tiny_image"`
		} `json:"items"`
	}
	if err := json.NewDecoder(io.LimitReader(resp.Body, 2<<20)).Decode(&payload); err != nil {
		return nil, err
	}
	options := make([]pluginapi.UIOption, 0, 12)
	for _, item := range payload.Items {
		if item.ID <= 0 || item.Name == "" || (item.Type != "" && item.Type != "app" && item.Type != "game") {
			continue
		}
		appID := fmt.Sprint(item.ID)
		options = append(options, pluginapi.UIOption{
			ID: appID, Title: item.Name, Thumbnail: item.Image,
			Value: map[string]string{"app_id": appID, "name": item.Name, "image": item.Image},
		})
		if len(options) == 12 {
			break
		}
	}
	return options, nil
}
