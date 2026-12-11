---
layout: default
title: AI Gateway
parent: Artificial Intelligence
nav_order: 3
permalink: /kaptan/ai/gateway/
---

<link rel="stylesheet" href="{{ '/assets/css/ai-mcp-servers.css' | relative_url }}">

<div class="mcp-page">

<h1 class="mcp-title">AI Gateway</h1>

<div class="mcp-info-banner">
<span class="mcp-banner-icon">ⓘ</span>
<span>
Open <strong>Artificial Intelligence → Gateway</strong> (<code>/ai/gateway</code>).
Tenant policy for model routing, allowlists, rate limits, and tool-approval gates.
Assistants and <strong>Agents</strong> resolve LLM credentials through this policy when the gateway is enabled.
</span>
</div>

<h2>Permissions</h2>
<p class="mcp-description">
View the dashboard and read settings with any signed-in <strong>tenant user</strong>
(<code>GET /api/ai/gateway</code>, <code>GET /api/ai/gateway/dashboard</code>).
Save policy changes require the <strong>admin</strong> role
(<code>PUT /api/ai/gateway</code>).
CLI: <code>kaptan</code> can read policy via <code>GET /ai/gateway</code>.
</p>

<h2>What it is</h2>

<p class="mcp-description">
The AI Gateway is per-tenant configuration stored in <code>ai_gateway_settings</code>.
It sits between Kaptan clients (AI Copilot, registered agents, CLI) and an
OpenAI-compatible upstream, using credentials from
<strong>Administration → Integrations → AI Providers</strong> or deployment
<code>AI_API_KEY</code> / <code>AI_BASE_URL</code> when integrations are unavailable.
</p>

<div class="mcp-numbered-list">

<div class="mcp-numbered-item">
<span class="mcp-number">1</span>
<p>
<strong>Policy</strong> — Enable routing, set <code>upstreamUrl</code>, choose a
<strong>default model</strong>, maintain an <strong>allowlist</strong>, configure
<strong>rate limit (req/min)</strong>, toggle <strong>require tool approval</strong>,
and optional <strong>redacted prompt audit logging</strong>.
New tenants materialize with the gateway <strong>disabled</strong>, default model
<code>gpt-4o-mini</code>, allowlist seeded from the built-in catalog, rate limit
<code>60</code>/min, and tool approval <strong>on</strong>.
</p>
</div>

<div class="mcp-numbered-item">
<span class="mcp-number">2</span>
<p>
<strong>Runtime</strong> — When enabled, chat and agent turns validate the requested
model against the allowlist, honor the upstream URL override, and enforce RPM from
recorded <code>ai_agent_executions</code>.
When disabled, assistants fall back to direct provider config (integration or env)
without allowlist enforcement.
</p>
</div>

</div>

<div class="mcp-warning-banner">
<span class="mcp-banner-icon">♢</span>
<span>
Charts and KPIs on the Overview tab aggregate <strong>honest</strong> execution
telemetry from <code>ai_agent_executions</code> (requests, errors, latency, cost,
provider mix, traffic by agent <code>gateway_route</code>).
If no runs exist in the window, charts show an explicit empty/unavailable state —
metrics are not fabricated.
</span>
</div>

<h2>How to use</h2>

<div class="mcp-step-grid">

<div class="mcp-step-card">
<div class="mcp-step-top">
<span class="mcp-step-number">1</span>
<span class="mcp-step-icon">⌕</span>
</div>
<p>
Start on <strong>Overview</strong>: KPIs (status, requests, error rate, latency,
active models, cost), volume chart, provider donut, latency and route bars,
routing diagram, and model catalog table. Pick a time window (24h / 7d / 30d / 90d;
default <strong>7d</strong>) and compare against the previous window.
</p>
</div>

