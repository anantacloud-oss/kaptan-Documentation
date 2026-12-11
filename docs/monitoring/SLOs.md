---
layout: default
title: SLOs
parent: Monitoring
nav_order: 5
permalink: /kaptan/monitoring/slos/
---

<link rel="stylesheet" href="{{ '/assets/css/project-ui.css' | relative_url }}">

# <img src="{{ '/assets/icons/activity.svg' | relative_url }}" class="page-icon" alt="SLOs"> SLOs

Use **Monitoring → SLOs** (<code>/monitoring/slos</code>) to review **service level objectives**, **error budgets**, and **burn rates** for your organization—grounded in definitions stored in Kaptan and refreshed from Prometheus when evaluation runs.

<div class="prerequisite-box">

<div class="prerequisite-header">

<img src="{{ '/assets/icons/info.svg' | relative_url }}" alt="Info">

<h3>Prerequisite</h3>

</div>

<p>
You must be signed in to a Kaptan organization. The monitoring console requires <code>kube:read</code> for dashboard APIs. SLO rows are tenant-scoped (<code>aiops_slos</code>); live burn evaluation uses PromQL against the cluster Prometheus when reachable.
</p>

<p><strong>Who can do what:</strong></p>

<ul>
<li><strong>Owner</strong>, <strong>Admin</strong>, <strong>Member</strong>, and <strong>Viewer</strong> — open <strong>Monitoring → SLOs</strong> and call <code>GET /api/monitoring/slos/dashboard</code> and <code>GET /api/aiops/slos</code> when authenticated.</li>
<li><strong>Owner</strong> and <strong>Admin</strong> — create, update, and delete SLO definitions (<code>POST</code>, <code>PUT</code>, <code>DELETE /api/aiops/slos</code>).</li>
<li><strong>Any signed-in tenant user</strong> — trigger burn refresh for one SLO via <code>POST /api/aiops/slos/{id}/evaluate</code>.</li>
</ul>

<p>
With zero SLOs defined, charts and donuts show honest empty states (<em>No SLOs defined yet</em>)—Kaptan does not invent compliance percentages.
</p>

</div>

---

## Step-by-Step Guide

<div class="step-layout">

<div class="step-left">

<div class="step-item">

<div class="step-circle-ui">1</div>

<div class="step-content">

<h3>Sign in and scope the estate</h3>

<p>
Sign in with your <strong>Organization ID</strong>. Pick a <strong>connected cluster</strong> in the workspace header when you need Prometheus-backed burn evaluation; the SLO inventory itself is organization-wide.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">2</div>

<div class="step-content">

<h3>Open SLOs</h3>

<p>Navigate to:</p>

<p><strong>Monitoring → SLOs</strong> (<code>/monitoring/slos</code>)</p>

<p>
Subtitle: <em>Define, measure, and report service level objectives and error budgets.</em>
Use monitoring tabs to jump to Overview, Prometheus, Logs, Traces, Alerts, Applications, or Dashboards.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">3</div>

<div class="step-content">

<h3>Define SLOs (admin)</h3>

<p>
Create definitions with the AIOps SLO API (admin role). Each SLO includes:
</p>

<ul>
<li><strong>Name</strong> (required)</li>
<li><strong>Service</strong> and <strong>Namespace</strong> (optional scope for default PromQL)</li>
<li><strong>Objective %</strong> (default 99.9 if omitted)</li>
<li><strong>Window (days)</strong> (default 30)</li>
<li><strong>Indicator</strong> — <code>availability</code>, <code>success_rate</code>, or <code>completion_rate</code></li>
<li><strong>PromQL</strong> (optional; default query derives from <code>http_requests_total</code> and indicator)</li>
<li><strong>Burn threshold</strong> (default 2.0) and <strong>Burn alert enabled</strong></li>
</ul>

<p>
<code>POST /api/aiops/slos</code> persists the record; <code>PUT /api/aiops/slos/{id}</code> updates it.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">4</div>

<div class="step-content">

<h3>Set time window and refresh</h3>

<p>
On the monitoring toolbar, choose <strong>24H</strong>, <strong>7D</strong>, <strong>30D</strong>, or <strong>90D</strong> (default <strong>30D</strong>). Click <strong>Refresh</strong> to reload
<code>GET /api/monitoring/slos/dashboard?window=</code>.
</p>

<p>
While loading, KPI tiles show inline skeletons—not placeholder SLO scores.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">5</div>

<div class="step-content">

<h3>Read KPIs and compliance panels</h3>

<p>
Review the KPI row (each includes trend/sparkline when data exists):
</p>

<ul>
<li><strong>Total SLOs</strong></li>
<li><strong>Healthy</strong>, <strong>At Risk</strong>, and <strong>Breaching</strong></li>
<li><strong>Error Budget Avg</strong> — average remaining budget across definitions</li>
<li><strong>Burn Alerts</strong> — SLOs over burn threshold with alerts enabled</li>
</ul>

<p>
Panels: <strong>SLO compliance overview</strong> (availability / success rate / latency series by indicator type), <strong>SLO status</strong> donut (met vs at-risk vs breached), and <strong>Error budget (all SLOs)</strong> with consumed % and burn 1h / 6h / 24h.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">6</div>

<div class="step-content">

<h3>Review service table and remediate</h3>

<p>
The <strong>Service SLOs</strong> table lists name, service, objective, current %, error budget bar, burn rates, status (<strong>Healthy</strong>, <strong>At Risk</strong>, <strong>Breaching</strong>), and last update. Operational insights appear below the table.
</p>

