/**
 * USCompute Index — Public Read-Only MCP Server (Streamable HTTP)
 * Endpoint: https://mcp.uscomputeindex.com/mcp
 * Version: 1.1.1
 *
 * Exposes 9 read-only U.S. AI infrastructure, ISO power, Power-to-AI lease economics,
 * HIPAA/FedRAMP compliance, and USD GPU pricing tools + 5 MCP JSON resources.
 */

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
};

const PRIMARY_API = 'https://uscomputeindex.com/api/v1';

const RESOURCES = [
  {
    uri: 'uscompute://api/v1/openapi.json',
    name: 'USCompute OpenAPI 3.1 Specification',
    description: 'Complete OpenAPI 3.1.0 schema for all 10 USCompute Index public JSON endpoints.',
    mimeType: 'application/json',
    endpoint: 'openapi.json',
  },
  {
    uri: 'uscompute://api/v1/providers.json',
    name: '38 Ranked U.S. GPU Cloud & AI Factory Operators',
    description: 'Full 38-operator U.S. dataset with 9 weighted sub-scores, USD hourly pricing, ISO regions, and compliance flags.',
    mimeType: 'application/json',
    endpoint: 'providers.json',
  },
  {
    uri: 'uscompute://api/v1/power-leases.json',
    name: 'Power-to-AI Colocation Lease Ledger & Uncontracted Grid Reserves',
    description: 'Public SEC/EQS/IR AI data center leases normalized to $/IT MW/yr plus uncontracted grid MW reserves.',
    mimeType: 'application/json',
    endpoint: 'power-leases.json',
  },
  {
    uri: 'uscompute://api/v1/availability.json',
    name: 'Live U.S. Self-Serve GPU Stock Radar',
    description: 'Real-time U.S. GPU availability and USD/hr rates across RunPod Secure Cloud and Shadeform USA.',
    mimeType: 'application/json',
    endpoint: 'availability.json',
  },
  {
    uri: 'uscompute://api/v1/grid-power.json',
    name: 'U.S. ISO Grid Power, PPA Rates & Interconnection Queues',
    description: 'Industrial $/MWh PPA rates, 1.5–7 yr queue wait times, and Scope 2 carbon across ERCOT, PJM, NW Hydro, NYISO, MISO, SPP, CAISO & WECC.',
    mimeType: 'application/json',
    endpoint: 'grid-power.json',
  },
];

async function fetchJson(endpoint: string, workerOrigin?: string): Promise<any> {
  const candidates = [
    ...(workerOrigin ? [`${workerOrigin}/api/v1/${endpoint}`] : []),
    `${PRIMARY_API}/${endpoint}`,
  ];
  for (const u of candidates) {
    try {
      const res = await fetch(u, { headers: { 'User-Agent': 'USComputeIndex-MCP/1.1.1' } });
      if (res.ok) return await res.json();
    } catch {}
  }
  throw new Error(`Could not fetch upstream ${endpoint}`);
}

