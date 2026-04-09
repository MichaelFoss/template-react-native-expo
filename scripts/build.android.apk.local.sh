#!/bin/sh

set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
OUTPUT_DIR="$ROOT_DIR/artifacts/android"
OUTPUT_PATH="$OUTPUT_DIR/app-local.apk"

if ! command -v eas >/dev/null 2>&1; then
  echo "eas-cli is required for local Android APK builds." >&2
  echo "Install it first, for example: yarn global add eas-cli" >&2
  exit 1
fi

mkdir -p "$OUTPUT_DIR"

echo "Building local Android APK to $OUTPUT_PATH"

cd "$ROOT_DIR"
eas build --platform android --profile local-apk --local --output "$OUTPUT_PATH"
