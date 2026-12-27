"""Merges the photo-metadata exports into the ingredient data.

The exports themselves are not kept in the repository: they came out of the
photo research pass and were consumed once. Point the script at the folder that
holds them, so it never depends on one machine's layout:

    python3 scripts/photomerge.py <folder with images*.json>
"""
import json, pathlib, re, sys

ING = pathlib.Path(__file__).resolve().parent.parent / 'src/data/ingredients.ts'
BATCH = pathlib.Path(__file__).resolve().parent.parent / 'src/data/ingredients-batch.ts'

if len(sys.argv) < 2:
    sys.exit('usage: photomerge.py <folder with images*.json exports>')
export_dir = pathlib.Path(sys.argv[1])
exports = sorted(export_dir.glob('images*.json'))
if not exports:
    sys.exit(f'no images*.json in {export_dir}')
sources = [str(p) for p in exports]

text = ING.read_text()
block = re.search(r"const ingredientPhotos: Record<string, IngredientPhoto> = \{\n(.*?)\n\};", text, re.S)
body = block.group(1)

FIELD = re.compile(r"(\w+): '((?:[^'\\]|\\.)*)'")
entries = {}
for line in body.splitlines():
    line = line.strip()
    if not line.startswith("'"):
        continue
    key = line.split("'")[1]
    fields = {k: v.replace("\\'", "'").replace('\\\\', '\\') for k, v in FIELD.findall(line)}
    entries[key] = fields

print('photos before:', len(entries))

def license_url(license_name):
    name = license_name.strip()
    if name.lower() in ('cc0', 'cc0 1.0', 'public domain'):
        return 'https://creativecommons.org/publicdomain/zero/1.0/' if name.lower() != 'public domain' else ''
    m = re.match(r'CC (BY(?:-SA)?) ([\d.]+)$', name)
    if m:
        return f"https://creativecommons.org/licenses/{m.group(1).lower()}/{m.group(2)}/"
    return ''

def display_name(slug):
    words = slug.replace('-', ' ')
    return words[:1].upper() + words[1:]

# A slug can be refused from one batch without refusing it forever: each line is
# "<slug> <part of the file name>", and that slug is skipped from that file only.
DECISIONS = pathlib.Path(__file__).with_name('photo-decisions.txt')
refused = set()
if DECISIONS.exists():
    for line in DECISIONS.read_text().splitlines():
        line = line.strip()
        if line and not line.startswith('#'):
            slug, _, where = line.partition(' ')
            refused.add((slug.strip(), where.strip()))

# Slugs a later batch is allowed to replace even though they already have a
# photo: the ones whose current image tells a visitor something untrue.
FORCE = pathlib.Path(__file__).with_name('force-replace.txt')
forced = set()
if FORCE.exists():
    forced = {line.strip() for line in FORCE.read_text().splitlines() if line.strip() and not line.startswith('#')}

added, replaced, kept = [], [], []
for path in sources:
    data = json.load(open(path))
    for item in data['images']:
        slug = item['slug']
        name = pathlib.Path(path).name
        if any(slug == r_slug and where in name for r_slug, where in refused):
            continue
        if slug in entries and slug not in forced:
            kept.append(slug)
            continue
        was_there = slug in entries
        alt = item.get('note') or f"{display_name(slug)} photo"
        alt = alt[:1].upper() + alt[1:]
        entries[slug] = {
            'url': item['image'],
            'page': item['sourcePage'],
            'license': item['license'],
            'licenseUrl': license_url(item['license']),
            'credit': item['credit'],
            'alt': alt,
        }
        if was_there:
            replaced.append(slug)
        else:
            added.append(slug)

lines = []
for slug in sorted(entries):
    e = entries[slug]
    lines.append(
        f"\t'{slug}': {{ url: '{e['url']}', page: '{e['page']}', license: '{e['license']}', "
        f"licenseUrl: '{e.get('licenseUrl', '')}', credit: '{e['credit']}', alt: '{e['alt']}' }},"
    )

new_block = "const ingredientPhotos: Record<string, IngredientPhoto> = {\n" + '\n'.join(lines) + "\n};"
ING.write_text(text[:block.start()] + new_block + text[block.end():])

# validate slugs against the ingredient data
known = set(re.findall(r"slug: '([a-z0-9-]+)'", BATCH.read_text()))
known |= {n.lower().replace(' ', '-') for n in re.findall(r"base\('([^']+)'", ING.read_text())}
missing = [k for k in entries if k not in known]
print('photos after:', len(entries), '| added:', len(added), '| replaced:', len(replaced), '| already had one:', len(kept))
if replaced:
    print('replaced:', sorted(replaced))
print('slugs with no ingredient page:', missing)
print('licences:', sorted({e['license'] for e in entries.values()}))
json.dump({'added': added, 'kept': kept, 'missing': missing, 'total': len(entries)},
          open('/tmp/photo-merge.json', 'w'), indent=1)