const TOOLS = [
  {
    name: 'rank_us_gpu_clouds',
    description:
      'Rank and filter 38 U.S. GPU clouds, neoclouds, and gigawatt AI factories across 9 weighted criteria (scale, silicon fabric, compliance, ISO grid MW, USD pricing, SLA, footprint, PUE, pipeline).',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        preset: {
          type: 'string',
          enum: ['overall', 'pretraining', 'regulated', 'startup'],
          description: 'Weighting profile preset: overall (balanced), pretraining (GB200/H200 clusters), regulated (HIPAA/FedRAMP), or startup (lowest USD/hr).',
        },
        gpu: {
          type: 'string',
          description: 'Filter operators offering a specific GPU model (e.g. B200, GB200, H200, H100, MI300X, RTX PRO 6000, L40S).',
        },
        hipaa_only: {
          type: 'boolean',
          description: 'When true, only return U.S. cloud operators that execute a HIPAA Business Associate Agreement (BAA).',
        },
        fedramp_only: {
          type: 'boolean',
          description: 'When true, only return operators authorized at FedRAMP High for federal workloads.',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of ranked U.S. operators to return (1 to 38, default 10).',
        },
      },
    },
  },
  {
    name: 'get_us_gpu_pricing_and_transatlantic_spread',
    description:
      'Get verified USD/hr U.S. GPU rate cards (on-demand and 12-month reserved), U.S. market medians, and live U.S. vs. Europe transatlantic price spreads.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        gpu: {
          type: 'string',
          enum: ['B200', 'H200', 'H100', 'MI300X', 'RTX PRO 6000', 'L40S'],
          description: 'Optional GPU tier filter (B200, H200, H100, MI300X, RTX PRO 6000, or L40S).',
        },
        tier: {
          type: 'string',
          enum: ['onDemand', 'reserved'],
          description: 'Billing commitment tier to sort by: onDemand (hourly self-serve) or reserved (12-month committed rate).',
        },
      },
    },
  },
  {
    name: 'find_available_us_gpus',
    description:
      'Check live self-serve U.S. GPU stock (in_stock, low_stock, out_of_stock) and USD/hr prices across RunPod Secure Cloud and Shadeform USA regions.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        gpu: {
          type: 'string',
          description: 'Optional GPU model substring to filter live SKUs (e.g. B200, H200, H100, L40S, MI300X).',
        },
        in_stock_only: {
          type: 'boolean',
          description: 'When true (default), exclude out_of_stock SKUs and show only immediately deployable U.S. instances.',
        },
      },
    },
  },
  {
    name: 'compare_us_iso_power_grids',
    description:
      'Compare 8 U.S. regional ISO/RTO power grids (ERCOT, PJM, Mid-Columbia Hydro, NYISO, MISO, SPP, CAISO, WECC) on industrial $/MWh PPA rates, queue wait times, and carbon intensity.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        iso: {
          type: 'string',
          description: 'Optional ISO/RTO identifier or state/region query (e.g. ERCOT, PJM, NYISO, CAISO, MISO, SPP, Hydro).',
        },
      },
    },
  },
  {
    name: 'audit_us_hipaa_fedramp_compliance',
    description:
      'Audit HIPAA BAA, FedRAMP Moderate/High, DoD IL5, ISO 27001, and SOC 2 Type II compliance across all 38 U.S. GPU cloud operators.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        hipaa_baa: {
          type: 'boolean',
          description: 'Filter to operators offering a signed HIPAA Business Associate Agreement (BAA) for healthcare PHI.',
        },
        fedramp_high: {
          type: 'boolean',
          description: 'Filter to operators holding FedRAMP High authorization.',
        },
      },
    },
  },
  {
    name: 'route_us_serverless_inference',
    description:
      'Compare U.S. serverless LLM inference platforms (Together AI, Fireworks AI, DeepInfra, Parasail, Baseten, Groq) on $/1M input/output tokens, HIPAA BAA, Zero Data Retention, and live gateway RTT.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        model_query: {
          type: 'string',
          description: 'Optional open-weight model family search query (e.g. Llama, DeepSeek, Qwen, gpt-oss, Mistral).',
        },
      },
    },
  },
  {
    name: 'find_us_federal_compute_grants',
    description:
      'Find $0 non-dilutive federal and national supercomputer GPU allocations (NSF NAIRR Pilot, DOE INCITE, ALCC, ACCESS, TACC Vista) open to U.S. startups and researchers.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        startups_only: {
          type: 'boolean',
          description: 'When true, filter exclusively to programs where commercial U.S.-incorporated startups and small businesses are eligible.',
        },
      },
    },
  },
  {
    name: 'get_us_2030_ai_forecasts',
    description:
      'Retrieve the multi-model high-reasoning Frontier AI Forecast Consensus on 2030 U.S. live energized GW load (vs. 34.5 GW announced pipeline) and 2027–2028 USD GPU medians.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
  {
    name: 'model_power_to_ai_lease_value',
    description:
      'Query public SEC/EQS/IR signed AI data center leases normalized to annual rent per IT MW ($M/MW-yr), inspect uncontracted energized grid reserves, and run VanEck DCF/NOI break-even scenarios.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: 'object',
      properties: {
        operator_query: {
          type: 'string',
          description: 'Optional operator or tenant name filter (e.g. SWI Digital, Riot, Hut 8, IREN, Cipher, CleanSpark, Bitdeer, MARA, TeraWulf, AWS, CoreWeave, Meta).',
        },
        leased_it_mw: {
          type: 'number',
          description: 'Scenario critical IT megawatts to lease for valuation modeling (default: 500).',
        },
        rent_per_mw_usd_m: {
          type: 'number',
          description: 'Scenario annual rent per critical IT MW in millions of USD (default peer median: 1.89).',
        },
        owner_capex_per_mw_usd_m: {
          type: 'number',
          description: 'Scenario net owner retrofit/build capex per IT MW in millions of USD (default: 10.0).',
        },
        reference_valuation_usd_m: {
          type: 'number',
          description: 'Reference enterprise or entry valuation in millions of USD to compute break-even IT MW (default: 1300).',
        },
      },
    },
  },
];

