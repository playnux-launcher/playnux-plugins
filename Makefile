# Must match the tags of the Playnux binary. Go plugin package hashes include
# build settings, so a .so built without these tags is rejected at plugin.Open.
GO_TAGS ?= gtk3,production

PLUGINS := steam epic gog xbox emulation igdb steamgriddb protondb anticheat
# All themes can be built for local testing; only RELEASE_THEMES ship in a release.
THEMES := steam-theme
RELEASE_THEMES :=

.PHONY: all check dist themes build-steam-theme clean

all: check dist

check:
	go test ./...

# The .so must be built with the same Go toolchain, tags, and path normalization
# as the app. Both release workflows use -trimpath so separate CI checkout paths
# do not change the shared Core package hashes.
dist:
	@rm -rf dist
	@for id in $(PLUGINS); do \
		echo "▶ $$id"; \
		mkdir -p "dist/$$id"; \
		go run "./cmd/$$id" --manifest > "dist/$$id/plugin.json" || exit 1; \
		go build -trimpath -tags "$(GO_TAGS)" -buildmode=plugin -o "dist/$$id/plugin.so" "./cmd/$$id" || exit 1; \
	done
	@for id in $(RELEASE_THEMES); do \
		echo "▶ theme $$id"; \
		mkdir -p "dist/$$id"; \
		cp -R "themes/$$id/." "dist/$$id/" || exit 1; \
	done
	@echo "✓ packages in dist/<id>/ (plugin.so for plugins, frontend assets for themes)"

# Copy only the web themes without rebuilding Go plugin binaries. The target is
# phony because `themes/` is also a source directory in this repository.
build-steam-theme:
	node themes/steam-theme/build-theme.mjs

themes: build-steam-theme
	@for id in $(THEMES); do \
		echo "▶ theme $$id"; \
		rm -rf "dist/$$id"; \
		mkdir -p "dist/$$id"; \
		cp -R "themes/$$id/." "dist/$$id/" || exit 1; \
	done
	@echo "✓ themes copied to dist/<id>/"

clean:
	rm -rf dist
