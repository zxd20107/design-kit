"""Smoke-test a served Design Kit gallery using Playwright and an installed Chromium."""
import argparse
import shutil
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright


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
        expect(preview).to_have_js_property("complete", True)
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

    page.locator("#batch-link").click()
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
    page.get_by_role("link", name="返回本轮作品").click()
    expect(cards).to_have_count(4)
    page.goto(urljoin(base, "#batch-v07"), wait_until="domcontentloaded")
    expect(page.locator("#count")).to_have_text(f"5 个匹配 / {total} 个条目")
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
            print(f"Passed gallery, figures, captures and board navigation at {width} × {height}")
        browser.close()


if __name__ == "__main__":
    main()
