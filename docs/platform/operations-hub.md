---
layout: default
title: Kubernetes Operations Hub
parent: Platform
grand_parent: Kaptan
nav_order: 1
permalink: /kaptan/platform/overview/kubernetes-operations-hub/operations-hub/
---

<link rel="stylesheet" href="{{ '/assets/css/project-ui.css' | relative_url }}">

# <img src="{{ '/assets/icons/grid.svg' | relative_url }}" class="page-icon" alt="Operations Hub"> Kubernetes Operations Hub

Use the **Operations Hub** to get a unified view of your Kubernetes fleet—health, performance, security, and cost—scoped to your organization and optional cluster selection.

<div class="prerequisite-box">

<div class="prerequisite-header">

<img src="{{ '/assets/icons/info.svg' | relative_url }}" alt="Info">

<h3>Prerequisite</h3>

</div>

<p>
You must be signed in to a Kaptan organization. Live KPIs and charts require at least one <strong>connected</strong> cluster (agent online). Metrics are not fabricated when the API is unreachable.
</p>

<p><strong>Who can use the Operations Hub:</strong></p>

<ul>
<li><strong>Owner</strong>, <strong>Admin</strong>, <strong>Member</strong>, and <strong>Viewer</strong> — can open <strong>Platform → Operations Hub</strong> when they have platform access.</li>
<li><strong>Viewer</strong> — read-only; exploration links respect RBAC.</li>
<li><strong>Unassigned</strong> — cannot use the control plane until given a role.</li>
</ul>

<p>
To register clusters or change org settings, you typically need <strong>Admin</strong> or <strong>Owner</strong> (and permissions such as <code>clusters:write</code>). Contact an administrator via <strong>Administration → Users and Teams</strong> if scope selectors stay empty.
</p>

</div>

---

## Step-by-Step Guide

<div class="step-layout">

<div class="step-left">

<div class="step-item">

<div class="step-circle-ui">1</div>

<div class="step-content">

<h3>Sign in to Kaptan</h3>

<p>
Sign in with your <strong>Organization ID</strong> (8-character code at login—not the display name), then your password or SSO. After authentication, your session is scoped to that tenant.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">2</div>

<div class="step-content">

<h3>Open the Operations Hub</h3>

<p>Navigate to:</p>

<p><strong>Platform → Operations Hub</strong> (home, <code>/</code>)</p>

<p>
The page title is <strong>Kubernetes Operations Hub</strong> with the subtitle: <em>Unified view of your Kubernetes fleet—health, performance, security, and cost.</em>
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">3</div>

<div class="step-content">

<h3>Set header scope</h3>

<p>
In the top header, set filters that narrow fleet data:
</p>

<ul>
<li><strong>Organization</strong> — current tenant (read-only on the hub).</li>
<li><strong>Provider</strong> — All providers or a specific cloud (AWS, Azure, GCP, on-prem, etc.).</li>
<li><strong>Environment</strong> — All environments or a GitOps environment label attached to clusters.</li>
<li><strong>Cluster</strong> — <strong>All Clusters</strong> or one registered cluster (for example <code>kaptan-local</code>).</li>
</ul>

<p>
Only clusters with status <strong>connected</strong> can be selected for single-cluster hub scope. If you pick a disconnected cluster, Kaptan clears the selection and explains that the cluster is not connected yet.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">4</div>

<div class="step-content">

<h3>Choose a time range and refresh</h3>

<p>
On the hub toolbar, select a lookback window: <strong>1H</strong>, <strong>6H</strong>, <strong>24H</strong>, <strong>7D</strong>, or <strong>30D</strong>. Use <strong>Refresh</strong> to pull live data from the control plane and connected agents.
</p>

<p>
While data is loading, cards show inline skeletons—not placeholder production numbers.
</p>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">5</div>

<div class="step-content">

<h3>Read KPI cards</h3>

<p>
The top row of metric cards summarizes the current scope (each card links to a deeper view when data is available):
</p>

<ul>
<li><strong>Cluster</strong> (single-cluster scope) or <strong>Clusters</strong> (fleet) — connection status; for example <strong>Connected · agent online</strong>.</li>
<li><strong>Namespaces</strong> — count on the selected cluster or across the fleet.</li>
<li><strong>Workloads</strong> — total workloads with running count and trend/sparkline when live.</li>
<li><strong>Pods</strong> — running vs failed counts.</li>
<li><strong>Nodes</strong> — total and ready nodes.</li>
<li><strong>Security</strong> — compliance and vulnerability posture score when assessments exist.</li>
</ul>

</div>

</div>

<div class="step-item">

<div class="step-circle-ui">6</div>

<div class="step-content">

<h3>Review operational panels</h3>

<p>
Below the KPIs, use the dashboard panels to drill into operations:
</p>

<ul>
<li><strong>Node health</strong> or <strong>Cluster health</strong> — donut view of healthy vs degraded capacity (wording depends on fleet vs single-cluster scope).</li>
<li><strong>Resource utilization</strong> — CPU, memory, and storage gauges when telemetry is available.</li>
<li><strong>Cost and efficiency</strong> — estimated monthly spend, savings hints, link to <strong>Optimize</strong>.</li>
<li><strong>Workload distribution</strong> — Deployments, StatefulSets, and other kinds.</li>
<li><strong>Pod status</strong> — Running, pending, failed phases.</li>
<li><strong>Security overview</strong> — Critical/High/Medium/Low findings with <strong>View findings</strong> → Governance.</li>
<li><strong>AI insights</strong>, <strong>Recent events</strong>, and <strong>Compliance overview</strong> when integrations supply data.</li>
<li><strong>Cluster inventory</strong> — table of registered clusters with <strong>+ Add cluster</strong> → Fleet.</li>
</ul>

