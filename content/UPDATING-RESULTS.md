# Updating the results archive
1. Add a new year to results.json. Preserve the existing years.
2. Use verified academic dates, marks, percentages, and approved images in assets/ranks. Add published result PDFs under RESULTS if available. Photos are separate files; do not upload the full notice.
3. Run `node tools/render-results.cjs` at the repository root. The newest published year automatically appears on the homepage; every published year has a bookmarkable link on Results.
4. Check phone and desktop previews on staging. Commit results.json, generated HTML, and any new images or PDFs together.
Do not add placeholder results or assume that an existing PDF belongs to the newest year.
