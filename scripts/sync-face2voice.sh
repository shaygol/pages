#!/usr/bin/env bash
# Publish a committed snapshot of the face2voice study guide.
#
# Usage, from anywhere:
#   bash scripts/sync-face2voice.sh <face2voice-repo> [ref]
#
# The private-terms file is required: PRIVATE_TERMS_FILE, or else
# private-terms.txt next to this repository's folder (see scripts/leak-check.sh).
#
# Copies every file under docs/guide/ at <ref> (default: origin/main) of the
# face2voice repository into learning/face2voice-guide/, except the folder's
# README, which is written for the project's team. Files are read from git, so
# uncommitted edits are never published. Fetch in the source repository first
# if <ref> is a remote branch.
#
# Then it runs scripts/leak-check.sh with the private terms and, if clean, commits
# on a new branch made from the current one (normally an up-to-date main). It
# never pushes. If the check fails, the copied files
# are removed again and nothing is committed.
set -euo pipefail

src="${1:-}"
ref="${2:-origin/main}"
dest="learning/face2voice-guide"
src_dir="docs/guide"

die() { echo "sync-face2voice: $*" >&2; exit 2; }

[ -n "$src" ] || die "usage: bash scripts/sync-face2voice.sh <face2voice-repo> [ref]"

cd "$(dirname "$0")/.."
# The guide comes from a private project, so the private-terms check is required.
export PRIVATE_TERMS_FILE="${PRIVATE_TERMS_FILE:-$(cd .. && pwd)/private-terms.txt}"
[ -f "$PRIVATE_TERMS_FILE" ] || die "no private-terms file: set PRIVATE_TERMS_FILE or create $PRIVATE_TERMS_FILE"
[ -z "$(git status --porcelain)" ] || die "the pages working tree has uncommitted changes"
base=$(git branch --show-current)
[ "$base" = "main" ] || echo "note: branching from '$base', not main"

sha=$(git -C "$src" rev-parse --verify --quiet "$ref^{commit}") || die "no commit '$ref' in $src"
short=${sha:0:7}
files=$(git -C "$src" ls-tree -r --name-only "$sha" -- "$src_dir/" | grep -v "^$src_dir/README.md$" || true)
[ -n "$files" ] || die "no files under $src_dir/ at $ref ($short)"

echo "source: face2voice@$short, $(git -C "$src" log -1 --format='%cs %s' "$sha")"

undo() {
  git restore --source=HEAD --staged --worktree -- "$dest" 2>/dev/null || true
  git clean -fdq -- "$dest"
}

rm -rf "$dest"
mkdir -p "$dest"
while IFS= read -r f; do
  git -C "$src" show "$sha:$f" > "$dest/${f#$src_dir/}"
done <<< "$files"
git add -A -- "$dest"

if git diff --cached --quiet -- "$dest"; then
  echo "already published: $dest matches face2voice@$short"
  exit 0
fi

# leak-check scans tracked files only, so the copy is staged first.
if ! bash scripts/leak-check.sh; then
  undo
  echo "sync-face2voice: leak check failed. Fix the lines above in $src_dir/ of face2voice (same file names and line numbers), commit, and run again." >&2
  exit 1
fi

branch="learning/face2voice-sync-$short"
git switch -q -c "$branch"
git commit -q -m "Sync face2voice guide to face2voice@$short"
git diff --stat HEAD~1 HEAD
echo "committed on $branch. Review it, then push and open a pull request."
