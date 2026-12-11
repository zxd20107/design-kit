# Gallery deployment

The public [gallery](https://zxd20107.github.io/design-kit/) serves the static site under docs/. The v0.6 deployment and browser check are recorded in the [baseline](research/BASELINE-2026-12-11.md). Validate each new deployment against its own commit and its rendered content.

To preview, run `python3 -m http.server 8765 --bind 127.0.0.1 --directory docs`, then open http://127.0.0.1:8765/. Personal feedback stays in the browser. Keep private exports and unlicensed assets out of the public tree.

For a repeatable browser review, serve docs as above and run `python3 tools/check_gallery.py` in an environment with Python Playwright and Chromium. Supply the public Pages URL as the argument to repeat the checks after deployment. The script uses temporary browser contexts for feedback.
