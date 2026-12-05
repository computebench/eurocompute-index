# EuroCompute Index — European GPU Cloud & AI Infrastructure Open Dataset

Open, structured dataset of **30 European GPU cloud and AI infrastructure providers** ranked across **9 weighted criteria** (active GPU capacity, NVIDIA generations, EU sovereignty, European footprint, hourly EUR pricing, SLA, compliance certifications, energy/PUE, and expansion pipeline).

- **Live interactive benchmark & custom weight sliders**: [https://eurocomputeindex.com/](https://eurocomputeindex.com/)
- **Live GPU Pricing Matrix & Cluster TCO Calculator**: [https://eurocomputeindex.com/pricing/](https://eurocomputeindex.com/pricing/)
- **Public JSON API (zero auth, CORS `*`)**: [https://eurocomputeindex.com/api/](https://eurocomputeindex.com/api/)
  - `GET https://eurocomputeindex.com/api/v1/providers.json`
  - `GET https://eurocomputeindex.com/api/v1/pricing.json`
  - `GET https://eurocomputeindex.com/api/v1/index.json`
- **Public MCP Server for AI Agents (Streamable HTTP, read-only, zero auth)**: `https://mcp.eurocomputeindex.com/mcp`
  - Tools: `rank_eu_gpu_clouds`, `compare_eu_providers`, `get_eu_gpu_pricing`, `estimate_eu_cluster_tco`
- **Embeddable Provider SVG Badges**: [https://eurocomputeindex.com/api/#badges](https://eurocomputeindex.com/api/#badges)
- **435 Head-to-Head European Provider Duels**: [https://eurocomputeindex.com/compare/nebius-vs-scaleway/](https://eurocomputeindex.com/compare/nebius-vs-scaleway/)
- **Scoring Methodology & Weights**: [https://eurocomputeindex.com/methodology/](https://eurocomputeindex.com/methodology/)

---

## Pareto Frontier: Score vs. Public H100 Rate (EUR/hr)

![European GPU Clouds Pareto Frontier](charts/pareto-h100-europe.png)

---

## European GPU Price Index Medians (EUR/hr ex-VAT, Dec 2026)

![European GPU Price Index Spread](charts/gpu-price-index-europe.png)

| GPU Tier | EU On-Demand Median | EU 12-mo Reserved Median | Lowest Verified Reserved |
| --- | ---: | ---: | ---: |
| **NVIDIA L40S** | €1.40/hr (n=17) | €1.05/hr (n=19) | €0.92/hr |
| **NVIDIA RTX PRO 6000** | €1.79/hr (n=2) | €1.53/hr (n=2) | €1.37/hr |
| **NVIDIA H100** | €3.25/hr (n=16) | €2.63/hr (n=26) | €2.05/hr |
| **NVIDIA H200** | €4.85/hr (n=6) | €3.25/hr (n=15) | €2.85/hr |
| **NVIDIA B200** | €7.95/hr (n=2) | €5.50/hr (n=9) | €5.10/hr |

---

## Top 15 European AI Infrastructure Providers (Q4 2026)

| # | Provider | HQ | Score / 100 | H100 On-Demand | H100 Reserved (est.) | Sovereignty |
| ---: | --- | --- | ---: | ---: | ---: | ---: |
| 1 | [**OVHcloud**](https://eurocomputeindex.com/providers/ovhcloud/) | France | **87.8** | €2.80/hr | €2.15/hr | 9.6/10 |
| 2 | [**Scaleway**](https://eurocomputeindex.com/providers/scaleway/) | France | **87.8** | €2.95/hr | €2.25/hr | 9.5/10 |
| 3 | [**Nebius**](https://eurocomputeindex.com/providers/nebius/) | Netherlands | **86.6** | €4.15/hr | €2.65/hr | 7.4/10 |
| 4 | [**Open Telekom Cloud (Deutsche Telekom)**](https://eurocomputeindex.com/providers/open-telekom-cloud/) | Germany | **86.0** | Quote | €3.45/hr | 9.5/10 |
| 5 | [**Mistral Compute**](https://eurocomputeindex.com/providers/mistral-compute/) | France | **85.2** | Quote | Quote | 9.1/10 |
| 6 | [**Fluidstack**](https://eurocomputeindex.com/providers/fluidstack/) | United Kingdom | **84.5** | Quote | €2.40/hr | 7.8/10 |
| 7 | [**Nscale**](https://eurocomputeindex.com/providers/nscale/) | United Kingdom | **82.9** | Quote | €2.55/hr | 7.5/10 |
| 8 | [**Aruba Cloud**](https://eurocomputeindex.com/providers/aruba-cloud/) | Italy | **82.8** | Quote | €2.95/hr | 9.6/10 |
| 9 | [**Verda (ex-DataCrunch)**](https://eurocomputeindex.com/providers/verda/) | Finland | **82.8** | €4.40/hr | €2.90/hr | 9/10 |
| 10 | [**Swisscom (Swiss AI Platform)**](https://eurocomputeindex.com/providers/swisscom/) | Switzerland | **82.5** | Quote | €3.90/hr | 9.9/10 |
| 11 | [**Gcore**](https://eurocomputeindex.com/providers/gcore/) | Luxembourg | **82.4** | €3.40/hr | €2.55/hr | 7.9/10 |
| 12 | [**Taiga Cloud (Northern Data)**](https://eurocomputeindex.com/providers/taiga-cloud/) | Germany | **81.9** | Quote | €2.60/hr | 8/10 |
| 13 | [**Hyperstack (NexGen Cloud)**](https://eurocomputeindex.com/providers/hyperstack/) | United Kingdom | **81.8** | €2.65/hr | €2.05/hr | 7.5/10 |
| 14 | [**Evroc**](https://eurocomputeindex.com/providers/evroc/) | Sweden | **81.7** | Quote | Quote | 9.4/10 |
| 15 | [**STACKIT (Schwarz Group)**](https://eurocomputeindex.com/providers/stackit/) | Germany | **81.5** | Quote | €3.35/hr | 9.7/10 |

Full 30-provider dataset (including all **9 weighted criterion sub-scores**, `billingModel`, `setupFeeEur`, and `RTX PRO 6000` 96GB rates) available in:
- [`providers-europe-2026-12.csv`](providers-europe-2026-12.csv)
- [`providers-europe-2026-12.json`](providers-europe-2026-12.json)

---

## Contributing & Corrections

Represent a European GPU cloud or spotted a pricing / certification update? Submit a verified update free of charge at [https://eurocomputeindex.com/get-listed/](https://eurocomputeindex.com/get-listed/) or open a GitHub Issue with the official documentation URL.

## License & Attribution

Published under **CC BY 4.0** ([LICENSE](LICENSE)). You are free to reuse this dataset in articles, benchmarks, and presentations with attribution and a link to [EuroCompute Index](https://eurocomputeindex.com).
