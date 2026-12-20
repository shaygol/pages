# pages

Static HTML pages made with AI for learning, examples and reference. Each page is one self-contained file with its CSS and JavaScript inline, so it opens from disk with no build step.

Live site (after GitHub Pages is enabled): https://shaygol.github.io/pages/

## Pages

| Page | Topic | What it covers |
|---|---|---|
| [learning/agents-field-guide.html](learning/agents-field-guide.html) | Learning | Built-in Claude Code agents, subagent vs teammate vs workflow, how to create each, and a chooser |
| [examples/bit-register-analyzer.html](examples/bit-register-analyzer.html) | Example | Bit register toggler with hex and decimal input, signed and unsigned modes, shifts, rotates, invert and byte swap |
| [learning/face2voice-guide/index.html](learning/face2voice-guide/index.html) | Learning | Hebrew study guide for a face-to-voice generative project: pipeline explorer, flow matching and classifier-free guidance simulation with computed answers, metric definitions, presentation Q&A. Includes `flow-matching-sim.html`, a standalone version of the simulation. |

## Layout

- `index.html`: landing page that links every page, grouped by topic.
- `learning/`: explainers.
- `examples/`: demos and prototypes.
- `reference/`: cheat sheets. Created when the first one arrives.
- `tools/leak-check.sh`: the check CI runs on every push and pull request; `tools/test-leak-check.sh` tests it.

## Adding a page

1. Save it as one file with a unique kebab-case name in the matching topic folder. A page that needs extra files gets its own subfolder.
2. Add a card to `index.html` and a row to the table above.
3. Run `bash tools/leak-check.sh`. It scans tracked files for emails, phone numbers, home-folder paths and social-profile links, and for the whole-word terms in your private-terms file: `private-terms.txt` next to this repository's folder (the file Skills-and-Tools reads too), or the path in `PRIVATE_TERMS_FILE`. One term per line, `#` starts a comment. The file stays outside the repository; `.gitignore` and the check itself refuse a tracked one.
4. Read the page for names of people, clients and projects that the patterns cannot catch.
5. Work on a branch and open a pull request.

## Synced pages

`learning/face2voice-guide/` is not edited here. Its source is `docs/guide/` in the face2voice project repository, and `tools/sync-face2voice.sh` publishes a committed snapshot of it:

```bash
bash tools/sync-face2voice.sh /path/to/face2voice origin/main
```

The script refuses to run without the private-terms file (see Adding a page), runs the leak check on the copy, and commits on a new branch. It does not push.

## Notes

- Content is public. A page derived from a private project is published only after names, ID numbers and links into the private repository are removed and the leak check with private terms passes (see Synced pages).
- Pages marked as examples use invented data.
- Not tested: every page was checked in a desktop browser only if its own notes say so.
