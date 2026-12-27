import pathlib, re, shutil, os

# The snapshot is served from a project page: https://<user>.github.io/<repo>/
# so every root-absolute URL in the built HTML has to carry that base or it
# resolves to the domain root and 404s (the stylesheet was the visible symptom).
BASE = os.environ.get('SITE_BASE', '/cook-with-me')
src = pathlib.Path(os.environ.get('SNAPSHOT_SRC', '/tmp/site-prod/localhost:3200'))
out = pathlib.Path('/tmp/gh-pages-site')

if out.exists():
    shutil.rmtree(out)
shutil.copytree(src, out)

def prefix(match):
    attr, url = match.group(1), match.group(2)
    if url.startswith('//') or url.startswith(BASE + '/'):
        return match.group(0)
    return f'{attr}="{BASE}{url}"'

stripped = 0
rewritten = 0
for html in out.rglob('*.html'):
    text = html.read_text(encoding='utf-8')
    new = re.sub(r'<script[^>]*type="module"[^>]*>.*?</script>', '', text, flags=re.S)
    new = re.sub(r'<link[^>]*rel="modulepreload"[^>]*>', '', new)
    # Root-absolute hrefs, srcs and srcsets only; external URLs and anchors are left alone.
    # href, src, action and formaction all need the base: a form that posts to
    # /ingredients from a project page would otherwise leave the site.
    new = re.sub(r'\b(href|src|action|formaction)="(/(?!/)[^"]*)"', prefix, new)
    if new != text:
        rewritten += 1
    if '<script' in text and 'type="module"' in text:
        stripped += 1
    html.write_text(new, encoding='utf-8')

# A static host cannot run the loader, so a query string would land on the same
# pre-rendered list. This one small non-module script reads q and category and
# filters the cards that are already in the HTML. It is the snapshot only: the
# real site filters on the server and never needs it.
FILTER = """<script>
(function () {
  var params = new URLSearchParams(location.search);
  var q = (params.get('q') || '').trim().toLowerCase();
  var category = params.get('category') || '';
  var grid = document.querySelector('.finder-grid');
  if (!grid) return;
  var cards = [].slice.call(grid.querySelectorAll('.finder-card'));
  var norm = function (s) { return (s || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\\s+/g, ' ').trim(); };
  var singular = function (w) { return w.replace(/(oes|es|s)$/, ''); };
  var shown = 0;
  cards.forEach(function (card) {
    var name = norm(card.querySelector('h3') ? card.querySelector('h3').textContent : '');
    var cat = norm(card.querySelector('.eyebrow') ? card.querySelector('.eyebrow').textContent : '');
    var words = norm(q).split(' ').filter(Boolean).map(singular);
    var nameWords = name.split(' ').filter(Boolean).map(singular);
    var matchesQuery = !q || words.every(function (w) {
      return nameWords.some(function (c) { return c === w || c.indexOf(w) === 0 || w.indexOf(c) === 0; });
    });
    var matchesCategory = !category || cat === norm(category);
    var keep = matchesQuery && matchesCategory;
    card.style.display = keep ? '' : 'none';
    if (keep) shown++;
  });
  var title = document.querySelector('.results-title h2');
  var count = document.querySelector('.results-title span');
  // The page was pre-rendered without a query, so put the term back in the box
  // where it can be edited instead of retyped.
  var box = document.querySelector('form.ingredient-search input');
  var raw = (params.get('q') || '').trim();
  if (box && raw) box.value = raw;
  // The A-Z index only makes sense on the full list; a filtered view hides it.
  var index = document.querySelector('.letter-index');
  if (index && (q || category)) index.style.display = 'none';
  if (q && title) title.textContent = 'Results for \u201c' + q + '\u201d';
  if (count) count.textContent = shown + (shown === 1 ? ' ingredient' : ' ingredients');
  if (shown === 0) {
    var note = document.createElement('div');
    note.className = 'empty-state';
    note.innerHTML = '<h3>No match on this preview</h3><p>This static preview can only filter the cards it was built with. ' +
      '<a href="/cook-with-me/ingredients">Show every ingredient</a>.</p>';
    grid.parentNode.insertBefore(note, grid);
  }
})();
</script>"""

# Pages without JavaScript still need a way out of the finder: say so, and link
# to the full list rather than leaving a form that looks live.
INDEX_STYLE = """<style>
.letter-index{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 22px}
.letter-index p{margin:0 8px 0 0;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#6b7268}
.letter-index a{display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 6px;border:1px solid #dcdcd2;border-radius:6px;font-size:12px;font-weight:800;color:#28362d;text-decoration:none;background:#fff}
.letter-index a:hover{border-color:#28362d}
</style>"""

NOSCRIPT_NOTE = """<noscript><p class="quiet-note">This preview cannot filter without JavaScript. <a href="/cook-with-me/ingredients">Show every ingredient</a>.</p></noscript>"""

CARD = re.compile(r'<a([^>]*class="finder-card"[^>]*)href="/cook-with-me/ingredients/([a-z0-9-]+)"([^>]*)>')
H3 = re.compile(r'<h3>([^<]+)</h3>')

def add_letter_index(text):
    """Give every card an id and put an A-Z index above the grid.

    A visitor whose browser runs no scripts lands on a list of 139 cards with no
    way to narrow it. The index is plain anchors, so it works with scripts off.
    """
    firsts = {}

    for match in CARD.finditer(text):
        slug = match.group(2)
        name = H3.search(text[match.end():match.end() + 800])
        letter = (name.group(1).strip()[:1].upper() if name else '#')
        firsts.setdefault(letter, slug)

    def tag(match):
        return (f'<a{match.group(1)}id="ing-{match.group(2)}" '
                f'href="/cook-with-me/ingredients/{match.group(2)}"{match.group(3)}>')

    new = CARD.sub(tag, text)
    if not firsts:
        return new

    order = sorted(firsts, key=lambda l: (l == '#', l))
    links = ''.join(f'<a href="#ing-{firsts[letter]}">{letter}</a>' for letter in order)
    nav = f'<nav class="letter-index" aria-label="Jump to an ingredient"><p>Jump to</p>{links}</nav>'
    return new.replace('<div class="finder-grid">', nav + '<div class="finder-grid">', 1)

injected = 0
for html in out.rglob('*.html'):
    text = html.read_text(encoding='utf-8')
    new = text
    if 'class="finder-grid"' in new:
        new = add_letter_index(new)
        new = new.replace('</head>', INDEX_STYLE + '</head>', 1)
        new = new.replace('</body>', NOSCRIPT_NOTE + FILTER + '</body>', 1)
        injected += 1
    if new != text:
        html.write_text(new, encoding='utf-8')

print('finder filter and letter index added to', injected, 'pages')
print('pages rewritten for the base:', rewritten)
