#!/usr/bin/env bash
#
# Finds CONTEXT.md files relevant to the given file paths.
# Walks up from each file's directory to the project root,
# collecting any CONTEXT.md files found along the way.
#
# Usage: locate-context.sh <file1> [file2] [file3] ...
# Output: Deduplicated paths, one per line, sorted root-down (broadest first)

set -euo pipefail

if [[ $# -eq 0 ]]; then
  echo "Usage: $0 <file1> [file2] [file3] ..." >&2
  exit 1
fi

# Walk up directory tree looking for a file/directory
# Usage: find_up <filename> <start_dir> [stop_dir]
# If stop_dir is omitted, stops at filesystem root
# Outputs all matches found (one per line)
find_up() {
  local target="$1"
  local dir="$2"
  local stop_dir="${3:-}"
  
  while [[ "$dir" != "/" ]]; do
    if [[ -e "$dir/$target" ]]; then
      echo "$dir/$target"
    fi
    
    if [[ -n "$stop_dir" && "$dir" == "$stop_dir" ]]; then
      break
    fi
    
    dir="$(dirname "$dir")"
  done
}

# Find project root by locating .git
PROJECT_ROOT="$(dirname "$(find_up .git "$(cd "$(dirname "$0")" && pwd)" | head -n1)")"

if [[ -z "$PROJECT_ROOT" ]]; then
  echo "Error: Could not find project root (.git)" >&2
  exit 1
fi

declare -A seen
context_files=()

for filepath in "$@"; do
  # Get absolute path
  if [[ "$filepath" = /* ]]; then
    abs_path="$filepath"
  else
    abs_path="$(cd "$(dirname "$filepath")" 2>/dev/null && pwd)/$(basename "$filepath")"
  fi
  
  # Find all CONTEXT.md files from file's directory up to project root
  start_dir="$(dirname "$abs_path")"
  
  while IFS= read -r context_file; do
    if [[ -z "${seen[$context_file]:-}" ]]; then
      seen[$context_file]=1
      context_files+=("$context_file")
    fi
  done < <(find_up "CONTEXT.md" "$start_dir" "$PROJECT_ROOT")
done

# Sort by path depth (root-down) and print relative paths
for f in "${context_files[@]}"; do
  echo "${f#$PROJECT_ROOT/}"
done | sort -t'/' -k1,1 -k2,2 -k3,3 -k4,4 -k5,5
