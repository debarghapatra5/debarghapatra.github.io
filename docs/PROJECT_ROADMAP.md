# GIS & Remote Sensing — public project roadmap

These are proposed independent projects using public datasets and non-confidential study boundaries. No findings or performance metrics are claimed until each project is executed and validated.

| Priority | Suggested repository | Study area / problem | Inputs | Deliverables and quality gate |
|---|---|---|---|---|
| 1 | geo-compass | GIS distance and direction workflow | WGS84 user-supplied points | Browser tool, CSV export, tests; document spherical approximation |
| 2 | urban-heat-intelligence | Kolkata urban heat and vegetation | Landsat Collection 2 Level 2, public city boundary | Seasonal LST maps, NDVI, charts, QA masks; distinguish surface from air temperature |
| 3 | flood-exposure-mapping | Assam seasonal flood inundation | Sentinel-1 GRD, public population data | Pre/post maps, exposed population estimate; validate flood masks and caveat population resolution |
| 4 | coastal-change-monitor | Sundarbans shoreline and mangroves | Landsat, Sentinel-2, public coastal boundaries | Annual shoreline and mangrove extent, uncertainty and tide-screening |
| 5 | arr-screening-toolkit | Public demonstration AOI, West Bengal | Landsat, Sentinel-2, historical land cover | Screening maps, time series and parcel summaries; not a carbon registry eligibility determination |
| 6 | rice-water-dynamics | Public rice landscape in West Bengal | Sentinel-1/2, crop masks | Seasonal water/vegetation indicators and limitations; no claim to verify AWD without field evidence |
| 7 | renewable-site-screening | Public regional AOI, India | DEM, land cover, OpenStreetMap | Slope and constraint overlay; illustrative suitability, not engineering or permitting approval |
| 8 | geoai-tree-crown | Public licensed high-resolution imagery | Open aerial imagery, labeled crowns | Detection model with holdout precision/recall, clearly stated domain limitations |

## Standard for each repository

1. Problem, user audience and study area.
2. Data sources, dates, resolution, terms of use and citation.
3. Methods and exact reproducible environment; configuration for a new AOI.
4. Quality control, validation, limitations and uncertainty.
5. Screenshots, charts or maps derived from actual processing.
6. Code license, instructions, sample input/output and contribution guidelines.

## Suggested 12-week cadence (5–7 hours/week)

Weeks 1–2: portfolio/profile and GeoCompass; weeks 3–4: urban heat; weeks 5–6: flood mapping; weeks 7–9: coastal change; weeks 10–12: ARR screening. Move later priorities forward only once earlier repositories have reproducible results.

Never upload employer-owned code, customer KML, credentials, API keys, paid imagery or confidential project material without permission. Use public data and your own independent implementation.
