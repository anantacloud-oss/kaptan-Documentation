---
layout: default
title: Monitoring overview
parent: Monitoring
nav_order: 1
permalink: /kaptan/monitoring/overview/
---

<link rel="stylesheet" href="{{ '/assets/css/workspace-ui.css' | relative_url }}">

<h1>
    <img src="{{ '/assets/icons/activity.svg' | relative_url }}"
         class="page-icon"
         alt="Monitoring overview">
    Monitoring overview
</h1>

<p class="page-description">
    Use <strong>Monitoring → Overview</strong> (<code>/monitoring/overview</code>) for a single-pane view of
    <strong>alert posture</strong>, <strong>SLO health</strong>, the <strong>observability stack</strong>
    (Prometheus, Loki, Tempo), and correlated activity. Data is scoped to the cluster selected in the workspace header.
</p>

<div class="prerequisite-box">

    <div class="prerequisite-header">

        <img src="{{ '/assets/icons/info.svg' | relative_url }}"
             alt="Info">

        <h3>Prerequisites</h3>

    </div>

    <p>
        Sign in to your organization and hold <code>kube:read</code> (monitoring APIs return forbidden without it).
        Select a <strong>connected cluster</strong> in the workspace scope when you need cluster-specific plugin status and inventory.
    </p>

    <p><strong>Who can use Monitoring:</strong></p>

    <ul>
        <li><strong>Any tenant user with <code>kube:read</code></strong> — open Overview, Prometheus, Logs, Traces, SLOs, Alerts, Applications, and Dashboards.</li>
        <li><strong>Administrators</strong> — install or reconcile observability plugins from <strong>Marketplace</strong> and manage saved dashboards where create APIs apply.</li>
    </ul>

    <p>
        In-cluster <strong>Prometheus</strong>, <strong>Loki</strong>, and <strong>Tempo</strong> are optional plugins.
        Until they are installed and reachable, stack cards show honest <em>not installed</em> / unreachable states — metrics are not invented.
    </p>

    <p>
        If clusters exist but none is selected, the UI warns you to pick a cluster in the header before live observability status loads.
    </p>

</div>

<hr>

<h2>Step-by-Step Guide</h2>

<div class="step-layout">

    <div class="step-left">

        <div class="step-item">

            <div class="step-circle-ui">1</div>

            <div class="step-content">

                <h3>Sign in and set cluster scope</h3>

                <p>
                    Sign in with your organization credentials. In the workspace header, choose the cluster whose
                    observability stack you want to inspect (query param <code>clusterId</code> on monitoring APIs).
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">2</div>

            <div class="step-content">

                <h3>Open Monitoring overview</h3>

                <p>Navigate to:</p>

                <p><strong>Monitoring → Overview</strong> (<code>/monitoring/overview</code>)</p>

                <p>
                    Subtitle: <em>Unified health signals, SLO posture, and incident-oriented views across your estate.</em>
                    The monitoring console also links to Prometheus, Logs, Traces, SLOs, Alerts, Applications, and Dashboards.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">3</div>

            <div class="step-content">

                <h3>Review KPIs and charts</h3>

                <p>
                    On the Overview tab, review live tiles when data is available:
                </p>

                <ul>
                    <li><strong>Critical alerts</strong> / <strong>Warning alerts</strong> — from Prometheus evaluation (and rollup on <code>GET /monitoring/overview</code>).</li>
                    <li><strong>SLOs at risk</strong> — SLO records in <code>at_risk</code> or <code>breached</code> status.</li>
                    <li><strong>Active silences</strong> — open Alertmanager silences for the tenant.</li>
                    <li><strong>Stack health</strong> — how many of Prometheus, Loki, and Tempo are installed and reachable.</li>
                </ul>

                <p>
                    Charts include <strong>Alert trend</strong>, <strong>SLOs met</strong> ring, <strong>Resource health</strong>
                    (clusters, namespaces, pods, containers when the kube API is connected), plus
                    <strong>Alerting applications</strong>, <strong>Recent activity</strong>, and <strong>AI Insights</strong>.
                </p>

                <p>
                    Use the toolbar <strong>time range</strong> (24h–90d; default <strong>30d</strong> on the live page) and <strong>Refresh</strong>
                    to reload <code>GET /api/monitoring/dashboard?window=</code> and related slices.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">4</div>

            <div class="step-content">

                <h3>Inspect the observability stack</h3>

                <p>
                    Stack cards summarize each pillar:
                </p>

                <ul>
                    <li><strong>Prometheus</strong> — metrics and alerting → <code>/monitoring/prometheus</code></li>
                    <li><strong>Loki</strong> — log aggregation → <code>/monitoring/logs</code></li>
                    <li><strong>Tempo</strong> — distributed tracing → <code>/monitoring/traces</code></li>
                </ul>

                <p>
                    Use <strong>Install plugin</strong> or Marketplace when a component is not installed.
                    Toolbar shortcuts: <strong>Open Prometheus</strong>, <strong>Open Grafana</strong> (when configured).
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">5</div>

            <div class="step-content">

                <h3>Act on signals</h3>

                <p>
                    When critical alerts or SLOs at risk are non-zero, quick links appear to
                    <strong>Review critical alerts</strong> (<code>/monitoring/alerts</code>) and
                    <strong>Open SLOs at risk</strong> (<code>/monitoring/slos</code>).
                </p>

                <p>
                    The legacy overview layout also shows an <strong>Incident correlation</strong> timeline
                    (<code>GET /api/monitoring/timeline</code>) mixing alerts, pipeline runs, and deploy activity when sources emit events.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">6</div>

            <div class="step-content">

                <h3>Drill into other monitoring tabs</h3>

                <p>
                    Use console navigation or Overview “View all” links for deeper work: PromQL and targets,
                    LogQL search, trace waterfall, silence management, application golden signals, and saved dashboards.
                </p>

                <p>
                    Enterprise CLI: <code>observability status</code> maps to <code>GET /monitoring/overview</code> for the selected cluster.
                </p>

            </div>

        </div>

    </div>

    <div class="step-right">

        <div class="project-form">

            <div class="form-header">

                <h2>Monitoring scope</h2>

            </div>

            <label>

                Cluster

                <select>
                    <option>Connected cluster (header scope)</option>
                    <option>— Select cluster —</option>
                </select>

            </label>

            <label>

                Time window

                <select>
                    <option>30d (default)</option>
                    <option>24h</option>
                    <option>7d</option>
                    <option>90d</option>
                </select>

            </label>

            <label>

                Namespace filter (timeline)

                <input
                    type="text"
                    placeholder="Optional — for correlation timeline">

            </label>

            <div class="form-actions">

                <button class="cancel-btn">Open Grafana</button>

                <button class="create-btn">Refresh</button>

            </div>

        </div>

    </div>

