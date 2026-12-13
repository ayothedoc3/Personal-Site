# ayothedoc-deidentify

A small TypeScript library that finds and masks identifiers in clinical text. It is the standalone version of the de-identification demo on [ayothedoc.com/tools/de-identify](https://ayothedoc.com/tools/de-identify).

The rules run on the machine that holds the note. The command-line tool never opens a network connection. The demo page runs the same rules in the browser, and the text you paste is not uploaded.

**This is not a certified HIPAA, GDPR, or NDPR de-identification tool. A person has to review the output before it is shared, stored, or sent to a model.**

## What it does

`detectEntities` returns spans. `deidentify` rewrites them in one of three ways:

| Method | Result |
| --- | --- |
| `mask` | `[NAME]`, `[DATE]`, `[PHONE]`, and the same pattern for the other labels |
| `replace` | A stand-in from a fixed public list. Calendar dates move forward 17 days. |
| `hash` | `name_hhhhhh`: the label in lower case, an underscore, and the first 6 hex digits of a djb2 hash of the span |

Labels: `NAME`, `DATE`, `PHONE`, `EMAIL`, `ADDRESS`, `MRN`, `ID`, `SSN`, `ZIP`.

Names are tagged when a label (`Patient:`, `Next of kin:`) or an honorific (`Dr`, `Mrs`, `Alhaji`, `Nurse`) is attached. The honorific is part of the span. A single clinical word after `Patient:` (`Stable`, `Improved`) is left alone.

Phones include `+234`, an optional trunk `(0)`, `080x` / `070x` / `090x` groupings, and a Lagos `020` landline, plus the US forms the original demo matched.

Record numbers are tagged when a label such as `Hospital No`, `Folder`, `Card`, or `File` introduces them. `NHIS`, `NIN`, `BVN`, and insurance or member numbers use the `ID` label. A labeled identifier wins over a phone-shaped substring inside it.

Dates include ISO dates, `14 March 1988`, `20th November 2026`, and numeric dates. An ambiguous slash date is read as day/month/year. `03/14/1968` is month-first because 14 cannot be a month. Two-digit years use a fixed pivot at 50. `yesterday` and `last Tuesday` are not dates to this tool.

Addresses are an `Address:` line, or a numbered street (`14 Allen Avenue`, `22 Oyemekun Road`, `Close`, `Crescent`, `Estate`, `Layout`) with up to three trailing places. A hospital name is not an address. A postal code is tagged when it is labeled, or when it is ZIP+4. A bare five-digit number is not a postal code.

An optional in-browser model can be switched on. It is `Xenova/bert-base-NER` through transformers.js, the same model the website demo loads. Person tokens become `NAME` and location tokens become `ADDRESS`. Organisation tokens are ignored. The measured numbers below do not include it. The model was trained on English news, not Nigerian clinical notes, so it misses many names and can mark ordinary words.

## Nothing in the note leaves the machine

- `npm run cli` and `npm test` use only Node and the files in this package.
- The demo serves `demo/index.html` and `dist/` from `127.0.0.1`. Typing and the Mask / Replace / Hash buttons stay in the page.
- The "Enable local name model" button is the one network request. It downloads model weights from jsDelivr. The note is not part of that request. Leave the button alone and the page makes no request.

`replace` and `hash` are not secret. The stand-in lists, the 17-day shift, and the hash function are in this repository. Anyone with the code can reverse a stand-in or a short hash. They are for making a note readable in a demo, not for producing a pseudonym you could publish.

## How to run

Node 22 or newer.

In this website repository the package is the `deidentify-oss/` directory. Published on its own, that directory is the project root. Run the commands from there.

```bash
npm install
npm test
npm run eval
npm run build
npm run demo
```

The demo listens on http://127.0.0.1:4173/.

A note on stdin:

```bash
printf '%s\n' 'Patient: Adaeze Okonkwo  Phone: +234 803 555 0142' | npm run cli -- --method mask
```

```
Patient: [NAME]  Phone: [PHONE]
```

`--method` is `mask` (the default), `replace`, or `hash`. `--json` prints the spans and the rewritten text. Pass a file path to read that file instead of stdin.

From TypeScript, after `npm run build`:

```ts
import { deidentify, detectEntities } from "ayothedoc-deidentify"

const note = "Patient: Adaeze Okonkwo  Phone: +234 803 555 0142"
detectEntities(note)
deidentify(note, "mask")
```

The package has no runtime dependencies. Tests, the eval script, and the CLI run the TypeScript sources directly with Node's type stripper. `npm run build` emits `dist/` for the demo page and for the package entry.

## How this differs from the website demo

The website demo is unchanged. This package keeps its labels, the three methods, the djb2 hash, the stand-in name list, the US sample note, and the way word-piece tokens are joined.

The rules are wider where a Nigerian outpatient note needs them: full `+234` and `080x` numbers, day-month-year dates, NHIS and NIN labels, folder and card numbers, honorifics including `Alhaji` and `Nurse`, and street types such as Close and Crescent. A date stand-in is the same calendar date plus 17 days. On the website, a date stand-in is a digit scramble. A bare five-digit number is no longer tagged as a ZIP. An identifier no longer continues through a full stop into the next sentence.

## Evaluation

These numbers are a development check. The same author wrote the rules and the 32 synthetic notes, then marked the spans the rules ought to find, including spans the rules are known to miss. That is not a held-out test, not a dual annotation, and not a clinical validation. Precision of 100% on this set means the rules did not fire on the decoys that were written into these notes. It does not mean the tool is safe on a real record.

Every person, phone, address, and identifier in `eval/corpus.ts` is invented. Phones use `555`. Mailboxes use `example.com`. There is no real patient text in this repository.

The optional name model was not loaded for this run. The table is the regex layer only.

`npm run eval` prints the report. `npm test` checks that the block between the markers below is that report, so the README cannot drift from the script.

<!-- EVAL:START -->
Strict span match: a prediction counts only when its label, start, and end all equal a gold span. Each gold span and each prediction is used at most once.

| Type | Gold | Pred | TP | FP | FN | Precision | Recall | F1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| NAME | 99 | 88 | 88 | 0 | 11 | 100.0% | 88.9% | 94.1% |
| DATE | 77 | 75 | 75 | 0 | 2 | 100.0% | 97.4% | 98.7% |
| PHONE | 38 | 38 | 38 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| EMAIL | 8 | 8 | 8 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| ADDRESS | 30 | 29 | 29 | 0 | 1 | 100.0% | 96.7% | 98.3% |
| MRN | 33 | 33 | 33 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| ID | 17 | 16 | 16 | 0 | 1 | 100.0% | 94.1% | 97.0% |
| SSN | 2 | 2 | 2 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| ZIP | 4 | 4 | 4 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| MICRO | 308 | 293 | 293 | 0 | 15 | 100.0% | 95.1% | 97.5% |
| MACRO | — | — | — | — | — | 100.0% | 97.5% | 98.7% |

Overlap span match: same label and overlapping characters, still one-to-one. A street the tool found inside a longer gold address counts here and misses above.

| Type | Gold | Pred | TP | FP | FN | Precision | Recall | F1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| NAME | 99 | 88 | 88 | 0 | 11 | 100.0% | 88.9% | 94.1% |
| DATE | 77 | 75 | 75 | 0 | 2 | 100.0% | 97.4% | 98.7% |
| PHONE | 38 | 38 | 38 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| EMAIL | 8 | 8 | 8 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| ADDRESS | 30 | 29 | 29 | 0 | 1 | 100.0% | 96.7% | 98.3% |
| MRN | 33 | 33 | 33 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| ID | 17 | 16 | 16 | 0 | 1 | 100.0% | 94.1% | 97.0% |
| SSN | 2 | 2 | 2 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| ZIP | 4 | 4 | 4 | 0 | 0 | 100.0% | 100.0% | 100.0% |
| MICRO | 308 | 293 | 293 | 0 | 15 | 100.0% | 95.1% | 97.5% |
| MACRO | — | — | — | — | — | 100.0% | 97.5% | 98.7% |

Character coverage ignores labels. A gold character counts as covered when any prediction hides it. Macro precision and recall average types that occur in the gold; a type with gold and no predictions contributes 0, which is why its row can show an em dash and still pull the macro down. Macro gold/pred columns are not counts.

Character recall: 96.6% (4442/4599 gold characters covered).
Character precision: 100.0% (4442/4442 predicted characters fall inside a gold span).
Notes: 32. Gold spans: 308. Predicted spans: 293.
<!-- EVAL:END -->

On this set the overlap table matches the strict table. The 15 misses are whole spans, not a street the tool found inside a longer address. Do not read the second table as a second experiment.

The 15 strict misses:

- 11 names with no label and no honorific. A name repeated in a sentence (`Adaeze Okonkwo is a 38-year-old trader`), a relative (`her sister Ngozi Okeke`, `Wife Titilayo Adeyemi`, `Mother Adaeze Adeyemi`), and a single given name (`Ngozi`, `Sunday`, `Yusuf`).
- 2 dates that are not calendar dates: `last Tuesday` and `yesterday` in NG-16.
- 1 address that is only a city: `They live in Akure` in NG-16.
- 1 identifier with no label: an 11-digit NIN repeated in a sentence in NG-26.

Decoys in the same notes that stayed untagged: `Lagos University Teaching Hospital`, `Federal Medical Centre`, `Chief complaint`, `Patient: stable`, blood pressure, haemoglobin, platelets, `6/60`, ward names, and drug names. Ages, durations (`3 days`), and clock times are not gold and were not tagged.

Strict match demands the same label and the same character offsets. Overlap match demands the same label and any shared characters, still one prediction per gold span. Character coverage ignores the label and asks only whether a gold character was hidden. Macro precision, recall, and F1 average the types that occur in the gold. A type with gold and no predictions counts as 0. The macro Gold and Pred cells are not counts.

## Limitations

- A name in ordinary prose is missed unless the optional model is on, and that model was not scored here.
- Relative dates, ages over 89, URLs, IP addresses, device identifiers, account numbers written as prose, and photographs are outside the rules. HIPAA Safe Harbor lists several of those.
- The hospital in the letterhead is left in place. A rare facility plus a date can still identify someone. Removing every facility name would also delete clinical context.
- The date shift is a public constant. Intervals between dates survive it.
- The hash is six hex digits of a non-cryptographic hash with no key. It collides, and it can be reversed by hashing candidates.
- Stand-in names come from a short public list. Two different patients can receive the same stand-in.
- Ambiguous numeric dates are day-first. A US note that says `03/04/2026` is treated as 3 April 2026.
- The regex layer prefers missing a span over tagging a lab value. That is why unlabeled numbers survive, and why recall on names is the weak row.

## What would have to change before anyone called this a safeguard

1. A held-out set of real notes, dual-annotated, from the hospitals whose text the tool would see. This synthetic set cannot be that.
2. A tagger trained on West African names, facilities, and identifier formats, with these rules kept as a high-precision layer and a person reviewing anything the tagger is unsure about.
3. A local policy for the output: a keyed pseudonym rather than a public hash, a date shift that is not a constant in the source, an audit of every span, and a written statement of the residual risk. The rules do not cover the Safe Harbor list.

## License

Apache License 2.0. See [LICENSE](LICENSE).
