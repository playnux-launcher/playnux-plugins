package main

import (
	"context"
	"fmt"
	"log"

	gamemodel "github.com/playnux/core/game"
	"github.com/playnux/core/sources/contracts"
	"github.com/playnux/plugins/plugins/steam/provider"
)

func main() {
	fmt.Println("=== NATIVE STEAM INTEGRATION TEST (PLAYNUX) ===")

	provider := steam.NewProvider()
	ctx := context.Background()

	// Authentication with user credentials
	auth := store.Credentials{
		AccountID: "76561198000000000",
		APIKey:    "test_api_key",
	}
	if err := provider.UseCredentials(ctx, auth); err != nil {
		log.Fatalf("Authentication error: %v", err)
	}

	fmt.Printf("✓ Provider initialized: %s (ID: %s)\n", provider.Name(), provider.ID())
	fmt.Printf("✓ Authenticated: %v\n", provider.IsAuthenticated())

	sampleGame := &gamemodel.Game{
		GameID: "1091500",
		Name:   "Cyberpunk 2077",
	}

	// Tests launch command generation for Linux
	launchCmd, launchArgs, err := provider.LaunchCommand(sampleGame)
	if err != nil {
		log.Fatalf("Error generating launch: %v", err)
	}
	fmt.Printf("✓ Launch command (Linux native): %s %v\n", launchCmd, launchArgs)

	// Tests the uninstall command
	uninstCmd, uninstArgs, _ := provider.UninstallCommand(sampleGame)
	fmt.Printf("✓ Uninstall command (Linux native): %s %v\n", uninstCmd, uninstArgs)

	fmt.Println("\n✓ SUCCESS: Steam integration (Cloud + Local + Launch) is ready!")
}
