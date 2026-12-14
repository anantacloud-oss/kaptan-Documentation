---
layout: default
title: Prometheus
parent: Monitoring
nav_order: 2
permalink: /kaptan/monitoring/prometheus/
---

<link rel="stylesheet" href="{{ '/assets/css/project-ui.css' | relative_url }}">

# <img src="{{ '/assets/icons/activity.svg' | relative_url }}" class="page-icon" alt="Prometheus"> Prometheus

Use **Monitoring → Prometheus** (<code>/monitoring/prometheus</code>) to inspect in-cluster **metrics**, **scrape targets**, **alert rules**, and **TSDB health** for the cluster selected in the workspace header.

<div class="prerequisite-box">

<div class="prerequisite-header">

<img src="{{ '/assets/icons/info.svg' | relative_url }}" alt="Info">

<h3>Prerequisite</h3>

</div>

<p>
You must be signed in with <code>kube:read</code> (all monitoring routes enforce it). Live Prometheus data requires a <strong>connected cluster</strong> and the **Prometheus** marketplace plugin installed and reachable in that cluster.
</p>

<p><strong>Who can use Prometheus console APIs:</strong></p>

<ul>
<li><strong>Owner</strong>, <strong>Admin</strong>, <strong>Member</strong>, and <strong>Viewer</strong> — read status, dashboards, PromQL proxies, targets, alerts, and rules when the plugin is up.</li>
<li><strong>Users with monitoring access</strong> — run <code>POST /api/monitoring/prometheus/reconcile-rbac</code> when the UI offers <strong>Repair RBAC</strong> (service-discovery permissions).</li>
</ul>

<p>
If Prometheus is not installed, KPIs and charts show explicit <em>not installed</em> or unavailable states — Kaptan does not fabricate scrape metrics.
</p>

</div>

---

## Step-by-Step Guide

<div class="step-layout">

<div class="step-left">

<div class="step-item">

<div class="step-circle-ui">1</div>

<div class="step-content">

<h3>Sign in and select a cluster</h3>

<p>
Sign in to your organization. In the workspace header, pick the cluster whose Prometheus instance you want to inspect. APIs append <code>clusterId</code> when the scope is set.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">2</div>

<div class="step-content">

<h3>Open Prometheus</h3>

<p>Navigate to:</p>

<p><strong>Monitoring → Prometheus</strong> (<code>/monitoring/prometheus</code>)</p>

<p>
Subtitle: <em>Query metrics, manage scrape targets, and explore time-series telemetry.</em>
Use the monitoring console tabs to jump to Overview, Logs, Traces, SLOs, Alerts, Applications, or Dashboards.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">3</div>

<div class="step-content">

<h3>Install or verify the plugin</h3>

<p>
If status shows not installed, use toolbar <strong>Install plugin</strong> or <strong>Marketplace</strong> to deploy Prometheus (typical namespace <code>monitoring</code>).
</p>

<p>
Status loads from <code>GET /api/monitoring/prometheus/status</code> and the aggregated
<code>GET /api/monitoring/prometheus/dashboard?window=</code>. When reachable, the banner may include the server <strong>version</strong>.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">4</div>

<div class="step-content">

<h3>Review KPIs and trends</h3>

<p>
On the Prometheus tab, review tiles when the server is reachable:
</p>

<ul>
<li><strong>Targets</strong> — up/down scrape targets and total count.</li>
<li><strong>Metric families</strong> and <strong>Active series</strong> — TSDB head load.</li>
<li><strong>Retention</strong> — configured retention window when exposed.</li>
<li><strong>CPU avg</strong> / <strong>Memory avg</strong> — Prometheus process trends over the selected window.</li>
</ul>

<p>
Charts: <strong>CPU avg</strong>, <strong>Memory avg</strong>, <strong>Scrape p95</strong>, <strong>Target health</strong> donut, <strong>Scrape jobs</strong> list, and <strong>Rules &amp; TSDB</strong> (recording, alerting, firing, silenced, storage use).
</p>

<p>
Set **time range** (24h–90d; default <strong>30d</strong>) and click <strong>Refresh</strong> to reload dashboard data. Toolbar also offers <strong>Open Prometheus</strong> (in-cluster UI when routed) and <strong>Open Grafana</strong> when configured.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">5</div>

<div class="step-content">

<h3>Run PromQL and inspect operations</h3>

<p>
Kaptan proxies the Prometheus HTTP API for automation and consoles:
</p>

<ul>
<li><code>GET /api/monitoring/prometheus/presets</code> — curated starter queries.</li>
<li><code>GET /api/monitoring/prometheus/query?query=</code> — instant PromQL.</li>
<li><code>GET /api/monitoring/prometheus/query_range?query=</code> — range PromQL (default last hour, step 60s when omitted).</li>
<li><code>GET /api/monitoring/prometheus/targets</code> — scrape target health.</li>
<li><code>GET /api/monitoring/prometheus/alerts</code> / <code>rules</code> — firing and rule groups.</li>
<li><code>GET /api/monitoring/prometheus/alert-catalog</code> — built-in alert definitions reference.</li>
<li><code>GET /api/monitoring/prometheus/rollout-gates</code> — deployment verification gates from metrics.</li>
</ul>

<p>
Deploy verification and custom dashboards use <code>query_range</code>; unavailable plugin returns <code>prometheus_not_installed</code> from the proxy layer.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">6</div>

<div class="step-content">

<h3>Fix RBAC and drill to alerts</h3>

