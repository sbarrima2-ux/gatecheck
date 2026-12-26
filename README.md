[![Gatecheck](cover.svg)](https://sbarrima2-ux.github.io/gatecheck/)

# Gatecheck

Generate answers, grade them with a second model call and check exact answers and token budgets.

**[Open demo ↗](https://sbarrima2-ux.github.io/gatecheck/)** · [Sponsor this project](https://github.com/sbarrima2-ux/gatecheck/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20Gatecheck.%20Please%20reply%20here.) · [Report a problem](https://github.com/sbarrima2-ux/gatecheck/issues/new)

**[▶ Watch Gatecheck in 60 seconds](https://sbarrima2-ux.github.io/gatecheck/media/overview.mp4)** · [Download MP4](https://github.com/sbarrima2-ux/gatecheck/raw/refs/heads/main/media/overview.mp4)

[![Play the narrated one-minute Gatecheck walkthrough](media/overview.jpg)](https://sbarrima2-ux.github.io/gatecheck/media/overview.mp4)

## Live regression gate

Edit `prompt.txt` and `golden.txt` to run a candidate against up to eight short-answer cases. The same Qwen checkpoint makes separate candidate and judge calls. An exact check also has to pass. The CI job fails on any mismatch, case budget overrun, accuracy drop or aggregate token increase above 20% relative to `baseline.json`. Token counts use the tokenized prompt and decoded completion, including text after the first line. Judge tokens are reported separately. The initial three geography cases are a smoke suite. Review the example in ai.mjs before switching domains.

Run `npm install --no-save --ignore-scripts @huggingface/transformers@3.8.1` then `node grade.mjs`. Inspect report.json locally or download the model report in Actions. Make model-gate a required check in repository settings to prevent merges on failure.

**Qwen2.5 · first download ≈ 520 MB**. Model files load from Hugging Face and runtime files from jsDelivr. Inference runs here. Use a desktop browser with enough free memory.

Select **Run model gate** to run the example. Try another loads a second case.

## Quick mode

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

Serve this directory with `python3 -m http.server 8080`. The browser and tests share the same `analyze(input)` function in [engine.js](engine.js). Run `node test.js` and `node ai.test.mjs` with Node 22 or newer. No package installation or API key needed.

## Support

[Start a sponsorship conversation](https://github.com/sbarrima2-ux/gatecheck/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20Gatecheck.%20Please%20reply%20here.) to help fund more test cases and accessibility improvements. Issues are public. Keep payment and contact details private.

## More tools

[PromptVeil](https://sbarrima2-ux.github.io/promptveil/) · [RowMint](https://sbarrima2-ux.github.io/rowmint/) · [SourceNest](https://sbarrima2-ux.github.io/sourcenest/) · [Pairloom](https://sbarrima2-ux.github.io/pairloom/)

### Model sources

[Qwen2.5 0.5B Instruct](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct) via [Transformers.js](https://huggingface.co/docs/transformers.js). Revisions are pinned in runtime.mjs. Model outputs can be wrong. Test with non-sensitive examples first.
