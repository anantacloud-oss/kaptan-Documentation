---
layout: default
title: Agents
parent: Artificial Intelligence
nav_order: 2
permalink: /kaptan/ai/agents/
---

<link rel="stylesheet" href="{{ '/assets/css/assistant.css' | relative_url }}">

<div class="ai-assistant-page">

 <div class="ai-hero">
 <h1>Agents</h1>
 <p>
 Open <strong>Artificial Intelligence → Agents</strong> (<code>/ai/agents</code>)
 to compose tenant-scoped <strong>AI agents</strong> from published
 <strong>prompts</strong>, <strong>gateway</strong> models, and
 <strong>allowlisted MCP tools</strong>. The dashboard loads from
 <code>GET /api/ai/agents/dashboard</code>; chat turns use
 <code>POST /api/ai/agents/{id}/chat</code> (SSE) with the same
 governed assistant loop as AI Copilot.
 </p>
 </div>

 <div class="ai-info-banner">
 <span class="ai-banner-icon">ⓘ</span>
 <span>
 Agents are registered in <strong>aiinfra</strong> per tenant. Pair each agent
 with <strong>AI → Gateway</strong> for model allowlists,
 <strong>AI → Prompts</strong> for versioned templates, and
 <strong>AI → MCP Servers</strong> for synced tool catalogs.
 New agents are created in <strong>draft</strong> status until you promote them to <strong>active</strong>.
 </span>
 </div>

 <h2>What it does</h2>

 <div class="ai-feature-grid">
 <div class="ai-feature-card">
 <div class="ai-feature-icon purple">▣</div>
 <div><h3>Agent registry</h3><p>Directory of agents with model, prompt binding, gateway route, tool counts, and status (Active, Draft, Disabled).</p></div>
 </div>
 <div class="ai-feature-card">
 <div class="ai-feature-icon green">✓</div>
 <div><h3>Run activity</h3><p>KPIs and charts for agent executions in the selected time window (runs, succeeded, failed).</p></div>
 </div>
 <div class="ai-feature-card">
 <div class="ai-feature-icon blue">⚒</div>
 <div><h3>Governed tools</h3><p>Bind one MCP server per create flow and allowlist enabled tools — execution still passes gateway approval and tool risk rules at chat time.</p></div>
 </div>
 </div>

 <h2>Prerequisites &amp; permissions</h2>
 <p class="ai-section-description">UI gates use Kaptan roles: signed-in tenant users read the roster; infrastructure mutations require <strong>admin</strong>.</p>

 <div class="ai-check-grid">
 <div class="ai-check-column">
 <div>✓ <span><strong>View dashboard &amp; list agents:</strong> signed-in <code>tenant user</code></span></div>
 <div>✓ <span><strong>Agent chat (SSE):</strong> <code>POST /ai/agents/{id}/chat</code> — same tenant auth as Copilot</span></div>
 <div>✓ <span><strong>Read gateway defaults:</strong> <code>GET /api/ai/gateway</code> (model picker on create)</span></div>
 </div>
 <div class="ai-check-column">
 <div>✓ <span><strong>Create / update / delete agents:</strong> <code>admin</code> role (<code>POST/PUT/DELETE /api/ai/agents</code>)</span></div>
 <div>✓ <span><strong>Publish prompts for binding:</strong> admin workflows on <strong>Prompts</strong></span></div>
 <div>✓ <span><strong>Register MCP servers &amp; sync tools:</strong> admin on <strong>MCP Servers</strong></span></div>
 </div>
 <div class="ai-check-column">
 <div>✓ <span><strong>CLI:</strong> <code>kaptan ai agents list</code>, <code>kaptan ai agents get</code>, agent chat via SSE API</span></div>
 <div>✓ <span><strong>Legacy console:</strong> <code>?legacy=1</code> opens the full roster/create form without the UI-v2 dashboard shell</span></div>
 </div>
 </div>

 <p class="ai-section-description">
 Models must appear on the tenant <strong>Gateway</strong> allowlist (or catalog/custom ID at create time).
 Only <strong>published</strong> prompts appear in the diagnostic prompt picker.
 Selecting an MCP server loads <strong>enabled</strong> tools; all are selected by default and can be narrowed before save.
 </p>

 <h2>Page tabs</h2>
 <p class="ai-section-description">Query parameter <code>?view=directory</code> maps to Overview, Directory, and Run activity (same content). <code>?view=create</code> opens the create agent workbench.</p>

 <div class="ai-mode-table">
 <div class="ai-mode-row ai-mode-header"><div>Tab</div><div>Primary content</div><div>Notes</div></div>
 <div class="ai-mode-row"><div><strong>Overview</strong></div><div>KPIs, run activity chart, top actions, insights, agent directory</div><div>Default view</div></div>
 <div class="ai-mode-row"><div><strong>Directory</strong></div><div>Same dashboard body — searchable agent cards and detail pane</div><div>Status sorted: active → draft → disabled</div></div>
 <div class="ai-mode-row"><div><strong>Run activity</strong></div><div>Same charts focused on execution trends</div><div>Empty until runs are recorded in-window</div></div>
 <div class="ai-mode-row"><div><strong>Create agent</strong></div><div>Embedded create form (name, model, prompt, MCP server, route, tool allowlist)</div><div>New agents start as <strong>draft</strong></div></div>
 </div>

 <h2>Agent directory experience</h2>
 <div class="ai-check-grid">
 <div class="ai-check-column">
 <div>✓ <span>Search by name, model, description, gateway route</span></div>
 <div>✓ <span>Card summary: tool count, MCP server count, last updated</span></div>
 <div>✓ <span>Detail fields: Model, Gateway route, Prompt ID, Allowlisted tools, MCP servers</span></div>
 </div>
 <div class="ai-check-column">
 <div>✓ <span>Legacy table roster with delete action</span></div>
 <div>✓ <span>Optional <strong>system prompt</strong> preview when configured on the agent</span></div>
 <div>✓ <span>Insights link to MCP Servers when no tools are allowlisted</span></div>
 </div>
 <div class="ai-check-column">
 <div>✓ <span>Time window selector (24h / 7d / 30d / 90d) for trends</span></div>
 <div>✓ <span><code>/ai/inventory</code> redirects to <code>/ai/agents</code></span></div>
 </div>
 </div>

 <h2>Compose an agent</h2>

 <p class="ai-section-description">
 Use <strong>Create agent</strong> (UI-v2 header button or legacy <strong>New agent</strong> tab).
 Required: <strong>name</strong> and <strong>model</strong> (catalog, tenant allowlist, or custom ID).
 Optional: published <strong>diagnostic prompt</strong>, <strong>MCP server</strong>,
 <strong>gateway route</strong> (for example <code>/agents/k8s-diagnostician</code>),
 and per-tool checkboxes on that server.
 </p>

 <div class="ai-context-grid">
 <div><span class="context-icon purple">♙</span><strong>Name</strong> — unique display id (for example <code>k8s-diagnostician</code>)</div>
 <div><span class="context-icon green">↗</span><strong>Model</strong> — must align with Gateway <code>allowedModels</code> / default model</div>
 <div><span class="context-icon blue">♢</span><strong>Prompt</strong> — published template from <strong>Prompts</strong> (category/scenario aware)</div>
 <div><span class="context-icon green">▦</span><strong>MCP server</strong> — tools synced via <strong>MCP Servers → Sync tools</strong></div>
 <div><span class="context-icon purple">▤</span><strong>Allowlist</strong> — subset of enabled tools; empty binding means no MCP actions</div>
 </div>

 <div class="ai-warning"><span>♢</span><span>Agents without allowlisted tools can still chat with the model but cannot invoke MCP actions until a server and tools are configured.</span></div>

 <h2>Agent lifecycle &amp; chat</h2>

 <p class="ai-section-description">
 <strong>Draft</strong> agents are visible but not treated as active in insights.
 Promote to <strong>active</strong> via update API/UI when configuration is complete.
 <strong>Disabled</strong> agents remain in the directory but should not receive traffic.
 Chat uses the agent’s prompt, model, and tool allowlist through the redacted assistant pipeline (cluster context when enabled on the chat request).
 </p>

 <div class="ai-flow">
 <div class="ai-flow-step"><div class="flow-number purple-bg">1</div><h3>Define</h3><p>Create draft agent with prompt, model, and MCP allowlist.</p></div>
 <div class="ai-flow-arrow">→</div>
 <div class="ai-flow-step"><div class="flow-number blue-bg">2</div><h3>Activate</h3><p>Set status to active after gateway and tools are verified.</p></div>
 <div class="ai-flow-arrow">→</div>
 <div class="ai-flow-step"><div class="flow-number orange-bg">3</div><h3>Chat</h3><p><code>POST /ai/agents/{id}/chat</code> streams tokens; pending tool actions use approve/reject endpoints.</p></div>
 <div class="ai-flow-arrow">→</div>
 <div class="ai-flow-step"><div class="flow-number green-bg">4</div><h3>Observe</h3><p>Run activity and top-tool bars reflect executions in the dashboard window.</p></div>
 </div>

 <p class="ai-tool-note">
 Dashboard KPIs include <strong>Total Agents</strong>, <strong>Active</strong>, <strong>Draft</strong>, <strong>Disabled</strong>, <strong>With Tools</strong>, and <strong>Runs</strong>.
 <strong>Top actions</strong> ranks allowlisted tool names by usage across agents.
 For conversational triage without a custom agent, use <strong>AI Copilot</strong> (<code>/assistant</code>) or pick an active agent for specialized prompts and tool surfaces.
 </p>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptanartificial-intelligence/alops/' | relative_url }}">
       ← AIOps
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/ai/gateway/' | relative_url }}">
       Gateway →
    </a>

</nav>
