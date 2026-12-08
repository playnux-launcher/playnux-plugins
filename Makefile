PLUGINS := steam epic gog xbox emulation igdb steamgriddb protondb anticheat
# A theme is a package with plugin.json and theme.css; it ships no Go code.
THEMES := steam-theme playnite-light big-picture-cinema

.PHONY: all check dist clean

all: check dist

check:
	go test ./...

# The .so must be built with the same Go toolchain and flags as the app:
# `plugin.Open` compares package hashes, and -trimpath changes them.
dist:
	@rm -rf dist
	@for id in $(PLUGINS); do \
		echo "▶ $$id"; \
		mkdir -p "dist/$$id"; \
		go run "./cmd/$$id" --manifest > "dist/$$id/plugin.json" || exit 1; \
		go build -buildmode=plugin -o "dist/$$id/plugin.so" "./cmd/$$id" || exit 1; \
	done
	@for id in $(THEMES); do \
		echo "▶ theme $$id"; \
		mkdir -p "dist/$$id"; \
		cp "themes/$$id/plugin.json" "dist/$$id/plugin.json" || exit 1; \
		cp "themes/$$id"/*.css "dist/$$id/" || exit 1; \
	done
	@echo "✓ packages in dist/<id>/ (plugin.so for plugins, theme.css for themes)"

clean:
	rm -rf dist
