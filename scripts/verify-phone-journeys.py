"""Run against a local production build. No native clipboard, sharing or merchant visits."""
import argparse
import re
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright

SIZES = [(360, 800), (390, 844), (430, 932)]
COST = "/tools/filament-cost-calculator"
LENGTH = "/tools/filament-length-converter"
PRICE = "/tools/print-pricing-calculator"
SPOOL = "/tools/remaining-spool-calculator"
ENOUGH = "/tools/enough-filament-calculator"
POWER = "/tools/electricity-cost-calculator"
TIME = "/tools/print-time-estimator"
AMS = "/tools/ams-purge-waste-calculator"
COMPARE = "/tools/material-comparison"
FAILURE = "/tools/failure-rate-calculator"
SAVED = "filamentcalcs-settings-v2"
JOBS = {
    COST: ("g=100&p=25&w=0.05&c=CAD&pm=kg", "CA$2.63"),
    PRICE: ("m=2.5&e=0.2&h=6&pp=350&pl=5000&f=8&lh=0.5&lr=15&mk=3&c=USD&ex=m.h.lh", "$17.67"),
    TIME: ("g=100&p=custom&t=20", "5h 0m"),
    COMPARE: ("m=pla,petg", None),
    POWER: ("p=custom&w=100&h=10&r=custom&rt=0.18&c=USD", "$0.18"),
    FAILURE: ("s=9&f=1&g=5&p=20&c=USD", "10.0%"),
    AMS: ("mode=slicer&g=100&flush=20&pp=25&c=EUR", "€3.00"),
    SPOOL: ("c=420&e=220&o=1000&p=27&cur=CAD", "200 g"),
    ENOUGH: ("r=148&g=165&w=0&pg=0", "short by 17 g"),
    LENGTH: ("d=g&a=200&mat=petg&p=27&cur=CAD", "66.5 m"),
}


def params(page):
    return {k: v[0] for k, v in parse_qs(urlsplit(page.url).query, keep_blank_values=True).items()}