<p>
If service-discovery RBAC is incomplete, run <strong>Repair RBAC</strong>
(<code>POST /api/monitoring/prometheus/reconcile-rbac</code>) so Prometheus can list pods, services, nodes, and endpoints.
</p>

<p>
Follow KPI links to <strong>Monitoring → Alerts</strong> for firing Alertmanager/Prometheus alerts and silences. Namespace-scoped charts can respect the workspace namespace filter when queries are scoped.
</p>

</div>

</div>

</div>

<div class="step-right">

<div class="project-form">

<div class="form-header">

<h2>PromQL explorer</h2>

</div>

<label>

Preset

<select>
<option>CPU usage by namespace</option>
<option>Memory working set</option>
<option>HTTP request rate</option>
</select>

</label>

<label>

PromQL

<input
    type="text"
    placeholder="rate(http_requests_total[5m])">

</label>

<label>

Namespace scope

<input
    type="text"
    placeholder="Optional — auto-inject namespace label">

</label>

<p class="go-hint" style="margin-top:12px;">
Time window: <strong>30d</strong> (dashboard) · <button type="button" class="create-btn" style="display:inline;padding:4px 10px;">Run query</button>
</p>

</div>

</div>

</div>

---

<section class="field-reference-section">

  <h2>API and scope reference</h2>

  <div class="field-reference-table-wrapper">
    <table class="field-reference-table">
      <thead>
        <tr>
          <th>Control / API</th>
          <th>Required</th>
          <th>Behavior</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td><strong>clusterId</strong></td>
          <td>
            <span class="required-badge yes">Recommended</span>
          </td>
          <td>
            Scopes status, dashboard, and PromQL proxy to the selected cluster’s Prometheus endpoint.
          </td>
        </tr>

        <tr>
          <td><strong>window</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            <code>24h|7d|30d|90d</code> on <code>/prometheus/dashboard</code> for trends and KPI comparisons.
          </td>
        </tr>

        <tr>
          <td><strong>query</strong></td>
          <td>
            <span class="required-badge yes">Yes</span>
          </td>
          <td>
            PromQL expression on <code>/prometheus/query</code> and <code>/query_range</code>; empty query is rejected.
          </td>
        </tr>

        <tr>
          <td><strong>Marketplace install</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Required for in-cluster reachability; without it, dashboards show install prompts and zeros.
          </td>
        </tr>

        <tr>
          <td><strong>reconcile-rbac</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            POST when <code>rbacReady</code> is false — repairs Prometheus kubernetes_sd RBAC in the target namespace.
          </td>
        </tr>

        <tr>
          <td><strong>Refresh</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Reloads <code>prometheus/status</code>, <code>prometheus/dashboard</code>, and related monitoring slices.
          </td>
        </tr>
      </tbody>
    </table>
  </div>

</section>

## What Happens Next?

After Prometheus is healthy:

- Open **Monitoring → Alerts** to triage firing rules and manage silences.
- Use **Logs** (Loki) and **Traces** (Tempo) alongside metrics for correlated incidents.
- Define **SLOs** that consume PromQL recording rules or golden-signal queries.
- Return to **Monitoring → Overview** for stack-wide health and alert trends.
- Use **Resource Explorer** or deploy gates with <code>rollout-gates</code> during releases.
- Enterprise CLI: <code>observability status</code> includes Prometheus reachability via the monitoring overview API.

<div class="resource-grid-info">

<div class="resource-card project" id="prometheus-unreachable">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Unreachable">

        <h3>Installed but unreachable</h3>

    </div>

    <p>
        Plugin is present but the control plane cannot reach the Prometheus service (network, DNS, or RBAC).
    </p>

    <ul>

        <li>Status message explains connectivity; trends show <em>unavailable</em> instead of fake values</li>

        <li>Run <strong>Repair RBAC</strong> if service discovery logs show forbidden errors</li>

        <li>Confirm the cluster agent and apiserver path from Kaptan to the monitoring namespace</li>

    </ul>

</div>

<div class="resource-card workspace" id="prometheus-not-installed">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/activity.svg' | relative_url }}"
             alt="Install">

        <h3>Prometheus not installed</h3>

    </div>

    <p>
        Without the marketplace plugin, target and series KPIs stay at zero and PromQL proxies fail fast.
    </p>

    <h4>What you can still do</h4>

    <ul>

        <li>Install from <strong>Marketplace</strong> via <strong>Install plugin</strong></li>

        <li>View workload-oriented signals from the Kubernetes API where other panels do not require Prometheus</li>

        <li>Point hub cost/utilization panels at OpenCost or agents separately when configured</li>

    </ul>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>Prometheus tab vs native UI</h3>

    </div>

    <p>
        The **Prometheus** monitoring tab is optimized for fleet operators: KPIs, scrape health, rules summary, and workload rows.
        Use <strong>Open Prometheus</strong> or the proxied <code>/api/monitoring/prometheus/query*</code> endpoints for ad-hoc PromQL and integrations.
        Keep alert response in **Monitoring → Alerts** so silences and correlation stay with the rest of observability.
    </p>

    <p>
        <code>GET /api/monitoring/metrics</code> exposes a separate <strong>platform scrape</strong> of Kaptan control-plane metrics (HTTP request totals, rate limits) — useful for platform health, distinct from cluster Prometheus.
    </p>

</div>

<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/monitoring/overview/' | relative_url }}">

← Monitoring overview

</a>

<a
class="nav-button next"
href="{{ '/kaptan/monitoring/traces/' | relative_url }}">

Traces →

</a>

</div>
