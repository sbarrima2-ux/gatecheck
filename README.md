[![Gatecheck](cover.svg)](https://sbarrima2-ux.github.io/gatecheck/)

# Gatecheck

Compare recorded model replies with expected phrases and a per-case token budget.

**[Open demo ↗](https://sbarrima2-ux.github.io/gatecheck/)** · [Sponsor this project](https://github.com/sbarrima2-ux/gatecheck/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20Gatecheck.%20Please%20reply%20here.) · [Report a problem](https://github.com/sbarrima2-ux/gatecheck/issues/new)

## Try it

Case | expected | reply | tokens | limit. Edit the built-in example, then select **Run checks**.

```text
Refund | 30 days | Returns within 30 days | 24 | 40
Shipping | free | Free shipping | 52 | 35
Hours | 9 am | Opens at noon | 16 | 30
```

Copy or download the result. Share copies the demo URL without your input. Processing runs entirely in your browser.

## How it works

Use =paid for a whole reply or paid for a whole word. Matching ignores case and repeated spaces. A phrase can occur in a denial. Refresh recorded replies when prompts change.

Run `node check.js cases.txt` to grade recorded outputs. Each line contains a name, expected phrase, actual reply, token count and limit separated by pipes. A mismatch or overrun exits with code 1. Make Checks a required status check to enforce passing results before merge.

## Develop

Open `index.html` directly or serve the directory with `python3 -m http.server 8080`. The browser and tests share the same `analyze(input)` function in [engine.js](engine.js). Run `node test.js` with Node 22 or newer. No package installation or API key needed.

## Support

[Start a sponsorship conversation](https://github.com/sbarrima2-ux/gatecheck/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20Gatecheck.%20Please%20reply%20here.) to help fund more test cases and accessibility improvements. Issues are public. Keep payment and contact details private.

## More tools

[PromptVeil](https://sbarrima2-ux.github.io/promptveil/) · [RowMint](https://sbarrima2-ux.github.io/rowmint/) · [SourceNest](https://sbarrima2-ux.github.io/sourcenest/) · [Pairloom](https://sbarrima2-ux.github.io/pairloom/)
