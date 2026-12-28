# pages

Static HTML pages made with AI for learning, tools, examples and reference. Each page is one self-contained file with its CSS and JavaScript inline, so it opens from disk with no build step.

Live site (after GitHub Pages is enabled): https://shaygol.github.io/pages/

## Pages

| Page | Topic | What it covers |
|---|---|---|
| [learning/agents-field-guide.html](learning/agents-field-guide.html) | Learning | Built-in Claude Code agents, subagent vs teammate vs workflow, how to create each, and a chooser |
| [tools/bit-register-analyzer.html](tools/bit-register-analyzer.html) | Tool | Bit register toggler with hex and decimal input, signed and unsigned modes, shifts, rotates, invert and byte swap |
| [learning/network-arp-switching-sim.html](learning/network-arp-switching-sim.html) | Learning | Hebrew step-by-step simulations of ARP, flooding and MAC learning in one LAN, and of routing between two LANs, with the ARP, MAC and routing tables at every step. Addresses are invented. |
| [learning/face2voice-guide/index.html](learning/face2voice-guide/index.html) | Learning | Hebrew study guide for a face-to-voice generative project: pipeline explorer, face and voice vectors, flow matching and classifier-free guidance simulations computed in the browser, metric definitions, and the training cluster. The English version is on hold. Includes `flow-matching-sim.html`, a standalone version of the simulation. |
| [games/harbor/index.html](games/harbor/index.html) | Game | Hebrew and English learning games for small children: Number Sail (1 to 10), Letter Flight (both alphabets) and Sail Mender (building shapes) and Words in three languages (pictures and written words in Hebrew, Russian and English, on the same engine as the other games). Each child has a picture profile. An installable PWA that works offline, so its scripts, manifest, service worker, icons and fonts sit beside the page. |

## Layout

- `index.html`: landing page that links every page, grouped by topic.
- `learning/`: explainers.
- `tools/`: interactive utilities.
- `games/`: games. Each app is an installable PWA in its own folder.
  - `games/harbor/`: `core.js` holds the stage, sound and common activities, `learn.js` the difficulty, hints and review dates, `build.js` what the building activities share (bridge, train, sail), `art.js` the drawings, `words.js` the words game, whose spoken clips sit in `words/audio/` (a word is played in the language being learned and then in the child's own), `voice.js` recorded Hebrew speech (new Hebrew sentences also go into `PHRASES` there and into the list in `record.html`), and each game has its own file. To add a game, write a file that calls `GAMES.push({...})` like `numbers.js`, then list it in `index.html` and in `FILES` in `sw.js`.
  - `record.html` records a Hebrew voice for the games and the Russian words of the words game (`record.html#ru`). A new or changed word in `words.js` also goes into `SETS` there, in Hebrew and in Russian. Recordings stay in that browser's database and are never uploaded; never commit a backup file.
- `examples/`: demos and prototypes. Created when the first one arrives.
- `reference/`: cheat sheets. Created when the first one arrives.
- `scripts/leak-check.sh`: the check CI runs on every push and pull request; `scripts/test-leak-check.sh` tests it.

## Adding a page

1. Save it as one file with a unique kebab-case name in the matching topic folder. A page that needs extra files gets its own subfolder.
2. Add a card to `index.html` and a row to the table above.
3. Run `bash scripts/leak-check.sh`. It scans tracked files for emails, phone numbers, home-folder paths and social-profile links, and for the whole-word terms in your private-terms file: `private-terms.txt` next to this repository's folder (the file Skills-and-Tools reads too), or the path in `PRIVATE_TERMS_FILE`. One term per line, `#` starts a comment. The file stays outside the repository; `.gitignore` and the check itself refuse a tracked one.
4. Read the page for names of people, clients and projects that the patterns cannot catch.
5. Work on a branch and open a pull request.

## Synced pages

`learning/face2voice-guide/` is not edited here. Its source is `docs/guide/` in the face2voice project repository, and `scripts/sync-face2voice.sh` publishes a committed snapshot of it:

```bash
bash scripts/sync-face2voice.sh /path/to/face2voice origin/main
```

The script refuses to run without the private-terms file (see Adding a page), runs the leak check on the copy, and commits on a new branch. It does not push.

## Notes

- Content is public. A page derived from a private project is published only after names, ID numbers and links into the private repository are removed and the leak check with private terms passes (see Synced pages).
- Pages marked as examples use invented data.
- Not tested: every page was checked in a desktop browser only if its own notes say so.
