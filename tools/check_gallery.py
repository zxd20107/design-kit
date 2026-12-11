"""Smoke-test a served Design Kit gallery using Playwright and an installed Chromium."""
import argparse
import re
import shutil
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright


def check_journal_figures(page, base, records):
    batch = [r for r in records if r.get("batch") == "v0.9"]
    page.locator("#batch-link").click()
    expect(page.locator(".card")).to_have_count(7)
    expect(page.locator('[data-collection="batch-v09"]')).to_have_attribute("aria-pressed", "true")
    for record in batch:
        card = page.locator(".card").filter(has=page.get_by_role("heading", name=record["title"], exact=True))
        img = card.locator(".preview img")
        img.scroll_into_view_if_needed()
        expect(img).to_have_attribute("src", record["preview"]["thumbnail"])
        img.evaluate("img => img.decode()")
        assert img.get_attribute("data-fallback") is None
        link = card.get_by_role("link", name="对照阅读这幅图")
        expect(link).to_have_attribute("href", "journal-figures.html?" + record["paper"]["journal"].lower() + "=" + record["id"])

    page.locator("#q").fill("10.1126/science.adf4915")
    expect(page.locator(".card")).to_have_count(2)
    page.locator(".card").first.get_by_role("link", name="对照阅读这幅图").click()
    science = page.get_by_role("article", name="Science 图版", exact=True)
    expect(science.get_by_role("combobox")).to_have_value("R9-COAL-4")
    for button in page.locator(".tasks button").all():
        button.click()
        expect(button).to_have_attribute("aria-pressed", "true")
    for record in batch:
        x, y, w, h = record["reading"]["crop"]
        assert min(x, y) >= 0 and min(w, h) > 0 and max(x + w, y + h) <= 1.000001
        journal = record["paper"]["journal"]
        plate = page.get_by_role("article", name=journal + " 图版", exact=True)
        plate.get_by_role("combobox").select_option(record["id"])
        expect(plate.locator(".version")).to_have_text(record["paper"]["version"])
        expect(plate.locator(".caption")).to_have_attribute("href", record["url"])
        expect(plate.locator(".doi")).to_have_attribute("href", record["attribution_url"])
        zoom = plate.get_by_role("button")
        zoom.focus()
        page.keyboard.press("Enter")
        expect(zoom).to_have_attribute("aria-pressed", "true")
        image = plate.locator("img")
        image.evaluate("img => img.decode()")
        expect(image).to_have_js_property("naturalWidth", record["reading"]["width"])
        expect(image).to_have_js_property("naturalHeight", record["reading"]["height"])
        assert plate.locator(".frame").evaluate("el => el.clientWidth > 50 && el.clientHeight > 50")
        page.keyboard.press("Enter")
        expect(zoom).to_have_attribute("aria-pressed", "false")

    # A shared URL restores both selections, including a custom cross-journal pair.
    previous = page.locator(".picker select").evaluate_all("nodes => nodes.map(n => n.value)")
    page.reload(wait_until="domcontentloaded")
    expect(page.get_by_role("combobox")).to_have_count(2)
    for picker, value in zip(page.get_by_role("combobox").all(), previous, strict=True):
        expect(picker).to_have_value(value)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.get_by_role("link", name="返回七幅论文图").click()
    expect(page.locator(".card")).to_have_count(7)


def check(page, base):
    with page.expect_response(urljoin(base, "catalog.json")) as loaded:
        page.goto(urljoin(base, "#batch-v08"), wait_until="domcontentloaded")
    index = loaded.value
    assert index.ok, index.status
    total = len(index.json()["records"])
    expect(page.locator("#count")).to_have_text(f"4 个匹配 / {total} 个条目")
    cards = page.locator(".card")
    for preview in cards.locator(".preview img").all():
        preview.scroll_into_view_if_needed()
        expect(preview).to_have_attribute("src", re.compile(".+"))
        preview.evaluate("img => img.decode()")
        assert preview.get_attribute("data-fallback") is None
    tree = cards.filter(has=page.get_by_role("heading", name="层级表格"))
    tree.get_by_role("button", name="放大 层级表格").click()
    dialog = page.get_by_role("dialog")
    for name, width in [("折叠父行", 538), ("展开三条回复", 772)]:
        dialog.get_by_role("button", name=name).click()
        dialog.locator("img").evaluate("img => img.decode()")
        expect(dialog.locator("img")).to_have_js_property("naturalWidth", width)
        expect(dialog.get_by_role("button", name=name)).to_have_attribute("aria-pressed", "true")
    expect(dialog.get_by_role("link", name="前往原站体验")).to_have_attribute(
        "href", "https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/examples/treegrid-1/"
    )
    page.keyboard.press("Escape")
    tree.get_by_role("button", name="值得参考").click()
    page.reload(wait_until="domcontentloaded")
    page.get_by_role("button", name="我的参考").click()
    expect(cards).to_have_count(1)
    expect(cards.locator("h2")).to_have_text("层级表格")

    page.locator('[data-collection="batch-v08"]').click()
    paper = cards.filter(has=page.get_by_role("heading", name="十二幅热图怎样共用一套读法"))
    paper.locator(".preview").click()
    dialog.locator("img").evaluate("img => img.decode()")
    expect(dialog.locator("img")).to_have_js_property("naturalWidth", 2325)
    dialog.get_by_role("link", name="进入读图实验").click()
    page.locator("#figure-image").evaluate("img => img.decode()")
    for letter in "ABCDEFGHIJKL":
        page.get_by_role("button", name="放大面板 " + letter, exact=True).click()
        expect(page.locator("#detail-title")).to_contain_text("面板 " + letter)
        expect(page.locator("#panel")).to_be_focused()
        assert page.locator("#paper").evaluate("el => el.clientWidth > 0 && el.clientHeight > 0")
        page.get_by_role("button", name="返回全图").click()
        expect(page.locator("#panel")).to_have_value("")
    page.locator("#panel").focus()
    page.keyboard.press("ArrowDown")
    expect(page.locator("#detail-title")).to_contain_text("面板 A")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.get_by_role("link", name="返回 v0.8 作品").click()
    expect(cards).to_have_count(4)
    page.goto(urljoin(base, "#batch-v07"), wait_until="domcontentloaded")
    expect(page.locator("#count")).to_have_text(f"5 个匹配 / {total} 个条目")
    check_journal_figures(page, base, index.json()["records"])
    page.goto(urljoin(base, "board-study.html"), wait_until="domcontentloaded")
    page.locator("#hotspot").click()
    for value in ("notes", "tracks"):
        page.locator(f'input[value="{value}"]').check()
        page.locator("#run").click()
        page.locator("#hotspot").click()
        expect(page.locator("#" + value)).to_be_visible()
        page.locator("#back").click()
        page.locator("#edit").click()
        expect(page.locator(f'input[value="{value}"]')).to_be_checked()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", nargs="?", default="http://127.0.0.1:8765/")
    args = parser.parse_args()
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=shutil.which("chromium"))
        for width, height in [(1360, 900), (390, 844)]:
            page = browser.new_page(viewport={"width": width, "height": height})
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            check(page, args.url.rstrip("/") + "/")
            assert not errors, errors
            page.close()
            print(f"Passed gallery, journal comparison, figure reader, captures and board navigation at {width} × {height}")
        browser.close()


if __name__ == "__main__":
    main()
