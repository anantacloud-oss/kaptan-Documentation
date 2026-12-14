---
layout: default
title: MCP Servers
parent: Artificial Intelligence
nav_order: 5
permalink: /kaptan/ai/mcp-servers/
---

<link rel="stylesheet" href="{{ '/assets/css/ai-prompt-library.css' | relative_url }}">

<div class="ai-prompt-library-page">

  <div class="prompt-hero">
    <h1>MCP Servers</h1>
    <p>
      Open <strong>Artificial Intelligence → MCP Servers</strong> (<code>/ai/mcp-servers</code>)
      to register <strong>Model Context Protocol</strong> endpoints, sync tool catalogs, enable or disable tools by
      <strong>risk tier</strong>, and bind servers to <strong>Agents</strong>. The assistant invokes allowlisted tools
      at chat time; write/admin tiers can pause for human approval when
      <strong>Gateway → Require tool approval</strong> is on.
    </p>
  </div>

  <div class="prompt-info-banner">
    <span class="prompt-info-icon">ⓘ</span>
    <span>
      Dashboard data loads from <code>GET /api/ai/mcp-servers/dashboard?window=</code>
      (default <strong>7d</strong>). Remote servers use live <code>tools/list</code>; servers without a reachable remote
      endpoint fall back to Kaptan’s built-in Kubernetes MCP catalog (<strong>28</strong> tools).
      Invocation KPIs stay empty until telemetry exists — inventory is never fabricated.
    </span>
  </div>

  <h2>Permissions</h2>
  <p class="prompt-section-description">
    Any signed-in <strong>tenant user</strong> can view the dashboard, list servers, and read tool catalogs.
    <strong>Admin</strong> (or <strong>owner</strong> / <strong>platform_admin</strong> in the UI) is required to
    register, update, or delete servers, <strong>Sync tools</strong>, and toggle tool <code>enabled</code> state
    (<code>POST/PUT/DELETE /api/ai/mcp-servers</code>, <code>POST …/sync-tools</code>, <code>PUT …/tools</code>).
  </p>

  <h2>How to use</h2>

  <div class="prompt-steps">

    <div class="prompt-step">
      <div class="prompt-step-number">1</div>
      <div class="prompt-step-icon">⌕</div>
      <h3>Register a server</h3>
      <p>
        On the <strong>Servers</strong> tab, enter <strong>name</strong>, <strong>transport</strong> (SSE, HTTP, or stdio),
        and <strong>endpoint</strong>. Prefer <strong>SSE</strong> or <strong>HTTP</strong> endpoints reachable from Kaptan;
        <strong>stdio</strong> is local-dev only and is not reachable from the control plane.
      </p>
    </div>

    <div class="prompt-step">
      <div class="prompt-step-number">2</div>
      <div class="prompt-step-icon">▣</div>
      <h3>Sync tools</h3>
      <p>
        Click <strong>Sync tools</strong> on the server detail panel (or sync runs automatically after registration).
        Tools upsert into <code>ai_mcp_tools</code>; names missing from a sync are disabled. Server status moves to
        <code>connected</code> on success or <code>error</code> when remote <code>tools/list</code> fails.
      </p>
    </div>

    <div class="prompt-step">
      <div class="prompt-step-number">3</div>
      <div class="prompt-step-icon">▤</div>
      <h3>Gate by risk</h3>
      <p>
        Review the <strong>Tools</strong> tab or per-server tool list. Tiers are <code>read</code>, <code>write</code>,
        and <code>admin</code>. Enable read tools for triage; leave write/admin disabled until agents need them.
        Legacy console offers <strong>Read-only</strong> and <strong>Disable all</strong> bulk presets.
      </p>
    </div>

    <div class="prompt-step">
      <div class="prompt-step-number">4</div>
      <div class="prompt-step-icon">✓</div>
      <h3>Bind to agents</h3>
      <p>
        Use <strong>Bind to agent</strong> (links to <code>/ai/agents</code>). Each agent picks an MCP server and an
        allowlist of enabled tool IDs. Chat runs tools through the assistant loop;
        pending writes surface in <strong>AI Copilot</strong> (<code>/assistant</code>) for approve/reject when required.
      </p>
    </div>

  </div>

  <h2>Catalog features</h2>

  <div class="prompt-check-grid">
    <div class="prompt-check-column">
      <div>✓ <span>Five tabs: Overview, Servers, Tools, Activity, Settings (<code>?view=</code>)</span></div>
      <div>✓ <span>KPIs: servers, connected, tools enabled / discovered, invocations, error rate, latency</span></div>
    </div>
    <div class="prompt-check-column">
      <div>✓ <span>Server table with status filter, search, pagination, and detail panel</span></div>
      <div>✓ <span>Tools by category donut; invocation trend when telemetry is available</span></div>
    </div>
    <div class="prompt-check-column">
      <div>✓ <span>Quick actions: Register server, Review tools, Bind to agents, Invocation activity</span></div>
      <div>✓ <span>Insights for errored servers, disabled tools, and missing telemetry</span></div>
    </div>
  </div>

  <h2>Tool categories</h2>
  <p class="prompt-section-description">
    Categories come from synced metadata (built-in catalog or remote MCP). Representative groups:
  </p>

  <div class="prompt-category-grid">

    <div class="prompt-category-card">
      <span class="category-icon operations">⚙</span>
      <div><strong>kubernetes</strong><small>Pods, deployments, YAML, rollouts, scale</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon gitops">↗</span>
      <div><strong>networking</strong><small>Service routing, NetworkPolicy checks</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon drift">⇄</span>
      <div><strong>observability</strong><small>Logs, metrics, Prometheus, Loki</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon finops">$</span>
      <div><strong>finops</strong><small>Optimization recommendations</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon governance">⚖</span>
      <div><strong>knowledge_graph</strong><small>Impact, dependencies, incidents, cost links</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon security">◇</span>
      <div><strong>best_practices</strong><small>Security posture scans</small></div>
    </div>

  </div>

  <h2>Tips for safer rollout</h2>
  <div class="prompt-tips">
    <div>• Sync <strong>kubernetes-troubleshooting</strong> (bootstrap) or your remote MCP after cluster credentials are valid.</div>
    <div>• Start with read-tier tools (<code>get_pod_logs</code>, <code>list_events</code>, <code>describe_pod</code>) before enabling <code>restart_rollout</code> or <code>scale_deployment</code>.</div>
    <div>• Narrow each agent’s <code>allowedToolIds</code> — empty allowlist on an agent with bound servers can mean “all enabled tools on those servers.”</div>
    <div>• Turn on <strong>Gateway → Require human approval for tool calls</strong> so <code>write</code> and <code>admin</code> tiers wait for approval.</div>
    <div>• Re-sync after upgrading an external MCP server so descriptions, schemas, and risk metadata stay current.</div>
  </div>

  <h2>Built-in catalog vs remote MCP</h2>
  <p class="prompt-section-description">
    When <code>SyncMCPTools</code> cannot reach a remote endpoint, Kaptan seeds the in-process
    <strong>kubernetesMCPToolCatalog</strong> (for example <code>get_pod_logs</code>, <code>trace_service_route</code>,
    <code>prometheus_query</code>, <code>graph_build_investigation_context</code>, <code>finops_recommendations</code>).
    Remote servers with SSE/HTTP endpoints return whatever their <code>tools/list</code> advertises; execution still
    passes tenant scoping, enabled flags, agent allowlists, and gateway approval policy.
    Dev bootstrap may register <code>kubernetes-troubleshooting</code> and wire the specialist agent automatically when
    <code>K8S_TROUBLESHOOTING_MCP_URL</code> (or equivalent bootstrap) is configured.
  </p>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/axio/ai/prompt-library/' | relative_url }}">
       ← Prompts
    </a>

    <a class="nav-button next"
       href="{{ '/axio/ai/token-saving/' | relative_url }}">
       Token savings →
    </a>

</nav>