<p>
Refresh burn from Prometheus for one SLO: <code>POST /api/aiops/slos/{id}/evaluate</code>.
Follow <strong>Monitoring → Alerts</strong> and <strong>AIOps</strong> recommendations when burn alerts fire. Overview shows <strong>SLOs at risk</strong> with a shortcut to this page.
</p>

</div>

</div>

</div>

<div class="step-right">

<div class="project-form">

<div class="form-header">

<h2>Create SLO</h2>

</div>

<label>

Name *

<input
    type="text"
    placeholder="e.g. Payments API availability">

</label>

<label>

Service

<input
    type="text"
    placeholder="payments-api">

</label>

<label>

Objective %

<input
    type="number"
    step="0.01"
    placeholder="99.9">

</label>

<label>

Indicator

<select>
<option>availability</option>
<option>success_rate</option>
<option>completion_rate</option>
</select>

</label>

<label>

PromQL (optional)

<input
    type="text"
    placeholder="Custom SLI expression">

</label>

<label class="prom-filter-check" style="display:flex;align-items:center;gap:8px;">
<input type="checkbox" checked>
<span>Burn alert enabled</span>
</label>

<div class="form-actions">

<button class="cancel-btn" type="button">Cancel</button>

<button class="create-btn" type="button">Create</button>

</div>

<p class="go-hint" style="margin-top:12px;">
Requires <strong>Admin</strong> or <strong>Owner</strong> · calls <code>POST /api/aiops/slos</code>
</p>

</div>

</div>

</div>

---

<section class="field-reference-section">

  <h2>API and field reference</h2>

  <div class="field-reference-table-wrapper">
    <table class="field-reference-table">
      <thead>
        <tr>
          <th>Field / API</th>
          <th>Required</th>
          <th>Behavior</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td><strong>Name</strong></td>
          <td>
            <span class="required-badge yes">Yes</span>
          </td>
          <td>
            Unique label per tenant; shown in the Service SLOs table.
          </td>
        </tr>

        <tr>
          <td><strong>Objective %</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Target compliance; defaults to 99.9. Error budget ≈ <code>100 − objective</code>.
          </td>
        </tr>

        <tr>
          <td><strong>Indicator</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Drives default PromQL and compliance chart bucket (availability vs success vs latency).
          </td>
        </tr>

        <tr>
          <td><strong>PromQL</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Custom SLI; when empty, Kaptan builds a query from service/namespace and <code>http_requests_total</code>.
          </td>
        </tr>

        <tr>
          <td><strong>/monitoring/slos/dashboard</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            <code>window=24h|7d|30d|90d</code>; aggregates KPIs, compliance projection, and rows from <code>aiops_slos</code>.
          </td>
        </tr>

        <tr>
          <td><strong>evaluate</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            <code>POST /api/aiops/slos/{id}/evaluate</code> runs scalar PromQL and updates budget, burn rate, and status.
          </td>
        </tr>

        <tr>
          <td><strong>Prometheus</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Required for live burn refresh; without it, stored budget/status remain until evaluation succeeds.
          </td>
        </tr>
      </tbody>
    </table>
  </div>

</section>

## What Happens Next?

After SLOs are defined and evaluated:

- Open **Monitoring → Alerts** when burn thresholds breach and alerts are enabled.
- Correlate with **Logs** and **Traces** for latency or error-budget incidents.
- Use **Monitoring → Prometheus** to validate the PromQL behind each SLI.
- Check **Monitoring → Overview** for <strong>SLOs at risk</strong> alongside alert and stack health KPIs.
- Review <code>GET /api/aiops/slo-verification/readiness</code> before automated remediation that depends on SLO signals.
- AIOps dashboards and incident correlation consume the same SLO inventory for recommendations.

<div class="resource-grid-info">

<div class="resource-card project" id="slos-empty">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Empty">

        <h3>No SLOs defined</h3>

    </div>

    <p>
        The dashboard loads successfully but every aggregate is zero and the table shows <em>No SLOs defined yet.</em>
    </p>

    <ul>

        <li>An admin creates definitions via <code>POST /api/aiops/slos</code></li>

        <li>Insights suggest creating objectives when the metrics stack is ready</li>

        <li>Compliance and status donuts stay empty—not simulated 100% compliance</li>

    </ul>

</div>

<div class="resource-card workspace" id="slos-stale-burn">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/activity.svg' | relative_url }}"
             alt="Burn">

        <h3>Budget not updating</h3>

    </div>

    <p>
        Burn rate and budget come from Prometheus scalar queries during evaluation.
    </p>

    <h4>What to check</h4>

    <ul>

        <li>Confirm <strong>Monitoring → Prometheus</strong> is installed and reachable</li>

        <li>Run <code>POST /api/aiops/slos/{id}/evaluate</code> or fix PromQL / metric labels</li>

        <li>Ensure workloads export the metrics your indicator expects (e.g. <code>http_requests_total</code>)</li>

    </ul>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>Dashboard vs definitions</h3>

    </div>

    <p>
        The <strong>SLOs</strong> monitoring tab is a read-oriented console: KPIs, compliance overview, error-budget summary, and the service table. Definitions live in AIOps storage and are managed with the <code>/api/aiops/slos</code> APIs (admin write, all roles read/evaluate per endpoint).
    </p>

    <p>
        When historical compliance time series are unavailable, the overview chart projects current indicator averages across the selected window—use Prometheus and regular <strong>evaluate</strong> calls for up-to-date burn, and treat status pills as driven by stored burn rate vs threshold (<code>healthy</code>, <code>warning</code>, <code>at_risk</code>, <code>breached</code>).
    </p>

</div>

<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/monitoring/traces/' | relative_url }}">

← Traces

</a>

<a
class="nav-button next"
href="{{ '/kaptan/monitoring/alerts/' | relative_url }}">

Alerts →

</a>

</div>
