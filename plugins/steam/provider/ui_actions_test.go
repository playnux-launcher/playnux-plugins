package steam

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/playnux/core/plugins/api"
)

func TestRunActionSearchGamesReturnsStructuredOptions(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if got := r.URL.Query().Get("term"); got != "portal" {
			t.Fatalf("term = %q", got)
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"items":[
			{"id":620,"name":"Portal 2","type":"app","tiny_image":"https://cdn.example/620.jpg"},
			{"id":400,"name":"Portal","type":"game","tiny_image":"https://cdn.example/400.jpg"},
			{"id":621,"name":"Portal DLC","type":"dlc","tiny_image":"https://cdn.example/621.jpg"}
		]}`))
	}))
	defer server.Close()
	previous := storeSearchEndpoint
	storeSearchEndpoint = server.URL + "/?"
	defer func() { storeSearchEndpoint = previous }()

	provider := NewProvider()
	raw, err := provider.RunAction(context.Background(), "steam.search-games", json.RawMessage(`{"query":"portal"}`))
	if err != nil {
		t.Fatal(err)
	}
	var options []pluginapi.UIOption
	if err := json.Unmarshal(raw, &options); err != nil {
		t.Fatalf("search response is not a UIOption array: %v (%s)", err, raw)
	}
	if len(options) != 2 {
		t.Fatalf("options = %+v, want 2 playable entries", options)
	}
	if options[0].ID != "620" || options[0].Title != "Portal 2" {
		t.Fatalf("first option = %+v", options[0])
	}
	value, ok := options[0].Value.(map[string]any)
	if !ok || value["app_id"] != "620" || value["name"] != "Portal 2" {
		t.Fatalf("option value = %#v", options[0].Value)
	}
	if _, err := provider.RunAction(context.Background(), "steam.unknown", nil); err == nil {
		t.Fatal("unknown action should fail")
	}
}

func TestRunActionSearchGamesShortQuerySkipsNetwork(t *testing.T) {
	previous := storeSearchEndpoint
	storeSearchEndpoint = "http://127.0.0.1:1/?"
	defer func() { storeSearchEndpoint = previous }()
	provider := NewProvider()
	raw, err := provider.RunAction(context.Background(), "steam.search-games", json.RawMessage(`{"query":"p"}`))
	if err != nil {
		t.Fatal(err)
	}
	if string(raw) != "[]" {
		t.Fatalf("short query response = %s, want []", raw)
	}
}
