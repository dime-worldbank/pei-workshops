# pei-workshops
This is a public repo to host materials for workshops (slides, agenda, training materials, etc)

## Workshop pages

The workshop pages are published with GitHub Pages.

| Workshop | Folder | Dates |
|---|---|---|
| EIP under KSEIP-II: Phase 1 Process Evaluation Co-Design and Launch Workshop | [kseip-ii](kseip-ii/) | 7 to 10 December 2026 |

To update the EIP agenda, or add links to slides, materials and checklists, edit `kseip-ii/agenda.js`.

Pages settings the repo needs (Settings > Pages):
Source: Deploy from a branch
Branch: main
Folder: / (root)
Nothing else: no custom domain and no workflow. "Enforce HTTPS" can stay on, which is the default.
One thing not to do: don't add a .nojekyll file to the repo. That file turns Jekyll off, and then GitHub would serve index.md as plain text instead of the page.