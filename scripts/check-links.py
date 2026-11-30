from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src"):
            if key in attrs:
                self.links.append(attrs[key])


SKIP_PARTS = {".chrome-qa-profile", "qa-screenshots"}

errors = []
for html_file in ROOT.rglob("*.html"):
    if any(part in SKIP_PARTS for part in html_file.relative_to(ROOT).parts):
        continue
    parser = LinkParser()
    parser.feed(html_file.read_text(encoding="utf-8"))
    for link in parser.links:
        if link.startswith(("http:", "https:", "mailto:", "#")) or not link:
            continue
        clean_link = link.split("#")[0]
        if not clean_link:
            continue
        target = (html_file.parent / clean_link).resolve()
        if not target.exists():
            errors.append(f"{html_file.relative_to(ROOT)} -> {link}")

if errors:
    print("Missing links:")
    for error in errors:
        print(f"- {error}")
    raise SystemExit(1)

print("All local links passed.")
