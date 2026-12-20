#!/usr/bin/env bash
# Tests for scripts/leak-check.sh: run it in throwaway repositories and check the
# exit code and output. All terms here are invented.
# Run from the repository root: bash scripts/test-leak-check.sh
set -u

script="$(cd "$(dirname "$0")" && pwd)/leak-check.sh"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
failures=0
n=0

# new_repo <name>: an empty repository at $work/<name>/repo, so that
# $work/<name>/private-terms.txt is its default terms file.
new_repo() {
  mkdir -p "$work/$1/repo/scripts"
  git -C "$work/$1/repo" init -q
  git -C "$work/$1/repo" config core.autocrlf false
  cp "$script" "$work/$1/repo/scripts/leak-check.sh"
}

# add <name> <file> <content>: write a file and stage it (leak-check reads tracked files).
add() {
  printf '%s\n' "$3" > "$work/$1/repo/$2"
  git -C "$work/$1/repo" add -- "$2"
}

# expect <name> <exit code> <text the output must contain> <description> [env assignments...]
expect() {
  local name="$1" want="$2" text="$3" desc="$4" out rc
  shift 4
  n=$((n + 1))
  out=$(cd "$work/$name/repo" && env -u PRIVATE_TERMS_FILE "$@" bash scripts/leak-check.sh 2>&1)
  rc=$?
  if [ "$rc" -ne "$want" ] || ! printf '%s' "$out" | grep -q -F -- "$text"; then
    echo "FAIL: $desc (exit $rc, wanted $want; output: $(printf '%s' "$out" | tr '\n' ' '))"
    failures=$((failures + 1))
  fi
}

# No terms file anywhere, as in CI: the generic checks run alone.
new_repo none
add none page.html "plain text"
expect none 0 "leak-check: clean" "no terms file is not an error"

# Whole words, case-insensitive, from the default file next to the repository.
new_repo word
printf 'zorbix\n' > "$work/word/private-terms.txt"
add word a.html "zorbixqueue and prezorbix are other words"
expect word 0 "leak-check: clean" "a term inside a longer word does not match"
add word b.html "written by Zorbix."
expect word 1 "b.html:1" "a whole-word match is found, in any case"

# A later whole-word occurrence on a line that starts with a partial one.
new_repo later
printf 'zorbix\n' > "$work/later/private-terms.txt"
add later a.html "zorbixqueue then zorbix"
expect later 1 "a.html:1" "a whole word after a partial match on the same line is found"

# Comments, short terms, blank lines and CRLF.
new_repo parse
printf '# hidden words\r\n\r\nqa\r\nkelvaro # a note\r\n' > "$work/parse/private-terms.txt"
add parse a.html "hidden words, qa, a note"
expect parse 0 "leak-check: clean" "comments and terms under 3 characters are ignored"
add parse b.html "kelvaro"
expect parse 1 "b.html:1" "a term before a comment on a CRLF line still matches"

# Non-Latin terms and multi-word terms.
new_repo hebrew
printf 'דמות בדויה\n' > "$work/hebrew/private-terms.txt"
add hebrew a.html "<p>כתב: דמות בדויה</p>"
expect hebrew 1 "a.html:1" "a Hebrew two-word term is found"

# A file with only comments is an error, not a silent pass.
new_repo empty
printf '# nothing yet\n' > "$work/empty/private-terms.txt"
add empty a.html "plain text"
expect empty 1 "has no terms" "a terms file without terms fails"

# PRIVATE_TERMS_FILE wins over the default and must exist.
new_repo explicit
printf 'zorbix\n' > "$work/explicit/private-terms.txt"
printf 'quillon\n' > "$work/explicit/other.txt"
add explicit a.html "zorbix"
expect explicit 0 "leak-check: clean" "PRIVATE_TERMS_FILE replaces the default file" PRIVATE_TERMS_FILE="$work/explicit/other.txt"
expect explicit 1 "does not exist" "a missing PRIVATE_TERMS_FILE fails" PRIVATE_TERMS_FILE="$work/explicit/missing.txt"

# A terms file inside the repository must not be tracked.
new_repo tracked
mkdir -p "$work/tracked/repo/notes"
add tracked notes/Private-Terms-old.txt "zorbix"
expect tracked 1 "tracked private-terms file" "a tracked private-terms file fails"

echo "test-leak-check: $((n - failures))/$n passed"
[ "$failures" -eq 0 ]