</div>

<hr>

<h2>Field reference</h2>

| Field | Required | Rules |
|-------|:--------:|-------|
| **Cluster scope** | Recommended | <code>clusterId</code> query on monitoring APIs; without it, overview may be limited when multiple clusters exist. |
| **Time window** | No | <code>window=24h|7d|30d|90d</code> on dashboard endpoints; Overview tab composes KPIs for the selected window. |
| **Timeline namespace** | No | Optional filter on <code>GET /monitoring/timeline?namespace=</code>. |
| **Prometheus / Loki / Tempo** | No | Plugins must be installed in-cluster; status reflects installed, reachable, and cluster-connected flags. |
| **SLO definitions** | No | Stored per tenant; at-risk count derives from SLO status, not fabricated defaults. |

<hr>

<h2>What Happens Next?</h2>

<p>From Monitoring overview you can:</p>

<ul>
    <li>Open <strong>Prometheus</strong> for PromQL, scrape health, and alert rules.</li>
    <li>Search <strong>Logs</strong> (Loki) and <strong>Traces</strong> (Tempo) for incident triage.</li>
    <li>Manage <strong>SLOs</strong> and error budgets, and clear or create <strong>silences</strong> under Alerts.</li>
    <li>Review <strong>Applications</strong> golden signals and curated <strong>Dashboards</strong>.</li>
    <li>Return to <strong>Platform → Operations Hub</strong> or Explorer with the same cluster scope for workload changes.</li>
</ul>

<div class="resource-grid-info">

<div class="resource-card workspace" id="plugins-missing">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/activity.svg' | relative_url }}"
             alt="Stack">

        <h3>Plugins not installed</h3>

    </div>

    <p>
        Stack cards show <em>not installed</em> or unreachable when Prometheus, Loki, or Tempo is missing or down.
    </p>

    <ul>
        <li>Use <strong>Install plugin</strong> or <strong>Marketplace</strong> to deploy the chart</li>
        <li>Re-run <strong>Refresh</strong> after the workload becomes ready</li>
        <li>Charts and KPIs stay empty rather than showing synthetic telemetry</li>
    </ul>

</div>

<div class="resource-card-workspace project" id="no-cluster-scope">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/folder.svg' | relative_url }}"
             alt="Cluster">

        <h3>No cluster selected</h3>

    </div>

    <p>
        Multi-cluster tenants need an explicit header selection for cluster-scoped status.
    </p>

    <ul>
        <li>Register clusters under <strong>Platform → Fleet</strong> first if inventory is empty</li>
        <li>Pick a connected cluster before expecting live plugin reachability</li>
        <li>Correlation timeline still loads tenant-level items when signals exist</li>
    </ul>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>Overview vs Operations Hub</h3>

    </div>

    <p>
        <strong>Monitoring overview</strong> focuses on observability plugins, alerts, SLOs, and correlated timeline events.
        <strong>Operations Hub</strong> focuses on fleet KPIs, node health, and day-2 cluster operations — use both with the same cluster scope during incidents.
    </p>

    <p>
        When <strong>AI Insights</strong> cards appear, they link to remediation or deeper monitoring tabs; they complement AIOps recommendations but do not replace live alert review.
    </p>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/ai/token-policy/' | relative_url }}">
        ← Token savings
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/monitoring/prometheus/' | relative_url }}">
        Prometheus →
    </a>

</div>
