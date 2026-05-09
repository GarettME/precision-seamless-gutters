# SEMrush raw research index

All SEMrush data pulled 2026-04-24 (US database). Raw JSON files preserve the original responses.

| File | Report | Scope |
|---|---|---|
| `01-phrase-these.json` | `phrase_these` | Bulk volume/CPC/competition for 38 seeds |
| `02-phrase-kdi.json` | `phrase_kdi` | Keyword difficulty for 16 top seeds |
| `03-phrase-organic-serps.json` | `phrase_organic` | Top-20 SERPs for 3 money terms — competitor identification |
| `04-phrase-questions.json` | `phrase_questions` | Kitchen cost Q&A seed for FAQ |
| `05-competitor-overviews.json` | `domain_rank` | Traffic/keyword counts for the 5 identified competitors |
| `06-domain-organic-together.json` | `domain_organic` | Top-30 ranking keywords for Together Design Build (market leader) |
| `07-backlinks-together.json` | `backlinks_refdomains` | Referring domains for Together — outreach intelligence |
| `08-trends.json` | `phrase_these` w/ `display_date` | 12-month seasonality for 4 core services |

Human-readable summaries live one level up in `../`:

- `../client-brief.md`
- `../keyword-universe.md`
- `../competitor-analysis.md`
- `../outreach-and-seasonality.md`