<div class="mcp-step-card">
<div class="mcp-step-top">
<span class="mcp-step-number">2</span>
<span class="mcp-step-icon">▣</span>
</div>
<p>
Use tabs <strong>Model Catalog</strong>, <strong>Routing</strong>,
<strong>Configuration</strong>, and <strong>Governance</strong>
(URL: <code>?view=models</code>, <code>routing</code>, <code>config</code>,
<code>governance</code>).
<strong>Edit Configuration</strong> opens the <strong>Configuration</strong> tab with
the full tenant form (embedded legacy console).
</p>
</div>

<div class="mcp-step-card">
<div class="mcp-step-top">
<span class="mcp-step-number">3</span>
<span class="mcp-step-icon">♢</span>
</div>
<p>
Save gateway policy, then verify <strong>Governance</strong> checklist rows
(enabled, allowlist, tool approval, prompt audit, rate limit, default model).
Bind agents under <strong>Agents</strong> with models on the allowlist and optional
<code>gateway_route</code> so they appear on the routing diagram.
</p>
</div>

</div>

<h2>Dashboard features</h2>
<div class="mcp-feature-list">
<div>✓ <span>Five tabs: Overview, Model Catalog, Routing, Configuration, Governance</span></div>
<div>✓ <span>Model catalog table: provider logos, allowed/default flags, status (active / allowed / unused), request counts</span></div>
<div>✓ <span>Routing path: Clients → AI Gateway → Upstream LLM, plus branches to active agents</span></div>
<div>✓ <span>Read-only config summary on Overview; editable tenant form on Configuration</span></div>
<div>✓ <span>Catalog checkboxes grouped by provider, plus comma-separated custom model IDs</span></div>
<div>✓ <span>Home analytics quick link to Gateway when configured</span></div>
</div>

<div class="mcp-success-banner">
<span class="mcp-success-icon">✓</span>
<span>
With <strong>Require human approval for tool calls</strong> enabled, MCP tools
classified <code>write</code> or <code>admin</code> enter the assistant pending-action
flow; <code>read</code> tier tools may auto-invoke.
Copilot and agents still respect separate tool allowlists on each agent.
Pair gateway limits with <strong>Token savings</strong> (<code>/ai/token-policy</code>)
for context and output caps.
</span>
</div>

<h2>Configuration fields</h2>

<p class="mcp-section-description">
The Configuration tab (admin) edits the same fields exposed on
<code>PUT /api/ai/gateway</code>:
</p>

<div class="mcp-classic-grid">

<div class="mcp-classic-item">
<span class="classic-icon blue">▣</span>
<strong>enabled</strong>
<span>Turn tenant gateway routing on or off</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon purple">▱</span>
<strong>upstreamUrl</strong>
<span>OpenAI-compatible base URL override when gateway is enabled</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon green">✓</span>
<strong>defaultModel</strong>
<span>Fallback model when a chat request omits an explicit model</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon blue">⟳</span>
<strong>allowedModels</strong>
<span>Catalog selections + custom IDs; enforced when gateway is enabled</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon red">▱</span>
<strong>rateLimitRpm</strong>
<span>Minimum 1; blocks new turns when executions in the last minute exceed the cap</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon purple">⌕</span>
<strong>requireToolApproval</strong>
<span>Gate <code>write</code> / <code>admin</code> MCP tool tiers for human approve/reject</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon blue">⌁</span>
<strong>logPrompts</strong>
<span>Enable redacted prompt metadata for compliance review</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon purple">✦</span>
<strong>Integrations</strong>
<span>Enabled, configured AI provider integrations supply API keys; gateway upstream wins when set</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon orange">♢</span>
<strong>Agents</strong>
<span>Per-agent <code>model</code> must sit on the allowlist; <code>gateway_route</code> labels route traffic bars</span>
</div>

<div class="mcp-classic-item">
<span class="classic-icon purple">▥</span>
<strong>Assistant</strong>
<span><code>POST /ai/chat</code> and <code>POST /ai/agents/{id}/chat</code> share gateway resolution and RPM checks</span>
</div>

</div>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/axio/ai/agents/' | relative_url }}">
       ← Agents
    </a>

    <a class="nav-button next"
       href="{{ '/axio/ai/prompt-library/' | relative_url }}">
       AI Prompt Library →
    </a>

</nav>
