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
    new = re.sub(r'\b(href|src)="(/(?!/)[^"]*)"', prefix, new)
    if new != text:
        rewritten += 1
    if '<script' in text and 'type="module"' in text:
        stripped += 1
    html.write_text(new, encoding='utf-8')

print('pages rewritten for the base:', rewritten)
print('pages with hydration removed:', stripped)
print('files:', sum(1 for _ in out.rglob('*') if _.is_file()))
