# Verification record — release 0.1.0 (2026-12-24)

## Automated

- `npm test`: 129 pass, 0 fail (run 2026-12-24 on the generated repository).
- `check-new-demo.mjs` of the demo hub: every check passes (files, shell, discovery, languages, versions, identity, trend, trend-files, hygiene, budget).
- Data: the count of the page's default cohort (6,975) equals the rows of the export that pass the count rule and name a province; the export's SHA-256 is `f65afa0d7d70ba1e48ad28552be53cdfe2c52f79b57f75b9b20fe83d5cdcd7be`.

## Rendered locally

Rendered on 2026-12-24 from the files of this release in headless Chromium (Playwright). The basemap's tile host cannot be reached from the build machine, so the base map was blank and only the page's own layers drew.

| View | Ready after |
|---|---|
| Thai, light theme, 1440 × 900 | 1.5 s |
| English, dark theme, 1440 × 900 | 1.6 s |
| Thai, light theme, 393 × 740 | 0.8 s |
| English, dark theme, 393 × 740 | 2.1 s |
| Thai, Bangkok opened by its address (`?at=BKK`), 1440 × 900 | 1.2 s |

- In all five views the page became ready (slowest 2.1 s) with no console error, no failed request for one of its own files, no sideways scroll, no clipped text, no text smaller than 12 px and no notice of a missing file; the map canvas and the area context chart were on the page.
- English pages: `window.__citymeterI18n.missing` was empty. Neighbourhood names stay Thai on the English page (the central neighbourhood registry has no English names); the language link reads “ไทย”.
- The first finding of the Thai overview read: “ข้อค้นพบแรก 35% ของแบรนด์อยู่ใน 3 ย่านนี้ ศรีราชา–เกาะลอย · สวนหลวง ร.9 · ย่านบางกะปิ (แกนการค้าลาดพร้าว) 14 จาก 40 แบรนด์ · 62 จาก 6,975 สาขา แบรนด์เฉพาะย่านมากที่สุด: อารีย์ 1/9 ดูทุกย่าน เปรียบเทียบย่าน”.
- Not covered by this local render: the base map, 3D buildings and map labels (they need the tile host), touch gestures, and browsers other than Chromium.

## Live

Not recorded here yet: the byte check against the live page and the walk of the live page are written into this file after the release is published.

## Not checked

- Whether each outlet is open today (no field visit).
- Browsers other than Chromium.
- The English names of brands and shops (they stay as their sources write them).
