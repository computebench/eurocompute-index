# EuroCompute Index — European GPU Cloud & AI Infrastructure Open Dataset

[![mcptry](https://mcptry.com/badge/com.eurocomputeindex/eurocompute-index)](https://mcptry.com/servers/com.eurocomputeindex/eurocompute-index)

Open, structured dataset of **31 European GPU cloud and AI infrastructure providers** ranked across **9 weighted criteria** (active GPU capacity, NVIDIA generations, EU sovereignty, European footprint, hourly EUR pricing, SLA, compliance certifications, energy/PUE, and expansion pipeline).

- **Live interactive benchmark & custom weight sliders**: [https://eurocomputeindex.com/](https://eurocomputeindex.com/)
- **Live GPU Pricing Matrix, Availability Radar & Cluster TCO Calculator**: [https://eurocomputeindex.com/pricing/](https://eurocomputeindex.com/pricing/)
- **Live EU Grid Carbon & CSRD Power Monitor (14 Zones)**: [https://eurocomputeindex.com/grid-carbon/](https://eurocomputeindex.com/grid-carbon/)
- **Sovereign European LLM Inference Index & VRAM Sizer**: [https://eurocomputeindex.com/inference/](https://eurocomputeindex.com/inference/)
- **EuroHPC Free GPU Grants Radar**: [https://eurocomputeindex.com/grants/](https://eurocomputeindex.com/grants/)
- **Public JSON API v1.1 (13 endpoints + OpenAPI 3.1, zero auth, CORS `*`)**: [https://eurocomputeindex.com/api/](https://eurocomputeindex.com/api/)
  - `GET https://eurocomputeindex.com/api/v1/openapi.json`
  - `GET https://eurocomputeindex.com/api/v1/providers.json`
  - `GET https://eurocomputeindex.com/api/v1/pricing.json`
  - `GET https://eurocomputeindex.com/api/v1/availability.json`
  - `GET https://eurocomputeindex.com/api/v1/grid-energy.json`
  - `GET https://eurocomputeindex.com/api/v1/inference.json`
  - `GET https://eurocomputeindex.com/api/v1/compliance.json`
  - `GET https://eurocomputeindex.com/api/v1/grants.json`
- **Public MCP Server v1.1.0 for AI Agents (11 read-only tools + 5 resources, zero auth)**: `https://mcp.eurocomputeindex.com/mcp`
  - Tools: `rank_eu_gpu_clouds`, `compare_eu_providers`, `get_eu_gpu_pricing`, `estimate_eu_cluster_tco`, `find_available_eu_gpus`, `get_eu_grid_carbon_and_power`, `size_llm_cluster_and_breakeven`, `filter_sovereign_compliant_clouds`, `find_eu_gpu_grants`, `get_eu_inference_benchmarks`, `get_eu_2030_ai_forecasts`
- **Sister U.S. Benchmark (38 U.S. GPU Clouds, ISO Power & HIPAA/FedRAMP)**: [https://uscomputeindex.com/](https://uscomputeindex.com/) (`https://mcp.uscomputeindex.com/mcp`)
- **Embeddable Provider SVG Badges**: [https://eurocomputeindex.com/api/#badges](https://eurocomputeindex.com/api/#badges)
- **465 Head-to-Head European Provider Duels**: [https://eurocomputeindex.com/compare/nebius-vs-scaleway/](https://eurocomputeindex.com/compare/nebius-vs-scaleway/)
- **Scoring Methodology & Weights**: [https://eurocomputeindex.com/methodology/](https://eurocomputeindex.com/methodology/)

---

## Pareto Frontier: Score vs. Public H100 Rate (EUR/hr)

![European GPU Clouds Pareto Frontier](charts/pareto-h100-europe.png)

---

## European GPU Price Index Medians (EUR/hr ex-VAT, Dec 2026)

![European GPU Price Index Spread](charts/gpu-price-index-europe.png)

| GPU Tier | EU On-Demand Median | EU 12-mo Reserved Median | Lowest Verified Reserved |
| --- | ---: | ---: | ---: |
| **NVIDIA L40S** | €1.39/hr (n=18) | €1.05/hr (n=20) | €0.83/hr |
| **NVIDIA RTX PRO 6000** | €1.65/hr (n=3) | €1.37/hr (n=3) | €0.87/hr |
| **NVIDIA H100** | €3.20/hr (n=17) | €2.60/hr (n=27) | €1.79/hr |
| **NVIDIA H200** | €4.85/hr (n=6) | €3.25/hr (n=15) | €2.85/hr |
| **NVIDIA B200** | €7.85/hr (n=3) | €5.50/hr (n=10) | €3.68/hr |

---

## Top 15 European AI Infrastructure Providers (Q4 2026)

| # | Provider | HQ | Score / 100 | H100 On-Demand | H100 Reserved (est.) | Sovereignty |
| ---: | --- | --- | ---: | ---: | ---: | ---: |
| 1 | [**UpCloud**](https://eurocomputeindex.com/providers/upcloud/) | Finland | **88.0** | €2.17/hr | €1.79/hr | 9.2/10 |
| 2 | [**OVHcloud**](https://eurocomputeindex.com/providers/ovhcloud/) | France | **87.8** | €2.80/hr | €2.15/hr | 9.6/10 |
| 3 | [**Scaleway**](https://eurocomputeindex.com/providers/scaleway/) | France | **87.8** | €2.95/hr | €2.25/hr | 9.5/10 |
| 4 | [**Nebius**](https://eurocomputeindex.com/providers/nebius/) | Netherlands | **86.6** | €4.15/hr | €2.65/hr | 7.4/10 |
| 5 | [**Open Telekom Cloud (Deutsche Telekom)**](https://eurocomputeindex.com/providers/open-telekom-cloud/) | Germany | **86.0** | Quote | €3.45/hr | 9.5/10 |
| 6 | [**Mistral Compute**](https://eurocomputeindex.com/providers/mistral-compute/) | France | **85.2** | Quote | Quote | 9.1/10 |
| 7 | [**Fluidstack**](https://eurocomputeindex.com/providers/fluidstack/) | United Kingdom | **84.5** | Quote | €2.40/hr | 7.8/10 |
| 8 | [**Nscale**](https://eurocomputeindex.com/providers/nscale/) | United Kingdom | **82.9** | Quote | €2.55/hr | 7.5/10 |
| 9 | [**Aruba Cloud**](https://eurocomputeindex.com/providers/aruba-cloud/) | Italy | **82.8** | Quote | €2.95/hr | 9.6/10 |
| 10 | [**Verda (ex-DataCrunch)**](https://eurocomputeindex.com/providers/verda/) | Finland | **82.8** | €4.40/hr | €2.90/hr | 9/10 |
| 11 | [**Swisscom (Swiss AI Platform)**](https://eurocomputeindex.com/providers/swisscom/) | Switzerland | **82.5** | Quote | €3.90/hr | 9.9/10 |
| 12 | [**Gcore**](https://eurocomputeindex.com/providers/gcore/) | Luxembourg | **82.4** | €3.40/hr | €2.55/hr | 7.9/10 |
| 13 | [**Taiga Cloud (Northern Data)**](https://eurocomputeindex.com/providers/taiga-cloud/) | Germany | **81.9** | Quote | €2.60/hr | 8/10 |
| 14 | [**Hyperstack (NexGen Cloud)**](https://eurocomputeindex.com/providers/hyperstack/) | United Kingdom | **81.8** | €2.65/hr | €2.05/hr | 7.5/10 |
| 15 | [**Evroc**](https://eurocomputeindex.com/providers/evroc/) | Sweden | **81.7** | Quote | Quote | 9.4/10 |

Full 31-provider dataset (including all **9 weighted criterion sub-scores**, `billingModel`, `setupFeeEur`, and `RTX PRO 6000` 96GB rates) available in:
- [`providers-europe-2026-12.csv`](providers-europe-2026-12.csv)
- [`providers-europe-2026-12.json`](providers-europe-2026-12.json)

---

## Contributing & Corrections

Represent a European GPU cloud or spotted a pricing / certification update? Submit a verified update free of charge at [https://eurocomputeindex.com/get-listed/](https://eurocomputeindex.com/get-listed/) or open a GitHub Issue with the official documentation URL.

## License & Attribution

Published under **CC BY 4.0** ([LICENSE](LICENSE)). You are free to reuse this dataset in articles, benchmarks, and presentations with attribution and a link to [EuroCompute Index](https://eurocomputeindex.com).
