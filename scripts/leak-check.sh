#!/usr/bin/env bash
# Scan tracked text files for personal data before they go public.
# Run from the repository root: bash scripts/leak-check.sh
# Exit code 1 when any pattern matches.
set -u

fail=0

check() {
  local label="$1" pattern="$2" hits
  hits=$(git ls-files -z | xargs -0 grep -I -n -E -- "$pattern" 2>/dev/null | grep -v '^scripts/leak-check.sh:' || true)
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

# A private-terms file holds the very data it protects, so it must never be tracked.
tracked=$(git ls-files | grep -i -E '(^|/)private-terms[^/]*\.txt$' || true)
if [ -n "$tracked" ]; then
  echo "FOUND tracked private-terms file (remove it with git rm --cached):"
  echo "$tracked"
  fail=1
fi

# Private terms: names, ID numbers and the like, one per line, kept outside the
# repository. PRIVATE_TERMS_FILE names the file; without it, private-terms.txt
# next to the repository folder is used when it exists (the same file
# Skills-and-Tools reads). Without either, as in CI, this part is skipped.
# '#' starts a comment and terms shorter than 3 characters are ignored. A term
# matches as a whole word, case-insensitively.
terms_file="${PRIVATE_TERMS_FILE:-}"
if [ -n "$terms_file" ]; then
  if [ ! -f "$terms_file" ]; then
    echo "PRIVATE_TERMS_FILE does not exist: $terms_file"
    exit 1
  fi
else
  default="$(git rev-parse --show-toplevel)/../private-terms.txt"
  [ -f "$default" ] && terms_file="$default"
fi
if [ -n "$terms_file" ]; then
  # A CRLF file makes every term miss, and a blank line matches every line.
  terms=$(mktemp)
  sed -e 's/\r$//' -e 's/#.*//' -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//' "$terms_file" \
    | awk 'length($0) >= 3' > "$terms"
  if [ ! -s "$terms" ]; then
    rm -f "$terms"
    echo "the private-terms file has no terms: $terms_file"
    exit 1
  fi
  # git grep rather than grep: GNU grep 3.0 in Git Bash aborts on -i -F, and
  # the old pipeline turned that crash into a clean result.
  rc=0
  hits=$(git grep -I -n -i -w -F -f "$terms" -- . ':!scripts/leak-check.sh') || rc=$?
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