async function callTool(name: string, args: Record<string, any> = {}, upstreamOrigin?: string): Promise<string> {
  if (name === 'rank_us_gpu_clouds') {
    const data = await fetchJson('providers.json', upstreamOrigin);
    let list = data.providers || [];
    if (args.gpu) {
      const g = String(args.gpu).toLowerCase();
      list = list.filter((p: any) => p.highlights.gpuSummary.toLowerCase().includes(g));
    }
    if (args.hipaa_only) list = list.filter((p: any) => p.complianceFlags?.hipaaBaa);
    if (args.fedramp_only) list = list.filter((p: any) => p.complianceFlags?.fedrampLevel === 'high');
    const lim = Math.min(38, Math.max(1, Number(args.limit) || 10));
    return [
      `USCompute Index (${data.meta.edition}) — ${list.length} matched:`,
      '',
      ...list.slice(0, lim).map((p: any, i: number) => `${i + 1}. **${p.name}** (${p.hqCityState}) — **${p.overallScore}/100** | ${p.highlights.gpuSummary} | ${p.dossierUrl}`),
    ].join('\n');
  }

  if (name === 'get_us_gpu_pricing_and_transatlantic_spread') {
    const data = await fetchJson('pricing.json', upstreamOrigin);
    const tier = args.tier === 'reserved' ? 'reservedUsdPerHr' : 'onDemandUsdPerHr';
    let offers = (data.offers || []).filter((o: any) => o[tier] !== null);
    if (args.gpu) offers = offers.filter((o: any) => o.gpu.toLowerCase() === String(args.gpu).toLowerCase());
    offers.sort((a: any, b: any) => a[tier] - b[tier]);
    const spreadLines = (data.transatlanticUsVsEu?.spread || []).map(
      (s: any) => `- ${s.gpu}: U.S. median **$${s.usMedianUsdHr}/hr** vs. Europe **€${s.euMedianEurHr}/hr** ($${s.euMedianUsdEquivHr}/hr)`
    );
    return [
      `USCompute GPU Price Index (USD/hr):`,
      ...spreadLines,
      '',
      `Lowest ${tier === 'reservedUsdPerHr' ? 'Reserved' : 'On-Demand'} U.S. Offers:`,
      ...offers.slice(0, 12).map((o: any, i: number) => `${i + 1}. **${o.providerName}** — ${o.gpu}: **$${o[tier].toFixed(2)}/hr** (${o.interconnect})`),
    ].join('\n');
  }

  if (name === 'find_available_us_gpus') {
    const data = await fetchJson('availability.json', upstreamOrigin);
    let items = data.items || [];
    if (args.in_stock_only !== false) items = items.filter((i: any) => i.status !== 'out_of_stock');
    if (args.gpu) items = items.filter((i: any) => i.gpuModel.toLowerCase().includes(String(args.gpu).toLowerCase()));
    return [
      `Live U.S. GPU Availability Radar (polled ${data.meta.polledAt}) — ${items.length} SKUs:`,
      '',
      ...items.slice(0, 18).map((i: any) => `- **${i.providerName}** (${i.usZones}) — ${i.gpuCount}× ${i.gpuModel}: **$${i.usdPerGpuHr.toFixed(2)}/hr** [${i.status.toUpperCase()}]`),
    ].join('\n');
  }

  if (name === 'compare_us_iso_power_grids') {
    const data = await fetchJson('grid-power.json', upstreamOrigin);
    let zones = data.isoZones || [];
    if (args.iso) zones = zones.filter((z: any) => z.isoId.toLowerCase().includes(String(args.iso).toLowerCase()) || z.name.toLowerCase().includes(String(args.iso).toLowerCase()));
    return [
      `U.S. ISO/RTO AI Power & Queue Comparison:`,
      '',
      ...zones.map((z: any) => `- **${z.name} (${z.states})**: **$${z.industrialPpaUsdPerMwh}/MWh** PPA | ${z.effectiveItCarbonGPerKwh} gCO2/IT-kWh (${z.zeroCarbonSharePct}% zero-carbon) | Queue: ${z.interconnectionQueueWaitYrs}`),
    ].join('\n');
  }

  if (name === 'audit_us_hipaa_fedramp_compliance') {
    const data = await fetchJson('compliance.json', upstreamOrigin);
    let list = data.providers || [];
    if (args.hipaa_baa) list = list.filter((p: any) => p.hipaaBaa);
    if (args.fedramp_high) list = list.filter((p: any) => p.fedrampLevel === 'high');
    return [
      `U.S. Regulatory Matrix (${list.length} matched):`,
      '',
      ...list.map((p: any) => `- **${p.name}**: SOC 2 II=${p.soc2Type2} | HIPAA BAA=${p.hipaaBaa} | FedRAMP=${p.fedrampLevel} | DoD IL5=${p.dodIl5}`),
    ].join('\n');
  }

  if (name === 'route_us_serverless_inference') {
    const data = await fetchJson('inference.json', upstreamOrigin);
    const rows = (data.gateways || []).flatMap((g: any) => g.models.map((m: any) => ({ ...m, name: g.name, hipaa: g.hipaaBaa, rtt: g.gatewayRttMs })));
    const filtered = args.model_query
      ? rows.filter((r: any) => r.family.toLowerCase().includes(String(args.model_query).toLowerCase()))
      : rows;
    return [
      `U.S. Serverless Inference Rates ($/1M tokens):`,
      '',
      ...filtered.map((r: any) => `- **${r.family}** on **${r.name}** (HIPAA: ${r.hipaa ? 'Yes' : 'No'}, RTT: ${r.rtt ?? '—'}ms): In **$${r.inputUsdPer1M.toFixed(2)}** / Out **$${r.outputUsdPer1M.toFixed(2)}**`),
    ].join('\n');
  }

  if (name === 'find_us_federal_compute_grants') {
    const data = await fetchJson('grants.json', upstreamOrigin);
    let list = data.programs || [];
    if (args.startups_only) list = list.filter((g: any) => g.commercialStartupEligible);
    return [
      `Free U.S. Federal & National AI Compute Grants (${list.length}):`,
      '',
      ...list.map((g: any) => `- **${g.programName}** (${g.agency}) — **${g.allocationScale}** | ${g.costToApplicant} | Startups: ${g.commercialStartupEligible ? 'Yes' : 'Academic'} | ${g.portalUrl}`),
    ].join('\n');
  }

  if (name === 'get_us_2030_ai_forecasts') {
    const data = await fetchJson('forecasts.json', upstreamOrigin);
    const c = data.consensusMedian;
    return [
      `USCompute Index Frontier AI Consensus (${data.meta.modelCount} models, high reasoning):`,
      `2030 Live Energized U.S. AI Load = **${c.usLiveGw2030} GW** (vs. ${c.announcedPipelineGw2030} GW announced) | H100 ’27/’28 = **$${c.h100Median2027Usd}** / **$${c.h100Median2028Usd}** | B200 ’27/’28 = **$${c.b200Median2027Usd}** / **$${c.b200Median2028Usd}**`,
      '',
      ...(data.models || []).map((m: any) => `- **${m.displayName}** (${m.origin}): **${m.usLiveGw2030} GW** | H100 ’27 $${m.h100Median2027Usd} | B200 ’27 $${m.b200Median2027Usd} | \`${m.topBottleneck}\` — ${m.rationale}`),
    ].join('\n');
  }

  if (name === 'model_power_to_ai_lease_value') {
    const data = await fetchJson('power-leases.json', upstreamOrigin);
    const q = args.operator_query ? String(args.operator_query).toLowerCase() : '';
    const leases = (data.signedLeases || []).filter((l: any) => !q || l.operator.toLowerCase().includes(q) || l.tenant.toLowerCase().includes(q));
    const reserves = (data.uncontractedPowerReserves || []).filter((r: any) => !q || r.operator.toLowerCase().includes(q));

    const leasedMw = Number(args.leased_it_mw) > 0 ? Number(args.leased_it_mw) : 500;
    const rent = Number(args.rent_per_mw_usd_m) > 0 ? Number(args.rent_per_mw_usd_m) : (data.summary?.medianColoAnnualRentUsdM || 1.89);
    const capex = Number.isFinite(Number(args.owner_capex_per_mw_usd_m)) ? Number(args.owner_capex_per_mw_usd_m) : 10.0;
    const refVal = Number(args.reference_valuation_usd_m) > 0 ? Number(args.reference_valuation_usd_m) : 1300;
    const noiPerMw = rent * 0.8;
    const evPerMw = noiPerMw * 15;
    const pvPerMw = (evPerMw - capex) / Math.pow(1.1, 2);
    const netPvBn = (leasedMw * pvPerMw) / 1000;
    const beMw = pvPerMw > 0 ? Math.round(refVal / pvPerMw) : null;

    return [
      `Power-to-AI Lease Economics (Peer Median: **$${data.summary.medianColoAnnualRentUsdM}M/IT MW-yr** | Disclosed Backlog: **$${data.summary.totalAllBacklogUsdBn}B**):`,
      `Scenario (${leasedMw} IT MW @ $${rent.toFixed(2)}M/MW-yr, 15y, 80% NOI, 15x EV/NOI, $${capex.toFixed(1)}M capex, 2y @ 10% WACC):`,
      `- 15-Yr Contract Backlog: **$${((leasedMw * rent * 15) / 1000).toFixed(2)}B** | Net Discounted Value Created: **$${netPvBn.toFixed(2)}B** ($${pvPerMw.toFixed(1)}M/IT MW) | Break-Even vs $${refVal}M ref: **${beMw ?? 'n/a'} IT MW**`,
      '',
      `Signed AI Leases (${leases.length}):`,
      ...leases.slice(0, 10).map((l: any) => `- **${l.operator}** → **${l.tenant}** (${l.site}): ${l.itMw} IT MW · $${l.contractValueUsdBn}B · ${l.baseTermYears}y = **$${l.annualRentPerItMwUsdM.toFixed(2)}M/IT MW-yr**`),
      '',
      `Uncontracted Grid Reserves (${reserves.length}):`,
      ...reserves.slice(0, 9).map((r: any) => `- **${r.operator}**: ${r.approvedAndEnergizedGridMw} MW grid (${r.contractedAiItMw} IT MW contracted → **~${r.uncontractedItMwPotential} IT MW uncontracted**)`),
    ].join('\n');
  }

  throw new Error(`Unknown tool: ${name}`);
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS },
  });
}