def check_phone(browser, base, width, height):
    context = browser.new_context(viewport={"width": width, "height": height},
                                  is_mobile=True, has_touch=True, reduced_motion="reduce")
    context.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base + "/") else r.abort())
    context.add_init_script("""Object.defineProperty(navigator, 'share', {
        configurable: true, value: ({url}) => { window.shared = url; }
    });""")
    page = context.new_page()
    page.set_default_timeout(4500)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    results = page.locator("#calculator-results")
    share = page.get_by_role("button", name="Share this result", exact=True)

    def ready():
        share.wait_for()
        page.wait_for_function("location.search.length > 1")
        page.evaluate("() => document.fonts.ready")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), page.url

    def visit(path):
        assert page.goto(base + path, wait_until="domcontentloaded").status == 200
        if path.startswith(("/tools/", "/spools/")):
            ready()

    def follow(target):
        link = page.locator(f'main a[href^="{target}?"]').first
        link.evaluate("a => a.scrollIntoView({block:'center'})")
        link.tap()
        page.wait_for_url(base + target + "?**")
        ready()

    def shared_url():
        page.evaluate("window.shared = null")
        share.press("Enter")
        page.wait_for_function("window.shared === location.href")
        return page.evaluate("window.shared")

    def keyboard_and_shares():
        for path, (query, value) in JOBS.items():
            visit(path + "?" + query)
            if value:
                expect(results).to_contain_text(value, use_inner_text=True)
                page.get_by_role("link", name="Details", exact=True).press("Enter")
                expect(results).to_be_focused()
                # Back up from the result through every input to the header.
                for _ in range(40):
                    page.keyboard.press("Shift+Tab")
                    focus = page.evaluate("""() => {
                      const e = document.activeElement, r = e.getBoundingClientRect();
                      const hit = document.elementFromPoint(r.x+r.width/2, r.y+r.height/2);
                      return {header: !!e.closest('header'), id: e.id || e.type || e.tagName,
                        covered: !e.contains(hit) && !!hit?.closest('.sticky')};
                    }""")
                    if focus["header"]:
                        break
                    if focus["covered"]:
                        errors.append(f"{path} focus hidden on {focus['id']}")
                else:
                    errors.append(path + " keyboard never reached header")
            original = params(page)
            url = shared_url()
            page.goto("about:blank")
            page.goto(url, wait_until="domcontentloaded")
            ready()
            if value:
                expect(results).to_contain_text(value, use_inner_text=True)
            assert params(page) == original, path
            # Exercise the fallback without using the device clipboard.
            page.evaluate("""() => {
                Object.defineProperty(navigator, 'share', {value: undefined});
                Object.defineProperty(navigator, 'clipboard', {value: {
                    writeText: url => {window.copied = url;}
                }});
            }""")
            share.tap()
            expect(page.get_by_role("button", name="Link copied")).to_be_visible()
            assert page.evaluate("window.copied") == url
        print(width, "10 calculators, keyboard traversal and share round trips")

    def tool_links():
        pairs = set()
        count = 0
        for source, (query, _) in JOBS.items():
            job = source + "?" + query
            visit(job)
            links = page.locator('main a[href*="/tools/"]:visible')
            for href in dict.fromkeys(links.evaluate_all("els => els.map(e => e.getAttribute('href'))")):
                target = urlsplit(href).path
                if target == source:
                    continue
                assert target in JOBS and href.startswith("/tools/"), href
                link = page.locator(f'main a[href="{href}"]:visible').first
                link.evaluate("a => a.scrollIntoView({block:'center'})")
                link.tap()
                page.wait_for_url(base + target + "**")
                ready()
                expect(page.locator("main h1")).to_have_count(1)
                pairs.add((source, target))
                count += 1
                visit(job)
        assert len(pairs) >= 27 and count >= 31, (len(pairs), count)
        print(width, len(pairs), "tool pairs,", count, "completed navigations")

    def phone_landings():
        # Re-enter the actual search landing paths without prefilled job inputs.
        visit("/tools")
        page.locator(f'main a[href="{COST}"]:visible').first.tap()
        ready()
        page.fill("#grams", "100")
        page.fill("#spool-price", "25")
        expect(results).to_contain_text("$2.63")
        page.get_by_role("link", name="Edit extra waste allowance").press("Enter")
        page.keyboard.press("Home")
        expect(results).to_contain_text("$2.50")
        visit(TIME)
        page.locator("#printer").tap()
        page.get_by_role("option", name="Custom", exact=True).tap()
        page.fill("#grams", "100")
        page.fill("#throughput", "20")
        expect(results).to_contain_text("5h 0m")
        visit(POWER)
        page.fill("#hours", "10")
        expect(results).to_contain_text("1.15")
        visit(FAILURE)
        for field, amount in [("successful", "9"), ("failed", "1"), ("avg-grams", "5"), ("price", "20")]:
            page.fill("#" + field, amount)
        expect(results).to_contain_text("$0.10")
        menu = page.get_by_role("button", name="Open menu")
        menu.press("Enter")
        page.keyboard.press("End")
        expect(page.get_by_role("menuitem", name="About")).to_be_focused()
        page.keyboard.press("Escape")
        expect(menu).to_be_focused()
        menu.press("Enter")
        for key in ("Home", "ArrowDown", "Enter"):
            page.keyboard.press(key)
        page.wait_for_url(base + COST + "**")
        ready()

    def to_pricing():
        for path, amount, currency in [(COST, "2.625", "CAD"), (AMS, "3", "EUR")]:
            visit(path + "?" + JOBS[path][0])
            follow(PRICE)
            query = params(page)
            assert (query["m"], query["c"]) == (amount, currency)
            assert query["pp"] == query["e"] == query["lr"] == ""
            for field, value in [("print-time-hours", "6"), ("hands-on", "30"), ("labor-rate", "15"),
                                 ("electricity", "0.2"), ("printer-price", "350")]:
                page.fill("#" + field, value)
            expect(results).to_contain_text("Suggested price", ignore_case=True)
        visit(LENGTH + "?d=m&a=10&dia=1.75&mat=pla&p=20&cur=USD")
        expect(results).to_contain_text("29.8 g", use_inner_text=True)
        follow(COST)
        assert 29.8 < float(params(page)["g"]) < 29.9
        expect(results).to_contain_text("$0.63")

    def examples():
        for guide, target, expected in [
            ("3d-printer-electricity-usage", POWER, "$0.18"),
            ("how-much-to-charge-for-3d-prints", PRICE, "$17.67"),
            ("filament-ran-out-mid-print", SPOOL, "148 g"),
            ("filament-ran-out-mid-print", ENOUGH, "short by 17 g"),
            ("how-long-does-1kg-filament-last", LENGTH, "335.3 m"),
            ("how-long-does-1kg-filament-last", COST, "$1.00"),
            ("which-3d-printer-to-buy", COST, "$0.90"),
            ("gifts-for-3d-printing-hobbyists", COST, "$0.90"),
        ]:
            visit("/guides/" + guide)
            follow(target)
            expect(results).to_contain_text(expected, use_inner_text=True)
            if target == PRICE:
                assert params(page)["ex"] == "m.h.lh"
            if target == COST:
                expect(results).to_contain_text("Example cost for this print (USD)")

    def saved_currency():
        visit(SPOOL)
        page.locator("#currency").tap()
        page.get_by_role("option", name="C$ CAD, Canadian Dollar").tap()
        page.fill("#price", "32")
        page.get_by_role("checkbox", name="Remember my settings on this device").check()
        visit(LENGTH)
        expect(page.locator("#price")).to_have_value("32")
        assert params(page)["cur"] == "CAD"
        record = page.evaluate("key => localStorage.getItem(key)", SAVED)
        visit("/")
        page.fill("#quick-grams", "125")
        page.fill("#quick-price", "24")
        follow(COST)
        expect(results).to_contain_text("$3.00")
        assert params(page)["c"] == "USD" and params(page)["w"] == "0"
        visit(AMS + "?" + JOBS[AMS][0])
        expect(results).to_contain_text("€3.00")
        assert page.evaluate("key => localStorage.getItem(key)", SAVED) == record
        visit(SPOOL)
        expect(page.locator("#price")).to_have_value("32")
        page.fill("#price", "22")
        visit("/spools/bambu-lab")
        page.fill("#current-weight", "500")
        follow(LENGTH)
        follow(COST)
        expect(page.locator("#price")).to_have_value("22")
        expect(results).to_contain_text("CA$5.71")
        page.get_by_role("button", name="Clear saved settings").tap()
        assert page.evaluate("key => localStorage.getItem(key)", SAVED) is None

    def currency_prices():
        visit(SPOOL)
        page.locator("#currency").tap()
        options = page.get_by_role("option")
        expect(options).to_have_count(12)
        codes = [re.search(r"\b([A-Z]{3}),", s)[1] for s in options.all_text_contents()]
        page.keyboard.press("Escape")
        for i, code in enumerate(codes):
            visit(SPOOL)
            page.locator("#currency").tap()
            page.get_by_role("option", name=re.compile(r"\b" + code + ",")).tap()
            page.fill("#price", str(40 + i))
            page.get_by_role("checkbox", name="Remember my settings on this device").check()
            visit(LENGTH)
            expect(page.locator("#price")).to_have_value(str(40 + i))
            assert params(page)["cur"] == code
        record = page.evaluate("key => localStorage.getItem(key)", SAVED)
        for i, code in enumerate(codes):
            visit(LENGTH + "?a=80&cur=" + code)
            expect(page.locator("#price")).to_have_value(str(40 + i))
            visit(LENGTH + "?a=80&p=15&cur=" + code)
            expect(page.locator("#price")).to_have_value("15")
            assert page.evaluate("key => localStorage.getItem(key)", SAVED) == record
        page.get_by_role("button", name="Clear saved settings").tap()
        print(width, "saved prices and URL overrides", *codes)

    def materials():
        visit(COMPARE)
        pla = page.get_by_role("button", name="PLA", exact=True)
        pla.press("Space")
        page.wait_for_function("!new URLSearchParams(location.search).get('m').split(',').includes('pla')")
        assert pla.get_attribute("aria-pressed") == "false", "PLA deselection not announced"
        pla.press("Enter")
        expect(pla).to_have_attribute("aria-pressed", "true")

    def spool_chain():
        for path, remaining in [(SPOOL, 280), ("/spools/bambu-lab", 247), ("/spools/esun", 330),
                                ("/spools/polymaker", 360), ("/spools/prusament", 306)]:
            visit(path)
            page.fill("#current-weight", "500")
            page.fill("#price", "27")
            page.locator("#currency").tap()
            page.get_by_role("option", name="C$ CAD, Canadian Dollar").tap()
            expect(results).to_contain_text(f"{remaining} g", use_inner_text=True)
            follow(ENOUGH)
            expect(page.locator("#remaining")).to_have_value(str(remaining))
            page.fill("#print-grams", "100")
            expect(results).to_contain_text("Yes")
            page.go_back()
            expect(results).to_contain_text(f"{remaining} g", use_inner_text=True)
            follow(LENGTH)
            expect(page.locator("#amount")).to_have_value(str(remaining))
            assert params(page).get("p") == "27" and params(page)["cur"] == "CAD", f"{path} lost CAD price"
            follow(COST)
            expect(page.locator("#price")).to_have_value("27")
            assert params(page)["c"] == "CAD" and params(page)["g"] == str(remaining)
            if remaining == 247:
                expect(results).to_contain_text("CA$7.00")
        visit(LENGTH + "?d=g&a=0.03&p=0&cur=EUR")
        follow(COST)
        assert (params(page)["g"], params(page)["p"]) == ("0.03", "0"), "lost small weight or explicit zero"

    def expect_missing_price(grams):
        assert params(page).get("p") == "", f"missing price became {params(page).get('p')}"
        assert (params(page)["g"], params(page)["c"]) == (grams, "CAD")
        expect(page.locator("#price")).to_have_value("")
        expect(page.get_by_text("Enter price per kg", exact=True)).to_be_visible()
        expect(results).to_contain_text("Enter price per kg")
        expect(results.locator('a[href^="/tools/print-pricing-calculator?"]')).to_have_count(0)

    def spool_example():
        visit("/spools/bambu-lab")
        page.fill("#current-weight", "500")
        expect(page.locator("#price-hint")).to_contain_text("Example price in USD")
        visit(shared_url()[len(base):])
        page.locator("#currency").tap()
        page.get_by_role("option", name="C$ CAD, Canadian Dollar").tap()
        follow(LENGTH)
        assert params(page)["p"] == "", "untouched USD sample became a CAD price"
        follow(COST)
        expect_missing_price("247")

    def explicit_prices():
        for price, total in [("0", "CA$0.00"), ("20", "CA$5.19"), ("22", "CA$5.71"), ("27", "CA$7.00")]:
            visit("/spools/bambu-lab")
            page.fill("#current-weight", "500")
            page.fill("#price", "")
            page.fill("#price", price)
            page.locator("#currency").tap()
            page.get_by_role("option", name="C$ CAD, Canadian Dollar").tap()
            follow(LENGTH)
            assert (params(page)["p"], params(page)["cur"]) == (price, "CAD")
            follow(COST)
            expect(page.locator("#price")).to_have_value(price)
            expect(results).to_contain_text(total)
            expect(page.get_by_text("The example price is a US-dollar figure.", exact=False)).to_have_count(0)
            assert "ex" not in params(page)

    def guide_example():
        visit("/guides/cheap-vs-premium-filament")
        expect(page.locator("#math + p")).to_contain_text("$0.75")
        follow(COST)
        assert params(page)["p"] == "14.99", "guide example price differs from calculator"
        expect(results).to_contain_text("$0.75")
        expect(results).to_contain_text("Example cost for this print (USD)")
        original = shared_url()
        page.fill("#price", "27")
        expect(results).not_to_contain_text("Example")
        expect(results).to_contain_text("$1.35")
        visit(original[len(base):])
        expect(results).to_contain_text("Example cost for this print (USD)")
        page.locator("#currency").tap()
        page.get_by_role("option", name="C$ CAD, Canadian Dollar").tap()
        expect_missing_price("50")

    def blank_price():
        visit(LENGTH + "?d=g&a=200&cur=CAD")
        original = shared_url()
        page.fill("#price", "55")
        page.get_by_role("checkbox", name="Remember my settings on this device").check()
        visit(LENGTH)
        expect(page.locator("#price")).to_have_value("55")
        visit(original[len(base):])
        assert page.input_value("#price") == "", "shared blank acquired recipient's saved price"
        follow(COST)
        expect_missing_price("200")
        visit(shared_url()[len(base):])
        expect_missing_price("200")
        page.get_by_role("radio", name="Spool price").check()
        expect(page.locator("#spool-price")).to_have_value("")
        expect(results).to_contain_text("Enter spool price")
        page.get_by_role("radio", name="Price per kg").check()
        expect_missing_price("200")
        page.fill("#price", "0")
        expect(results).to_contain_text("CA$0.00")
        visit(LENGTH)
        expect(page.locator("#price")).to_have_value("55")

    for case in [keyboard_and_shares, tool_links, materials, phone_landings, to_pricing, spool_chain,
                 spool_example, explicit_prices, guide_example, examples, saved_currency, currency_prices, blank_price]:
        try:
            case()
        except AssertionError as e:
            errors.append(f"{case.__name__} {str(e)[:225]}")
    context.close()
    return errors


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", default="http://127.0.0.1:3478")
    base = parser.parse_args().base_url.rstrip("/")
    assert urlsplit(base).hostname in ("localhost", "127.0.0.1")
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        failures = [(w, e) for w, h in SIZES for e in check_phone(browser, base, w, h)]
        browser.close()
    for failure in failures:
        print(*failure)
    print("Failures", len(failures))
    raise SystemExit(bool(failures))
