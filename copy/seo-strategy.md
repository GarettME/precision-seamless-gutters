# SEO Strategy — Blue Dog Contracting

**Date:** 2026-04-24
**Built from:** `research/keyword-universe.md`, `research/competitor-analysis.md`, `research/outreach-and-seasonality.md`

---

## 1. Keyword-to-URL map (canonical)

Scoring shown: `volume × (100 − KD) × intent_fit × business_value` (intent_fit and business_value are 0-1).

| URL | Primary keyword | Vol | KD | Intent fit | Biz value | Score | Secondary keywords | Rationale |
|---|---|---|---|---|---|---|---|---|
| `/` | `austin remodeling contractor` | 110 | 36 | 0.9 | 0.9 | 6,310 | `general contractor austin` (320, KD 28), `luxury remodeler austin` | Homepage balances brand + generic intent. "Austin remodeling contractor" has cleaner intent than "general contractor austin" (which attracts handymen/roofers). |
| `/about/` | — | — | — | — | — | — | Brand terms only | Trust-signal page. No keyword target. Passes topical authority via internal links. |
| `/contact/` | — | — | — | — | — | — | — | Conversion page. No SEO target. |
| `/services/bathroom-remodeling/` | **`bathroom remodel austin`** | **880** | **17** | 1.0 | 1.0 | **73,040** | `bathroom remodeling austin` (480, KD 21), `bathroom renovation austin tx` (30), `master bathroom remodel austin` | **Highest-scoring page in the build.** Volume + low KD + tight intent fit. |
| `/services/kitchen-remodeling/` | `kitchen remodel austin` | 590 | 51 | 1.0 | 1.0 | 28,910 | `kitchen remodeling austin` (320, KD 28), `kitchen renovation austin` (390), `kitchen designer austin` (140, KD 19) | Hardest ranking climb on the site. Justified by average project value. |
| `/services/whole-home-remodels/` | `home renovation austin` | 170 | 13 | 0.8 | 1.0 | 11,832 | `home remodel austin tx` (30), `full home remodel austin` (semantic), `whole home remodel austin` | Low KD + huge biz value (largest tickets) = high-leverage page. |
| `/services/home-additions/` | `home addition austin` | 30 | **0** | 1.0 | 1.0 | 3,000 | `custom home addition austin`, `room addition austin` (semantics) | KD 0 = free ranking. Low volume but very high intent. |
| `/services/commercial-remodeling/` | `commercial general contractor austin` | 110 | 32 | 0.7 | 0.6 | 3,140 | `commercial remodeling austin`, `office remodel austin` (semantic) | Brooks said he'd take commercial work; this page is infrastructure to rank for it. |
| `/services/outdoor-living/` | `outdoor kitchen austin` | 90 | **7** | 0.7 | 0.6 | 3,520 | `outdoor living austin` (50, KD 21), `deck builder austin` (140, KD 50 — too hard), `custom patio austin` (semantic) | KD 7 for outdoor kitchen is the best KD-to-volume ratio on the site after bathroom. |
| `/gallery/` | image search / referral | — | — | — | — | — | Brand + project names | No direct keyword target. Photo-led SEO via ImageObject schema. |

**Page priority (build order for traffic):**
1. `/services/bathroom-remodeling/` (score 73,040)
2. `/services/kitchen-remodeling/` (28,910)
3. `/services/whole-home-remodels/` (11,832)
4. `/` (6,310)
5. `/services/outdoor-living/` (3,520)
6. `/services/commercial-remodeling/` (3,140)
7. `/services/home-additions/` (3,000)
8. About, Contact, Gallery (supporting)

---

## 2. Internal linking plan

### Topic cluster structure

```
                         Homepage (/)
                         |
      ┌──────────────────┼──────────────────┐
      ▼                  ▼                  ▼
  Services hub       About              Contact
      │
      ├─── Bathroom Remodeling   ◄──── Kitchen Remodeling
      ├─── Kitchen Remodeling    ◄──── Bathroom Remodeling
      ├─── Whole-Home Remodels   ◄──── Home Additions
      ├─── Home Additions        ◄──── Whole-Home Remodels
      ├─── Outdoor Living        ◄──── Commercial Remodeling
      └─── Commercial Remodeling ◄──── Outdoor Living
                |
                └─── Gallery (linked from every service)
```

### Internal linking rules

1. **Every page links to the homepage** via the logo and breadcrumb.
2. **Every service page links to Contact** in the primary CTA and in-body mid-scroll.
3. **Service pages cross-link to adjacent services** — not all services, just related ones:
   - Bathroom ↔ Kitchen (both are remodels)
   - Whole-home ↔ Home Additions (both are scope expansions)
   - Outdoor Living ↔ Commercial (both are "non-interior" work)
4. **Service pages link to Gallery** at least once, anchor text = the specific service name ("see our kitchen remodels")
5. **About page links to every service page** once, framed as "what we do" so the About page supports topical authority.
6. **Gallery links to each service page** from its filter tabs (Bathrooms, Kitchens, Custom Work → service URLs).

### Anchor text strategy

- Use **descriptive, natural anchors.** "See our bathroom remodels in Austin" > "click here."
- **Variation over repetition.** If 3 pages link to `/services/kitchen-remodeling/`, use 3 different anchor phrasings (e.g. "our kitchen remodeling service," "a custom kitchen build," "kitchen work we've completed in Austin").
- **No exact-match-anchor keyword stuffing.** Google penalizes over-optimization.