export default {
  async fetch(request: Request, env: Record<string, string>): Promise<Response> {
    const url = new URL(request.url);
    const upstreamOrigin = env?.UPSTREAM_ORIGIN;

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS_HEADERS });

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/mcp')) {
      return jsonResponse({
        name: 'USCompute Index MCP Server',
        version: '1.1.1',
        protocol: 'MCP Streamable HTTP (2025-03-26)',
        tools: TOOLS.map((t) => t.name),
        resources: RESOURCES.map((r) => r.uri),
        sisterEuropeanMcp: 'https://mcp.eurocomputeindex.com/mcp',
        repository: 'https://github.com/computebench/eurocompute-index/tree/main/uscompute-mcp',
        docs: 'https://uscomputeindex.com/api/',
      });
    }

    if (request.method !== 'POST') return jsonResponse({ error: 'Use POST /mcp' }, 405);
    const reqBody: any = await request.json().catch(() => null);
    if (!reqBody) return jsonResponse({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400);

    const { id = null, method, params = {} } = reqBody;
    if (typeof method === 'string' && method.startsWith('notifications/')) return new Response(null, { status: 202, headers: CORS_HEADERS });

    try {
      if (method === 'initialize') {
        return jsonResponse({
          jsonrpc: '2.0',
          id,
          result: {
            protocolVersion: '2025-03-26',
            capabilities: { tools: {}, resources: {} },
            serverInfo: { name: 'uscompute-index-mcp', title: 'USCompute Index', version: '1.1.1' },
          },
        });
      }
      if (method === 'ping') return jsonResponse({ jsonrpc: '2.0', id, result: {} });
      if (method === 'tools/list') return jsonResponse({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
      if (method === 'tools/call') {
        const text = await callTool(params?.name, params?.arguments || {}, upstreamOrigin);
        return jsonResponse({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text }] } });
      }
      if (method === 'resources/list') {
        return jsonResponse({
          jsonrpc: '2.0',
          id,
          result: { resources: RESOURCES.map(({ endpoint, ...rest }) => rest) },
        });
      }
      if (method === 'resources/read') {
        const found = RESOURCES.find((r) => r.uri === params?.uri);
        if (!found) return jsonResponse({ jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown resource: ${params?.uri}` } }, 404);
        const data = await fetchJson(found.endpoint, upstreamOrigin);
        return jsonResponse({
          jsonrpc: '2.0',
          id,
          result: { contents: [{ uri: found.uri, mimeType: found.mimeType, text: JSON.stringify(data, null, 2) }] },
        });
      }
      return jsonResponse({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } }, 404);
    } catch (err: any) {
      return jsonResponse({ jsonrpc: '2.0', id, result: { isError: true, content: [{ type: 'text', text: `Error: ${err?.message}` }] } });
    }
  },
};
