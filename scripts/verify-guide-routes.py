"""Local phone link sweep. --public also checks published affiliate markup, never Amazon."""
import argparse
import json
import subprocess
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

from playwright.sync_api import sync_playwright

SIZES = [(360, 800), (390, 844), (430, 932)]
SITE = "https://filamentcalcs.com"
CARD = 'aside[aria-label="Related Amazon product picks"]'
REGISTRY = """
import { GUIDES } from './src/lib/guides.ts';
import { TOOLS } from './src/lib/tools.ts';
import { AFFILIATE_PICKS, getAffiliatePicks } from './src/lib/commerce.ts';
console.log(JSON.stringify({
  guides: GUIDES.map(g => '/guides/' + g.slug),
  tools: TOOLS.map(t => '/tools/' + t.slug),
  cards: Object.fromEntries(Object.keys(AFFILIATE_PICKS).map(p => [p,getAffiliatePicks(p).map(t => t.url)]))
}));
"""


def amazon_route(href):
    u = urlsplit(href)
    assert u.scheme == "https" and u.hostname == "www.amazon.com"
    query = parse_qs(u.query)
    assert query.get("k") or "/dp/" in u.path, "Missing search terms or product"
    return u.path, query.get("k", [""])[0]


def local_links(browser, base, registry):
    context = browser.new_context(is_mobile=True, has_touch=True, reduced_motion="reduce")
    context.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base + "/") else r.abort())
    page = context.new_page()
    page.set_default_timeout(6000)
    errors, routes, pairs, inline = [], defaultdict(set), set(), defaultdict(list)
    page.on("pageerror", lambda e: errors.append(str(e)))
    hits = 0
    for path in registry["guides"] + registry["tools"]:
        assert page.goto(base + path, wait_until="domcontentloaded").ok, path
        if path in registry["tools"]:
            page.get_by_role("button", name="Share this result").wait_for()
        else:
            page.locator("article h1").wait_for()
        links = page.locator("main a[href]")
        hrefs = links.evaluate_all("els => els.map(e => e.href)")
        for i, href in enumerate(hrefs):
            url = urlsplit(href)
            if url.hostname == "www.amazon.com":
                if not links.nth(i).evaluate("(el, selector) => !!el.closest(selector)", CARD):
                    inline[path].append(amazon_route(href))
            elif href.startswith((base + "/", SITE + "/")):
                routes[url.path + ("?" + url.query if url.query else "")].add(unquote(url.fragment))
                if path in registry["tools"] and url.path in registry["tools"] and path != url.path:
                    pairs.add((path, url.path))
            else:
                # Check source link markup and tap targets without visiting third parties.
                assert url.scheme == "https" and url.hostname, (path, i)
        for width, height in SIZES:
            page.set_viewport_size({"width": width, "height": height})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (path, width)
            for i in range(len(hrefs)):
                link = links.nth(i)
                if link.is_visible():
                    link.tap(trial=True)
                    hits += 1
    for path, fragments in routes.items():
        if fragments == {""}:
            assert context.request.get(base + path, max_redirects=0).status == 200, path
        else:
            assert page.goto(base + path, wait_until="domcontentloaded").ok, path
            for anchor in fragments - {""}:
                page.wait_for_function("id => !!document.getElementById(id)", arg=anchor)
    assert not errors, errors
    print("Local", len(registry["guides"]), "guides,", len(registry["tools"]), "tools,",
          len(routes), "destinations,", sum(len(v - {""}) for v in routes.values()), "fragments,",
          len(pairs), "distinct tool pairs,", hits, "actionable links across three widths")
    context.close()
    return inline


def check_public(browser, registry, inline):
    # Use the published pages for tag-dependent cards. Disable scripts, analytics and third parties.
    context = browser.new_context(java_script_enabled=False, has_touch=True, is_mobile=True)
    context.route("**/*", lambda r: r.continue_() if r.request.url.startswith(SITE + "/")
                  and r.request.resource_type in ("document", "stylesheet", "font") else r.abort())
    page = context.new_page()
    page.set_default_timeout(8000)
    tags, counts = set(), Counter()
    paths = set(registry["guides"] + registry["tools"]) | set(registry["cards"])
    for path in sorted(paths):
        assert page.goto(SITE + path).status == 200, path
        links = page.locator('main a[href*="amazon.com"]')
        found = {"card": [], "inline": []}
        for link in links.all():
            href = link.get_attribute("href")
            kind = "card" if link.evaluate("(el, selector) => !!el.closest(selector)", CARD) else "inline"
            found[kind].append(amazon_route(href))
            values = parse_qs(urlsplit(href).query).get("tag", [])
            assert len(values) == 1 and values[0].strip(), (path, kind, "missing or duplicate tag")
            tags.add(values[0])
            assert link.get_attribute("target") == "_blank", path
            assert {"sponsored", "nofollow", "noopener", "noreferrer"} <= set(link.get_attribute("rel").split()), path
            counts[kind] += 1
        assert found["card"] == [amazon_route(url) for url in registry["cards"].get(path, [])], path
        assert found["inline"] == inline[path], path
        if found["card"]:
            assert "As an Amazon Associate I earn from qualifying purchases" in page.locator(CARD).inner_text(), path
        if found["inline"]:
            assert "Amazon links are affiliate links" in page.locator("main").inner_text(), path
        for width, height in SIZES:
            page.set_viewport_size({"width": width, "height": height})
            for link in links.all():
                link.tap(trial=True)
    assert len(tags) == 1 and counts["card"] and counts["inline"]
    print("Published", len(paths), "pages,", dict(counts), "matching destinations and one consistent tag")
    context.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", default="http://127.0.0.1:3478")
    parser.add_argument("--public", action="store_true")
    args = parser.parse_args()
    assert urlsplit(args.base_url).hostname in ("localhost", "127.0.0.1")
    registry = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", REGISTRY],
                                                 cwd=Path(__file__).resolve().parents[1]))
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        inline = local_links(browser, args.base_url.rstrip("/"), registry)
        if args.public:
            check_public(browser, registry, inline)
        browser.close()
