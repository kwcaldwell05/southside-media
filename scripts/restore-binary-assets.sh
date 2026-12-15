#!/usr/bin/env bash
# Restores the binary assets (PNG images and WOFF2 fonts) from their base64 copies
# in binary-assets/. Needed because the files were committed through a text-only API.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p assets/fonts
base64 -d binary-assets/apple-touch-icon.png.b64 > assets/apple-touch-icon.png
base64 -d binary-assets/og-image.png.b64 > assets/og-image.png
base64 -d binary-assets/fraunces-var.woff2.b64 > assets/fonts/fraunces-var.woff2
base64 -d binary-assets/inter-var.woff2.b64 > assets/fonts/inter-var.woff2
sha256sum assets/apple-touch-icon.png assets/og-image.png assets/fonts/*.woff2
