#!/usr/bin/env bash
# Scan tracked text files for personal data before they go public.
# Run from the repository root: bash tools/leak-check.sh
# Exit code 1 when any pattern matches.
set -u

fail=0

check() {
  local label="$1" pattern="$2" hits
  hits=$(git ls-files -z | xargs -0 grep -I -n -E -- "$pattern" 2>/dev/null | grep -v '^tools/leak-check.sh:' || true)
  if [ -n "$hits" ]; then
    echo "FOUND $label:"
    echo "$hits" | cut -c1-200
    fail=1
  fi
}

check "email address" '[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}'
check "phone number" '(\+|00)[0-9]{1,3}[ -]?[0-9]{2,4}[ -]?[0-9]{3,4}[ -]?[0-9]{3,4}|\b0[2-9][0-9]?[ -]?[0-9]{3}[ -]?[0-9]{4}\b'
check "home-folder path" '[A-Za-z]:\\+Users\\+[^\\ "<>]+|/Users/[A-Za-z0-9._-]+|/home/[A-Za-z0-9._-]+'
check "social-profile link" '(linkedin\.com/in/|facebook\.com/|instagram\.com/|x\.com/|twitter\.com/|t\.me/)[A-Za-z0-9._-]+'

# Optional: private terms, one per line, kept outside the repository.
# PRIVATE_TERMS_FILE=/path/to/terms.txt bash tools/leak-check.sh
if [ -n "${PRIVATE_TERMS_FILE:-}" ]; then
  if [ ! -f "$PRIVATE_TERMS_FILE" ]; then
    echo "PRIVATE_TERMS_FILE does not exist: $PRIVATE_TERMS_FILE"
    exit 1
  fi
  # A CRLF file makes every term miss, and a blank line matches every line.
  terms=$(mktemp)
  tr -d '\r' < "$PRIVATE_TERMS_FILE" | grep -v '^[[:space:]]*$' > "$terms" || true
  # git grep rather than grep: GNU grep 3.0 in Git Bash aborts on -i -F, and
  # the old pipeline turned that crash into a clean result.
  rc=0
  hits=$(git grep -I -n -i -F -f "$terms" -- . ':!tools/leak-check.sh') || rc=$?
  rm -f "$terms"
  if [ "$rc" -gt 1 ]; then
    echo "private-term search failed (git grep exit $rc)"
    fail=1
  elif [ -n "$hits" ]; then
    echo "FOUND private term in:"
    echo "$hits" | cut -d: -f1,2 | sort -u
    fail=1
  fi
fi

if [ "$fail" -eq 0 ]; then
  echo "leak-check: clean"
fi
exit "$fail"