---

## 3. Schema blueprint

### Every page: LocalBusiness (in the global footer JSON-LD)

```json
{
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "name": "Blue Dog Contracting",
  "image": "https://bluedogcontracting.com/assets/logo.png",
  "@id": "https://bluedogcontracting.com/",
  "url": "https://bluedogcontracting.com/",
  "telephone": "+1-512-548-4279",
  "priceRange": "$5,000 - $250,000+",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "6300 Cannonleague Dr",
    "addressLocality": "Austin",
    "addressRegion": "TX",
    "postalCode": "78745",
    "addressCountry": "US"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 30.2078, "longitude": -97.8013 },
  "areaServed": ["Austin TX", "Dripping Springs TX", "Wimberley TX", "Cedar Park TX"],
  "sameAs": ["<GBP URL>", "<Facebook URL>", "<Instagram URL>"]
}
```

### Each service page: Service schema

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Kitchen Remodeling",
  "provider": { "@type": "GeneralContractor", "name": "Blue Dog Contracting" },
  "areaServed": { "@type": "City", "name": "Austin" },
  "description": "<meta description from the page>"
}
```

### Service pages + Contact page: FAQPage (when FAQ section present)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "How much does a kitchen remodel cost in Austin?", "acceptedAnswer": { "@type": "Answer", "text": "..." } }
  ]
}
```

### Gallery page: ImageObject + ImageGallery

Each before/after set marked up with `ImageObject` including `contentUrl`, `caption`, `description`, and `license` attribution where the photographer has specified one (per the Bunica Designs arrangement).

---

## 4. Google Business Profile (GBP) optimization

- **Primary category:** General Contractor. **Secondary:** Bathroom Remodeler, Kitchen Remodeler, Home Builder.
- **Service menu:** Add each of the 6 services with 2-3 sentence description matching the on-site copy.
- **Q&A:** Seed with 3-5 questions Brooks has gotten most often (cost, timeline, licensed/insured, free estimate process). Answer them publicly on the profile.
- **Posts:** Weekly `What's New` posts tied to active projects. Align with the publishing calendar in `research/outreach-and-seasonality.md`.
- **Photos:** 40+ photos within 90 days; before/during/after pairs. Photos should include geotag metadata.
- **Reviews:** Add a review-request link to every post-project client email. Target 20+ reviews by end of 2026 Q3.
- **UTM tagging:** Append UTM params to all GBP URLs for traffic attribution.

---

## 5. Topic cluster plan (next 6 months)

### Cluster 1: Cost transparency (informational content funneling to bathroom + kitchen pages)

- "Kitchen remodel cost in Austin: what $5K, $25K, and $75K actually get you" (long-form, targets `how much does a kitchen remodel cost` — national volume 4,400/mo)
- "Bathroom remodel cost in Austin: a 2026 breakdown"
- "Why your contractor should never quote you on the first call"

### Cluster 2: Neighborhood pages (Together Design Build playbook)

- "Kitchen Remodeling in Dripping Springs" (targets volume 10 but low competition, models Together's proven pattern)
- "Whole-Home Remodels in Wimberley, TX"
- "Kitchen & Bath Remodels in South Austin" (covers Brooks's highest-concentration area)

### Cluster 3: Process + design philosophy (reinforces Brooks's differentiator)

- "Designed by an artist: how I approach a kitchen like a composition"
- "Materials we always use — and the three we refuse to"
- "What 'done right' actually means on a remodel"

### Cluster 4: Project case studies (gallery support)

- Before/during/after write-ups for every completed project. Each publishes as its own URL under `/projects/<slug>/` and links back to the relevant service page.

---

## 6. Measurement / KPIs

### North-star metrics

| Metric | 90-day target | 12-month target |
|---|---|---|
| Qualified contact form submissions | 8/mo | 20/mo |
| Organic traffic | 400/mo | 2,500/mo |
| Rankings for primary keywords (top 10) | 2 of 7 | 5 of 7 |
| GBP actions (calls + directions + website clicks) | 40/mo | 120/mo |
| Backlinks from new referring domains | 10 | 40 |

### Operational KPIs (monthly)

- Pages published / refreshed
- Gallery projects added
- GBP posts published
- Review requests sent → reviews received ratio
- Organic click-through rate on ranked pages (via Google Search Console)

### Attribution setup (required before launch)

- Google Analytics 4 on all pages
- Google Search Console verified
- GBP → website UTM parameters
- Form-submission event tracking (`contact_form_submitted`)
- Phone-click event tracking on all `tel:` links
- Map-click event on the Contact page's Google Maps embed

---

## 7. Things this strategy does not commit to (explicit de-scope)

- **San Antonio landing page** — skipped per stakeholder confirmation (2026-04-24).
- **"Austin's Best Remodelers" listicle** — deferred. Revisit after core 10 pages are live.
- **Deck builder Austin** targeting — KD 50, Brooks deprioritizes decks.
- **Paid search** — not part of this brief. Opportunity exists (no competitor running ads) but requires separate scope.
- **Dripping Springs / Wimberley / Cedar Park neighborhood pages** — recommended for month 4-6 per the publishing calendar; not included in the initial 10-page scope.
