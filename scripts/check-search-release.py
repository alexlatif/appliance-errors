"""Verify built search surfaces before uploading to Pages."""
import hashlib
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

ROOT = Path("dist")
ORIGIN = "https://applianceerrors.com"
SAMPLES = ["/", "/brands/", "/brands/bosch/", "/brands/bosch/dishwasher/",
           "/brands/bosch/dishwasher/e15/", "/brands/ge/dishwasher/reset/",
           "/brands/ge/washer/diagnostic-mode/", "/appliances/washer/",
           "/models/", "/models/ge/pvd28bynfs/", "/tools/error-code-lookup/",
           "/error/", "/error/f1/", "/costs/washer/", "/symptoms/", "/about/"]


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonicals, self.robots, self.links, self.schemas = [], [], [], []
        self.headings, self.titles = [], []
        self.tag = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if tag in ("title", "h1"):
            self.tag = tag
            (self.titles if tag == "title" else self.headings).append("")
        if tag == "link" and attr.get("rel") == "canonical":
            self.canonicals.append(attr.get("href"))
        if tag == "meta" and attr.get("name") == "robots":
            self.robots.append(attr.get("content", "").lower())
        if tag == "a" and attr.get("href"):
            self.links.append(urlsplit(attr["href"]))
        if tag == "script" and attr.get("type") == "application/ld+json":
            self.tag = "schema"

    def handle_data(self, data):
        if self.tag == "h1":
            self.headings[-1] += data
        elif self.tag == "title":
            self.titles[-1] += data
        elif self.tag == "schema":
            self.schemas.append(json.loads(data))

    def handle_endtag(self, tag):
        if tag == self.tag or (tag == "script" and self.tag == "schema"):
            self.tag = None


class ComparisonPage(Page):
    """Hash reader-visible article content and search signals independently of analytics bundles."""
    def __init__(self, html):
        self.in_main = False
        self.hidden = False
        self.article = []
        self.metadata = []
        super().__init__(html)

    def handle_starttag(self, tag, attrs):
        super().handle_starttag(tag, attrs)
        attr = dict(attrs)
        if tag == "main":
            self.in_main = True
        if tag in ("script", "style"):
            self.hidden = True
        if tag == "meta" and (attr.get("name") == "description" or attr.get("property", "").startswith("og:")):
            self.metadata.append((attr.get("name") or attr.get("property"), attr.get("content")))
        if self.in_main and tag in ("h1", "h2", "h3", "a", "img"):
            self.article.append((tag, attr.get("href"), attr.get("alt"), attr.get("src")))

    def handle_endtag(self, tag):
        super().handle_endtag(tag)
        if tag == "main":
            self.in_main = False
        if tag in ("script", "style"):
            self.hidden = False

    def handle_data(self, data):
        super().handle_data(data)
        if self.in_main and not self.hidden and data.strip():
            self.article.append(" ".join(data.split()))

    def fingerprint(self):
        if not self.article:
            raise ValueError("Comparison page has no article")
        record = [self.titles, self.metadata, self.canonicals, self.robots, self.schemas, self.article]
        return hashlib.sha256(json.dumps(record, sort_keys=True).encode()).hexdigest()


def canonical(page, path):
    if page.canonicals != [ORIGIN + path]:
        raise ValueError(f"{path} canonical mismatch: {page.canonicals}")


def check():
    xml = ElementTree.parse(ROOT / "sitemap.xml")
    urls = [e.text for e in xml.findall(".//{*}loc")]
    assert urls and len(urls) == len(set(urls)), "Duplicate or empty sitemap"
    redirects = {line.split()[0] for line in (ROOT / "_redirects").read_text().splitlines()
                 if line.startswith("/")}
    for address in urls:
        path = urlsplit(address).path
        assert address == ORIGIN + path and path.endswith("/") and path not in redirects, address
        page = Page((ROOT / path[1:] / "index.html").read_text())
        canonical(page, path)
        assert not any("noindex" in rule for rule in page.robots), path
    controls = json.loads((Path(__file__).parent / "pilot-comparisons.json").read_text())
    for path, expected in controls.items():
        rendered = ComparisonPage((ROOT / path[1:] / "index.html").read_text())
        assert rendered.fingerprint() == expected, f"Pilot comparison changed at {path}"
    titles = set()
    for path in SAMPLES:
        page = Page((ROOT / path[1:] / "index.html").read_text())
        canonical(page, path)
        assert len(page.titles) == len(page.headings) == 1 and page.headings[0].strip(), path
        assert page.titles[0].strip() and page.titles[0] not in titles, path
        titles.add(page.titles[0])
        assert page.schemas and all(schema.get("@type") and schema.get("@context") for schema in page.schemas), path
        for link in page.links:
            if link.netloc or not link.path.startswith("/"):
                continue
            target = ROOT / link.path[1:]
            assert target.is_file() or (target / "index.html").is_file(), (path, link.path)
    # Negative fixture exercises the same validator used on every submitted URL.
    try:
        canonical(Page('<link rel="canonical" href="https://example.com/">'), "/")
    except ValueError:
        pass
    else:
        raise AssertionError("Mismatched canonical passed")
    print(f"{len(urls)} sitemap URLs, {len(SAMPLES)} templates and the negative fixture passed")


if __name__ == "__main__":
    check()
