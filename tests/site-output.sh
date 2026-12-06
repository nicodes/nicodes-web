#!/usr/bin/env bash
set -euo pipefail

# Qwik islands emit JavaScript. The required artifact is the rendered page.
test -s dist/index.html
