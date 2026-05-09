# Keyword Universe — Blue Dog Contracting

**Date:** 2026-04-24
**Database:** Google US
**Source:** SEMrush `phrase_these` + `phrase_kdi` + `phrase_organic` (see `./semrush/`)

---

## Picks ranked by business value

Scoring formula applied per keyword:
`score = volume × (100 − KD) × intent_fit × business_value`

- **Intent fit** (0-1): does this searcher match Blue Dog's ICP — design-literate, higher-end?
- **Business value** (0-1): is Blue Dog set up to service the resulting inquiry profitably?
- Anything with volume = 0 omitted. Anything with KD > 50 requires extra scrutiny.

| Rank | Keyword | Vol | KD | CPC | Intent Fit | Biz Value | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | **bathroom remodel austin** | 880 | 17 | $24.86 | High (transactional) | High | **Primary** — best vol/KD ratio of any money term |
| 2 | **bathroom remodeling austin** | 480 | 21 | $25.13 | High | High | **Primary** variant of #1 — same service page |
| 3 | **kitchen remodel austin** | 590 | 51 | $18.54 | High | High | **Primary** despite tough KD — revenue justifies the climb |
| 4 | **kitchen remodeling austin** | 320 | 28 | $17.35 | High | High | **Secondary** — easier variant of #3, supports kitchen page |
| 5 | **kitchen renovation austin** | 390 | 50 | $18.54 | Medium-high | High | Secondary — "renovation" tilts slightly informational but still a money term |
| 6 | **home renovation austin** | 170 | 13 | $11.53 | Medium | Medium | Anchor for whole-home page — cheap win at KD 13 |
| 7 | **general contractor austin** | 320 | 28 | $12.67 | Mixed | Medium | Homepage secondary. Mixed intent — some want painters/handymen |
| 8 | **austin remodeling contractor** | 110 | 36 | $14.98 | High | High | Homepage secondary, high intent fit |
| 9 | **kitchen designer austin** | 140 | 19 | $9.40 | High (Brooks's niche) | High | **Leverages Brooks's design background** — low KD for design-forward hook |
| 10 | **outdoor kitchen austin** | 90 | 7 | $8.14 | Medium | Medium | Near-free ranking opportunity. Low volume but high relevance for outdoor living page |
| 11 | **outdoor living austin** | 50 | 21 | $10.26 | Medium | Medium | Supporting keyword for outdoor living service page |
| 12 | **deck builder austin** | 140 | 50 | $19.35 | Medium | Low | Tough KD; Brooks said decks are offered-but-not-core; don't chase |
| 13 | **commercial general contractor austin** | 110 | 32 | $6.34 | Medium | Medium | Commercial service page anchor |
| 14 | **home addition austin** | 30 | **0** | $13.05 | High | High | KD 0 = free ranking. Low volume but very high intent fit |
| 15 | **home remodel san antonio tx** | 50 | 48 | $9.34 | Medium | Low (geographic stretch) | Optional San Antonio page if Brooks wants that market |
| 16 | **kitchen remodel dripping springs** | 10 | N/A | — | High | Medium | Use as a dedicated neighborhood page (Together Design ranks #1 for similar) |
| 17 | **home remodel austin tx** | 30 | 33 | $9.13 | Medium | Medium | Weaker variant — use as internal linking anchor, not primary target |

## Keywords where SEMrush returned no data (flagged, not fake-confident)

These showed zero or near-zero volume in the US database:
- `custom kitchen austin` — 0. Unexpected; suspect searcher intent is served by "kitchen remodel" variants.
- `whole home remodel austin` — 10 vol, no KD. Too thin on its own; use as semantic variant inside whole-home page body copy.
- `whole house remodel austin`, `full home remodel austin` — no data returned.
- `luxury remodeler austin`, `high end contractor austin` — no data returned. Semantic upgrades to use in body copy but not as URL targets.
- `design forward remodeler austin`, `design-driven contractor austin`, `modern remodel austin` — no data. Brooks's "design-forward" positioning doesn't have search volume; we earn this through content + brand, not SEO.
- `restaurant remodel austin`, `office remodel austin` — no data returned. Commercial page needs to target `commercial general contractor austin` + `commercial remodeling austin` (KD 71 — hard) instead.
- `master bathroom remodel austin` — 10 vol, KD N/A. Use as a section heading on bathroom page, not separate URL.
- `room addition austin` — 0 vol. Use "home addition" terminology on-page.

## The design-forward positioning caveat

Brooks's unique angle (fine-art / graphic-design / printmaking background) **does not appear in keyword data** because:

1. Searchers don't know to ask for it yet.
2. "Design-build" is the closest existing search behavior — and Together Design Build has already claimed that turf locally.

**Implication:** Our SEO play must capture the standard remodeling intent (kitchen/bathroom/addition/etc.) and use the design-forward angle as differentiation in the on-page content — not as a keyword target. Brand awareness + referrals will carry the design-forward positioning; SEO captures the "who's a good Austin remodeler" search.
