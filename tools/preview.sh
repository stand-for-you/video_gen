#!/bin/bash
# Thin wrapper around tools/preview.mjs - see that file for what it does and why.
#   bash tools/preview.sh Lab3 0 100 200 300
set -e
cd "$(dirname "$0")/.."
exec node tools/preview.mjs "$@"
