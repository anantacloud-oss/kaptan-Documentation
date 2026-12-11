---
layout: default
title: AI Prompts
parent: Artificial Intelligence
nav_order: 4
permalink: /kaptan/ai/prompt-library/
---

<link rel="stylesheet" href="{{ '/assets/css/ai-model-platform.css' | relative_url }}">

<div class="ai-model-platform-page">

 <div class="model-hero">
 <h1>Diagnostic Prompts</h1>
 <p>
 Open <strong>Artificial Intelligence → Prompts</strong> (<code>/ai/prompts</code>)
 to browse, publish, and govern <strong>versioned diagnostic templates</strong> for
 Kubernetes operations and FinOps. Published prompts can be bound to
 <strong>Agents</strong>; built-in library entries are seeded per tenant on first load.
 </p>
 </div>

 <div class="model-info-banner">
 <span class="model-info-icon">ⓘ</span>
 <span>
 View the library with any signed-in <strong>tenant user</strong>.
 Create, edit, and publish require <strong>admin</strong>.
 Agents only offer <strong>published</strong> prompts in the create flow.
 Pair prompts with <strong>Gateway</strong> models and <strong>MCP Servers</strong> on each agent.
 </span>
 </div>

 <h2>Architecture</h2>

 <div class="architecture-flow">

 <div class="architecture-top">
 <span class="architecture-icon">▥</span>
 AI Copilot · <strong>Agents</strong> · cluster assistant runs
 </div>

 <div class="architecture-arrow">↓</div>

 <div class="architecture-service">
 <code>GET /api/ai/prompts</code> · <code>GET /api/ai/prompts/dashboard</code>
 · <code>POST /api/ai/prompts/{id}/publish</code>
 </div>

 <div class="architecture-arrow branch-arrow">↓</div>

 <div class="architecture-branch">

 <div class="architecture-card">
 <div class="architecture-card-icon">▣</div>
 <h3>Template</h3>
 <p>Markdown-style diagnostic instructions with <code>{{variables}}</code></p>
 </div>

 <div class="architecture-card">
 <div class="architecture-card-icon">↝</div>
 <h3>Agent bind</h3>
 <p><code>promptId</code> on create; runtime loads template in agent chat loop</p>
 </div>

 <div class="architecture-card">
 <div class="architecture-card-icon">♧</div>
 <h3>Checksum</h3>
 <p>SHA-256 of template stored on each prompt for integrity</p>
 </div>

 <div class="architecture-card security-card">
 <div class="architecture-card-icon">♢</div>
 <h3>Secure flag</h3>
 <p>Built-ins ship <code>secure: true</code> with SRE/FinOps redaction preambles</p>
 </div>

 <div class="architecture-card">
 <div class="architecture-card-icon">▤</div>
 <h3>Scenarios</h3>
 <p>Operations (pod crash, routing, …) and FinOps (cost, rightsizing, …)</p>
 </div>

 <div class="architecture-card">
 <div class="architecture-card-icon">♆</div>
 <h3>Built-in seed</h3>
 <p><code>EnsureBuiltinPrompts</code> inserts 17 templates; <code>ON CONFLICT DO NOTHING</code></p>
 </div>

 <div class="architecture-card">
 <div class="architecture-card-icon">▥</div>
 <h3>Usage trend</h3>
 <p>Invocation chart when telemetry exists; otherwise honest empty buckets</p>
 </div>

 </div>

 </div>

 <h2>Dashboard &amp; tabs</h2>
 <p class="model-section-description">
 UI v2 loads <code>GET /api/ai/prompts/dashboard?window=</code> (default window <strong>7d</strong>).
 Tabs map to <code>?view=library</code>, <code>governance</code>, <code>settings</code>.
 KPI trends compare the selected window label; library counts reflect current state (not fabricated history).
 </p>

 <div class="platform-tabs">

 <div class="platform-tab active">
 <div class="platform-tab-icon">◔</div>
 <strong>Overview</strong>
 <p>KPIs, usage trend, category donut, quality bars, governance checklist, embedded library split</p>
 </div>

 <div class="platform-tab">
 <div class="platform-tab-icon">⌂</div>
 <strong>Library</strong>
 <p>Searchable table + detail pane (template, variables, publish for drafts)</p>
 </div>

 <div class="platform-tab">
 <div class="platform-tab-icon">◇</div>
 <strong>Governance</strong>
 <p>Checklist: published coverage, secure templates, documented variables, checksums, categories, drafts</p>
 </div>

 <div class="platform-tab">
 <div class="platform-tab-icon">↯</div>
 <strong>Settings</strong>
 <p>Guidance on built-in seeding, publish workflow, and secure logging expectations</p>
 </div>

 </div>

 <h2>Built-in library (per tenant)</h2>

 <p class="model-section-description">
 First list or dashboard load seeds <strong>17</strong> built-in diagnostic prompts
 (category <code>diagnostic</code>, status <code>published</code>, <code>builtin: true</code>).
 Built-ins cannot be modified via API; custom prompts start as <code>draft</code>.
 </p>

 <div class="provider-grid">

 <div class="provider-card commercial">
 <div class="provider-card-title">
 <span>▥</span>
 <h3>Operations</h3>
 </div>
 <p>
 Pod crash (CrashLoopBackOff), OOM, pod exit, routing, image pull,
 probe failure, scheduling, storage mount — scenarios
 <code>pod_crash</code>, <code>oom</code>, <code>pod_exit</code>, <code>routing</code>,
 <code>image_pull</code>, <code>probe_failure</code>, <code>scheduling</code>, <code>storage</code>.
 </p>
 </div>

 <div class="provider-card self-hosted">
 <div class="provider-card-title">
 <span>⌂</span>
 <h3>FinOps</h3>
 </div>
 <p>
 Namespace cost analysis, rightsizing, idle waste, allocation/chargeback,
 HPA/VPA tuning, PVC storage cost, capacity efficiency, recommendation brief,
 network/LB cost — scenarios such as <code>cost_analysis</code>, <code>optimization</code>,
 <code>cost_waste</code>, <code>recommendations</code>.
 </p>
 </div>

 <div class="provider-card enterprise">
 <div class="provider-card-title">
 <span>♢</span>
 <h3>Custom</h3>
 </div>
 <p>
 Admins <code>POST /api/ai/prompts</code> with name, slug, category, scenario, template,
 variables, and <code>secure</code>. Updates via <code>PUT</code>; publish via
 <code>POST …/publish</code> sets status to <code>published</code>.
 </p>
 </div>

 </div>

 <div class="model-info-banner provider-note">
 <span class="model-info-icon">♧</span>
 <span>
 Dashboard categories roll up to <strong>Operations</strong>, <strong>FinOps</strong>, or explicit
 <code>category</code> on the row. Legacy console UI (if enabled elsewhere) filters
 All / Operations / FinOps and supports copy-to-clipboard on templates.
 </span>
 </div>

 <div class="model-content-grid">

 <div class="model-main-column">

 <h2>Representative built-in prompts</h2>

 <p class="model-section-description">
 Slugs are stable for automation (for example the default k8s agent uses
 <code>diag-pod-crash</code>). Variables are required with documented descriptions.
 </p>

 <div class="feature-table-wrapper">
 <table class="feature-table">
 <thead>
 <tr>
 <th>Slug</th>
 <th>Name</th>
 <th>Scenario</th>
 <th>Sample variables</th>
 </tr>
 </thead>
 <tbody>
 <tr>
 <td><code>diag-pod-crash</code></td>
 <td>Pod crash (CrashLoopBackOff)</td>
 <td><code>pod_crash</code></td>
 <td><code>namespace</code>, <code>pod</code>, <code>container</code></td>
 </tr>
 <tr>
 <td><code>diag-oom</code></td>
 <td>Out of memory (OOMKilled)</td>
 <td><code>oom</code></td>
 <td><code>namespace</code>, <code>pod</code>, <code>container</code></td>
 </tr>
 <tr>
 <td><code>diag-routing</code></td>
 <td>Routing problem</td>
 <td><code>routing</code></td>
 <td><code>namespace</code>, <code>service</code>, <code>ingress</code></td>
 </tr>
 <tr>
 <td><code>diag-cost-analysis</code></td>
 <td>Namespace cost analysis</td>
 <td><code>cost_analysis</code></td>
 <td><code>namespace</code>, <code>window</code>, …</td>
 </tr>
 <tr>
 <td><code>diag-rightsizing</code></td>
 <td>Rightsizing &amp; requests optimization</td>
 <td><code>optimization</code></td>
 <td><code>namespace</code>, <code>workload</code>, …</td>
 </tr>
 <tr>
 <td><code>diag-finops-recommendations</code></td>
 <td>FinOps recommendation brief</td>
 <td><code>recommendations</code></td>
 <td><code>objective</code>, <code>window</code>, …</td>
 </tr>
 </tbody>
 </table>
 </div>

 <div class="routing-note">
 <span>♧</span>
 <span>
 <strong>Agent binding:</strong> only <code>published</code> prompts appear in the agent create picker.
 At chat time, if <code>promptId</code> is set, the agent loop loads the published template
 (in addition to optional <code>systemPrompt</code> on the agent).
 </span>
 </div>

 </div>

 <div class="model-side-column">

 <div class="security-panel">
 <div class="panel-title">
 <span>♢</span>
 <h2>Secure templates</h2>
 </div>

 <p class="panel-source">
 Built-in operations prompts prepend an SRE preamble; FinOps prompts add cost/redaction rules.
 </p>

 <ul class="security-list">
 <li>Use only live cluster context and approved MCP tools</li>
 <li>Never output secrets, tokens, kubeconfig, or private keys</li>
 <li>Prefer read-only investigation; destructive changes need approval</li>
 <li>FinOps: treat figures as estimates; no billing account IDs in output</li>
 </ul>

 <div class="security-alert">
 Custom prompts can set <code>secure: true</code> at create time.
 Built-ins are always secure. Templates are redacted before broader logging when gateway
 <strong>Log prompts</strong> is enabled.
 </div>
 </div>

 <div class="governance-panel">
 <div class="panel-title">
 <span>♧</span>
 <h2>Governance</h2>
 </div>

 <p>
 <strong>Lifecycle:</strong>
 <span class="status draft">draft</span> →
 <span class="status approved">published</span>
 via <strong>Publish</strong> in the UI or <code>POST /api/ai/prompts/{id}/publish</code>.
 Built-in prompts are read-only.
 </p>

 <p>
 <strong>Checklist highlights:</strong> at least one published prompt; all templates secure;
 required variables documented; checksums present; Operations + FinOps category coverage;
 drafts should not outnumber published prompts.
 </p>

 <p>
 <strong>API summary:</strong>
 list/get (tenant user); create/update/publish (admin).
 </p>

 <p>
 <strong>Related:</strong>
 <strong>Agents</strong> (<code>/ai/agents</code>),
 <strong>Gateway</strong> (<code>/ai/gateway</code>),
 <strong>Token savings</strong> (<code>/ai/token-policy</code>).
 </p>
 </div>

 </div>

 </div>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/axio/ai/gateway/' | relative_url }}">
       ← Gateway
    </a>

    <a class="nav-button next"
       href="{{ '/axio/ai/mcp-servers/' | relative_url }}">
       MCP Servers →
    </a>

</nav>