</div>

</div>

</div>

<div class="step-right">

<div class="project-form">

<div class="form-header">

<h2>Header scope</h2>

</div>

<label>

Organization

<select disabled>
<option>anantacloud</option>
</select>

</label>

<label>

Provider

<select>
<option>All providers</option>
</select>

</label>

<label>

Environment

<select>
<option>All environments</option>
</select>

</label>

<label>

Cluster

<select>
<option>kaptan-local</option>
</select>

</label>

<p class="go-hint" style="margin-top:12px;">
Time range: <strong>24H</strong> · <button type="button" class="create-btn" style="display:inline;padding:4px 10px;">Refresh</button>
</p>

</div>

</div>

</div>

---

<section class="field-reference-section">

  <h2>Scope and toolbar reference</h2>

  <div class="field-reference-table-wrapper">
    <table class="field-reference-table">
      <thead>
        <tr>
          <th>Control</th>
          <th>Required</th>
          <th>Behavior</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td><strong>Organization</strong></td>
          <td>
            <span class="required-badge yes">Yes</span>
          </td>
          <td>
            Set by login. All fleet inventory and hub APIs are tenant-scoped.
          </td>
        </tr>

        <tr>
          <td><strong>Provider</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Filters the fleet table and hub aggregates by cluster provider metadata.
          </td>
        </tr>

        <tr>
          <td><strong>Environment</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Filters clusters associated with the selected GitOps environment name(s).
          </td>
        </tr>

        <tr>
          <td><strong>Cluster</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            <strong>All Clusters</strong> for fleet-wide KPIs, or one <strong>connected</strong> cluster for node-level health and per-cluster counts.
          </td>
        </tr>

        <tr>
          <td><strong>Time range (1H–30D)</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Default <strong>24H</strong>. Affects trends and FinOps panels tied to the selected window.
          </td>
        </tr>

        <tr>
          <td><strong>Refresh</strong></td>
          <td>
            <span class="required-badge no">No</span>
          </td>
          <td>
            Re-fetches home summary, fleet inventory, utilization, vulnerabilities, and related hub sources.
          </td>
        </tr>
      </tbody>
    </table>
  </div>

</section>

## What Happens Next?

After you orient on the Operations Hub:

- Open **Platform → Fleet** to register clusters, run connection tests, manage groups, and reconcile drift.
- Use **Resources** (Explorer) for day-two Kubernetes operations on the selected cluster.
- Follow KPI links to namespaces, workloads, pods, nodes, or **Governance** for security.
- Open **Optimize** from the cost card when FinOps data is configured.
- Open **Operations Center</strong> (<code>/ops</code>) from recent events for correlated incidents.
- Launch the **AI Assistant** from the top bar for redacted, cluster-aware help.

<div class="resource-grid-info">

<div class="resource-card project" id="disconnected-clusters">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Fleet">

        <h3>Disconnected or offline clusters</h3>

    </div>

    <p>
        If every registered cluster is offline, the hub shows a <strong>fleet entry banner</strong> with a path to Fleet—not simulated workload counts.
    </p>

    <ul>

        <li>Cluster KPI shows status such as <code>disconnected</code> or <code>pending</code></li>

        <li>Single-cluster selection is blocked until status is <strong>connected</strong></li>

        <li>Restart or re-register the cluster agent and confirm kube API reachability from the control plane</li>

    </ul>

</div>

<div class="resource-card workspace" id="utilization-unavailable">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/activity.svg' | relative_url }}"
             alt="Utilization">

        <h3>Utilization or cost unavailable</h3>

    </div>

    <p>
        **Resource utilization** needs metrics (for example Prometheus/cAdvisor via marketplace or cluster telemetry). **Cost and efficiency** needs FinOps/OpenCost integration.
    </p>

    <h4>What you see</h4>

    <ul>

        <li>Inline message: connect Prometheus or cluster agents—link to <strong>Marketplace</strong></li>

        <li>Cost card may show <strong>Not available yet</strong> instead of dollar estimates</li>

        <li>KPI counts for workloads and pods still work when the cluster agent is online</li>

    </ul>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>All Clusters vs one cluster</h3>

    </div>

    <p>
        Use <strong>All Clusters</strong> for fleet health donuts, inventory totals, and disconnected counts. Select a <strong>connected</strong> cluster to align the hub with a single operations picture—matching the header filters in the UI (organization, provider, environment, cluster).
    </p>

    <p>
        Hub data is live from the control plane (<code>useKaptanClusterOverview</code> / home APIs). If you enable UI V2 in development, restart the frontend dev server after upgrades so the hub does not show a stale build.
    </p>

</div>

<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/' | relative_url }}">

← Platform overview

</a>

<a
class="nav-button next"
href="{{ '/kaptan/platform/platform/fleet/' | relative_url }}">

Fleet inventory →

</a>

</div>
