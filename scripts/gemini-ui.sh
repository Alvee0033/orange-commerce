#!/usr/bin/env bash

set -euo pipefail

MODE="${1:-interactive}"
shift || true

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODEL_NAME="${GEMINI_MODEL:-gemini-3.1-pro-preview}"

if [[ -n "${GEMINI_CLI_BIN:-}" ]]; then
  read -r -a CLI_CMD <<< "$GEMINI_CLI_BIN"
else
  CLI_CMD=(npx @google/gemini-cli)
fi

run_prompt() {
  local prompt_file="$1"
  local extra_prompt="${*:-}"
  local prompt_text

  prompt_text="$(cat "$prompt_file")"
  if [[ -n "$extra_prompt" ]]; then
    prompt_text="${prompt_text}"$'\n\n'"Additional project-specific context:"$'\n'"${extra_prompt}"
  fi

  (
    cd "$ROOT_DIR"
    "${CLI_CMD[@]}" -m "$MODEL_NAME" -p "$prompt_text"
  )
}

case "$MODE" in
  interactive)
    (
      cd "$ROOT_DIR"
      "${CLI_CMD[@]}" -m "$MODEL_NAME"
    )
    ;;
  audit)
    run_prompt "$ROOT_DIR/prompts/gemini-ui/audit.md" "$@"
    ;;
  redesign-home)
    run_prompt "$ROOT_DIR/prompts/gemini-ui/redesign-homepage.md" "$@"
    ;;
  polish)
    run_prompt "$ROOT_DIR/prompts/gemini-ui/component-polish.md" "$@"
    ;;
  *)
    echo "Unknown mode: $MODE"
    echo "Usage: scripts/gemini-ui.sh [interactive|audit|redesign-home|polish] [extra context]"
    exit 1
    ;;
esac
