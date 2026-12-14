---
layout: default
title: Dashboards
parent: Monitoring
nav_order: 8
permalink: /kaptan/monitoring/dashboards/
---

<link rel="stylesheet" href="{{ '/assets/css/project-ui.css' | relative_url }}">

# <img src="{{ '/assets/icons/layers.svg' | relative_url }}" class="page-icon" alt="Dashboards"> Dashboards

Use **Monitoring → Dashboards** (<code>/monitoring/dashboards</code>) to browse **curated templates** and **tenant-saved PromQL views**, check **observability data-source health**, and jump to Prometheus, Logs, or Marketplace plugins.

<div class="prerequisite-box">

<div class="prerequisite-header">

<img src="{{ '/assets/icons/info.svg' | relative_url }}" alt="Info">

<h3>Prerequisite</h3>

</div>

<p>
You must be signed in to a Kaptan organization. Dashboard APIs require <code>kube:read</code>. Saved views persist in <code>monitoring_saved_dashboards</code>; chart previews and templates that use Prometheus need a <strong>reachable</strong> metrics plugin on the scoped cluster.
</p>

<p><strong>Who can use Dashboards:</strong></p>

<ul>
<li><strong>Owner</strong>, <strong>Admin</strong>, <strong>Member</strong>, and <strong>Viewer</strong> — open <strong>Monitoring → Dashboards</strong>, load the gallery, list saved views, and create or delete saved dashboards via API.</li>
<li><strong>Unassigned</strong> — no monitoring access until given a role.</li>
</ul>

<p>
Gallery KPIs count saved panels plus built-in templates; they do not imply live series until you preview with PromQL against a connected Prometheus. Loki/Tempo template cards may show in the gallery even when those plugins are not reachable—check the <strong>Data sources</strong> panel for honest status.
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
Sign in with your <strong>Organization ID</strong>. Pick a <strong>connected cluster</strong> in the workspace header when gallery APIs pass <code>clusterId</code>—data-source reachability and PromQL previews respect that scope.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">2</div>

<div class="step-content">

<h3>Open Dashboards</h3>

<p>Navigate to:</p>

<p><strong>Monitoring → Dashboards</strong> (<code>/monitoring/dashboards</code>)</p>

<p>
Subtitle: <em>Curated and custom dashboards for platform and service owners.</em>
Use monitoring tabs for Overview, Prometheus, Logs, Traces, SLOs, Alerts, and Applications.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">3</div>

<div class="step-content">

<h3>Set time window and refresh</h3>

<p>
On the monitoring toolbar, choose <strong>24H</strong>, <strong>7D</strong>, <strong>30D</strong>, or <strong>90D</strong> (default <strong>30D</strong>). Click <strong>Refresh</strong> to reload
<code>GET /api/monitoring/dashboards/gallery?window=</code> and the saved-dashboard list.
</p>

<p>
Loading states use skeletons—not fabricated panel counts or user activity.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">4</div>

<div class="step-content">

<h3>Read gallery KPIs</h3>

<p>
Review the KPI row when data is available:
</p>

<ul>
<li><strong>Total</strong> — saved views plus curated gallery cards.</li>
<li><strong>Saved Views</strong> — tenant-owned dashboards in PostgreSQL.</li>
<li><strong>Active Users</strong> — shown when the aggregate supplies it (often <strong>0</strong> when unknown).</li>
<li><strong>Panels</strong> — estimated chart panels (saved PromQL views + templates).</li>
<li><strong>Data Sources</strong> — count of <strong>reachable</strong> stack components (Prometheus, Loki, Tempo).</li>
<li><strong>Default range</strong> — most common saved <code>timeRange</code> (often <strong>1h</strong>).</li>
</ul>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">5</div>

<div class="step-content">

<h3>Browse gallery and recent views</h3>

<p>
The <strong>Dashboard gallery</strong> lists:
</p>

<ul>
<li><strong>Saved</strong> entries — your custom name, PromQL, optional namespace, and time range.</li>
<li><strong>Templates</strong> shipped by Kaptan — for example Cluster CPU, Cluster Memory, Pod Restarts (Prometheus), Error Logs (Loki), Trace Latency (Tempo).</li>
</ul>

<p>
<strong>Recent views</strong> shows recently updated saved dashboards (up to ten). <strong>Quick actions</strong> link to Prometheus, Logs, Grafana (Marketplace), and **Install plugins**.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">6</div>

<div class="step-content">

<h3>Save or remove custom views</h3>

<p>
Create a saved panel with the monitoring dashboards API:
</p>

<ul>
<li><code>GET /api/monitoring/dashboards</code> — list tenant saved views.</li>
<li><code>POST /api/monitoring/dashboards</code> — body: <code>name</code>, <code>promql</code>, optional <code>description</code>, <code>namespace</code>, <code>timeRange</code> (e.g. <code>1h</code>).</li>
<li><code>DELETE /api/monitoring/dashboards/{id}</code> — remove a saved view.</li>
<li><code>GET /api/monitoring/prometheus/query_range</code> — preview a saved PromQL expression (last hour, 60s step) before or after saving.</li>
</ul>

