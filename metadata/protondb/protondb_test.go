package protondb

import (
	"context"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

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
	if intel.TotalReports != 10 || len(intel.Recent) != 10 {
		t.Fatalf("reports = %d recent=%d", intel.TotalReports, len(intel.Recent))
	}
	if intel.Recent[0].Rating != "borked" || intel.Recent[0].Timestamp != now {
		t.Fatalf("recent = %+v", intel.Recent)
	}
	if intel.URL != "https://www.protondb.com/app/123" {
		t.Fatalf("url = %q", intel.URL)
	}
}

func TestFetchUsesFallbackReportsWhenLegacyDatasetIsEmpty(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.URL.Path {
		case "/games/555/reports/":
			_, _ = w.Write([]byte(`[]`))
		case "/pulse/555/latest.json":
			_, _ = w.Write([]byte(`[{"rating":"platinum","protonVersion":"GE-Proton 9-24","timestamp":100}]`))
		case "/summary/555.json":
			_, _ = w.Write([]byte(`{"tier":"native"}`))
		default:
			t.Fatalf("unexpected path: %s", r.URL.Path)
		}
	}))
	defer server.Close()

	client := NewClient()
	client.ReportsURL = server.URL + "/games/%s/reports/"
	client.FallbackReportsURL = server.URL + "/pulse/%s/latest.json"
	client.SummaryURL = server.URL + "/summary/%s.json"
	intel, err := client.Fetch(context.Background(), "555")
	if err != nil {
		t.Fatal(err)
	}
	if intel.Tier != "native" || !intel.NativeAvailable || intel.Recommended != "" || len(intel.Recent) != 1 {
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
	for _, counts := range [][2]int{{2, 0}, {8, 3}} {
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
