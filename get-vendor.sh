#!/usr/bin/env bash
# Downloads the head-tracking files into ./vendor so the site serves them itself.
# Run once from the repo root (for example in a GitHub Codespace):  bash get-vendor.sh
set -euo pipefail

V=0.10.14
PKG="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@$V"
MODEL="https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"

mkdir -p vendor/mediapipe/wasm

echo "Downloading MediaPipe $V ..."
curl -fsSL -o vendor/mediapipe/vision_bundle.mjs "$PKG/vision_bundle.mjs"
for f in vision_wasm_internal.js vision_wasm_internal.wasm vision_wasm_nosimd_internal.js vision_wasm_nosimd_internal.wasm; do
  curl -fsSL -o "vendor/mediapipe/wasm/$f" "$PKG/wasm/$f"
done

echo "Downloading face model ..."
curl -fsSL -o vendor/face_landmarker.task "$MODEL"

echo
ls -lh vendor vendor/mediapipe vendor/mediapipe/wasm
echo
echo "Done. Now commit and push:  git add -A && git commit -m 'Add vendor files' && git push"
