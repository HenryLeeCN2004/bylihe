#!/bin/zsh

cd "/Users/lihe/Documents/bylihe" || exit 1

NODE="/Users/lihe/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"
NEXT="./node_modules/next/dist/bin/next"

if lsof -nP -iTCP:3000 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "bylihe is already running at http://localhost:3000"
  open "http://localhost:3000"
  exit 0
fi

echo "Starting bylihe at http://localhost:3000"
echo "Keep this window open while editing and previewing the site."
open "http://localhost:3000"
NEXT_TEST_WASM_DIR=node_modules/@next/swc-wasm-nodejs "$NODE" "$NEXT" dev --webpack -p 3000