<p>
The <strong>Data sources</strong> panel lists Prometheus, Loki, and Tempo with statuses such as <strong>Connected</strong>, <strong>Installed</strong>, or <strong>Not Installed</strong>, plus operational insights below.
</p>

</div>

</div>

</div>

<div class="step-right">

<div class="project-form">

<div class="form-header">

<h2>Build a saved view</h2>

</div>

<label>

Name *

<input
    type="text"
    placeholder="Platform CPU">

</label>

<label>

Namespace

<input
    type="text"
    placeholder="Optional scope">

</label>

<label>

PromQL *

<input
    type="text"
    placeholder='sum(rate(container_cpu_usage_seconds_total{container!=""}[5m]))'>

</label>

<label>

Time range

<select>
<option>1h</option>
<option>6h</option>
<option>24h</option>
</select>

</label>

<p class="go-hint" style="margin-top:12px;">
<button type="button" class="create-btn" style="display:inline;padding:4px 10px;">Save dashboard</button>
 · <code>POST /api/monitoring/dashboards</code>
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
          <td><strong>name</strong></td>
          <td>
            <span class="required-badge yes">Yes</span>
          </td>
          <td>
            Display label in gallery and recent views; validated on create.
          </td>
        </tr>

        <tr>
          <td><strong>promql</strong></td>
          <td>
            <span class="required-badge yes">Yes</span>
          </td>
          <td>
            Single-panel PromQL; previews use <code>query_range</code> against cluster Prometheus.
          </td>
        </tr>

        <tr>
          <td><strong>namespace</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Optional scope metadata stored with the saved view.
          </td>
        </tr>

        <tr>
          <td><strong>timeRange</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Stored default for the panel (commonly <code>1h</code>); gallery KPI <strong>Default range</strong> derives from saved views.
          </td>
        </tr>

        <tr>
          <td><strong>/dashboards/gallery</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            <code>window=24h|7d|30d|90d</code>; merges saved dashboards, curated templates, data-source status, and insights.
          </td>
        </tr>

        <tr>
          <td><strong>clusterId</strong></td>
          <td>
            <span class="required-badge recommended">Recommended</span>
          </td>
          <td>
            Scopes Prometheus/Loki/Tempo reachability shown in the gallery.
          </td>
        </tr>

        <tr>
          <td><strong>Refresh</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Reloads gallery aggregate and <code>/api/monitoring/dashboards</code> list.
          </td>
        </tr>
      </tbody>
    </table>
  </div>

</section>

## What Happens Next?

After you orient on Dashboards:

- Open **Monitoring → Prometheus** for targets, rules, and ad-hoc PromQL.
- Use **Logs** and **Traces** for templates that point at Loki or Tempo.
- Pin alerting context on **Monitoring → Alerts** and error budgets on **SLOs**.
- Return to **Monitoring → Overview** for estate health and top alerting applications.
- Install or upgrade stack plugins from **Marketplace** when data sources show not installed.
- Share saved PromQL views across the team—they are tenant-scoped, not per-user secrets.

<div class="resource-grid-info">

<div class="resource-card project" id="dashboards-empty-gallery">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Empty">

        <h3>No saved views yet</h3>

    </div>

    <p>
        The gallery still shows <strong>curated templates</strong>; saved-view KPIs can be zero while templates populate <strong>Total</strong> and <strong>Panels</strong>.
    </p>

    <ul>

        <li>Post a saved dashboard with name + PromQL to add tenant panels</li>

        <li><strong>Recent views</strong> stays empty until saved dashboards exist</li>

        <li>Templates alone do not create database rows—they are built-in cards</li>

    </ul>

</div>

<div class="resource-card workspace" id="dashboards-preview-fails">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/activity.svg' | relative_url }}"
             alt="Preview">

        <h3>PromQL preview unavailable</h3>

    </div>

    <p>
        Saved metadata loads, but <code>query_range</code> fails or returns no series.
    </p>

    <h4>What to check</h4>

    <ul>

        <li>Prometheus KPI in <strong>Data sources</strong> must be <strong>Connected</strong></li>

        <li>Fix expression, labels, or namespace filter to match metrics in the cluster</li>

        <li>Use <code>GET /api/monitoring/prometheus/presets</code> for starter queries</li>

    </ul>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>Gallery vs Grafana</h3>

    </div>

    <p>
        The <strong>Dashboards</strong> tab is a Kaptan-native gallery: saved single-panel PromQL views, curated templates, and stack connectivity—not a full Grafana dashboard sync. Use <strong>Open Grafana</strong> (Marketplace) when you need the in-cluster Grafana UI.
    </p>

    <p>
        Each saved view is one PromQL chart definition. For multi-panel boards, create multiple saved entries or use Grafana; the gallery <strong>Panels</strong> KPI estimates saved views plus template cards.
    </p>

</div>

<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/monitoring/applications/' | relative_url }}">

← Applications

</a>

<a
class="nav-button next"
href="{{ '/kaptan/administration/integration-hub/' | relative_url }}">

Integration Hub →

</a>

</div>
