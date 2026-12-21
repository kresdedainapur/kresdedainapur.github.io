// Render one semantic footer into the static pages. The 404 uses root-relative site paths.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const missingBase = process.argv[3] || '/';
assert(/^\/(?:[\w-]+\/)*$/.test(missingBase), 'Expected a root-relative 404 base');
const footer = fs.readFileSync(path.join(__dirname, 'site-footer.inc'), 'utf8').trim();
const stylesheet = /<link rel="stylesheet" href="[^"]*assets\/site-footer\.css\?v=\d+">/;
const found = /<footer\b[^>]*>[\s\S]*?<\/footer>/gi;
for (const name of fs.readdirSync(root).filter(file => file.endsWith('.html'))) {
  const file = path.join(root, name);
  let page = fs.readFileSync(file, 'utf8');
  const matches = page.match(found);
  assert(matches?.length === 1, name + ' must have one footer');
  const base = name === '404.html' ? missingBase : '';
  const sourceFiles = matches[0].match(/<details class="ncte-word">[\s\S]*?<\/details>/);
  if (sourceFiles) {
    assert(name === 'ncte-permission.html' && page.includes('</main>'), 'Unexpected word source location');
    page = page.replace('</main>', '<div class="wrap college-word-sources">' + sourceFiles[0] + '</div></main>');
  }
  if (!page.includes('id="college-page-top"')) {
    page = page.replace(/<body\b[^>]*>/, '$&<span id="college-page-top" tabindex="-1"></span>');
  }
  const cssLink = '<link rel="stylesheet" href="' + base + 'assets/site-footer.css?v=21">';
  page = stylesheet.test(page) ? page.replace(stylesheet, cssLink) : page.replace('</head>', cssLink + '</head>');
  page = page.replace(found, () => footer.replaceAll('{{base}}', base));
  fs.writeFileSync(file, page);
}
