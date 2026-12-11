---
layout: default
title: Traces
parent: Monitoring
nav_order: 4
permalink: /kaptan/monitoring/traces/
---

<link rel="stylesheet" href="{{ '/assets/css/workspace-ui.css' | relative_url }}">

<h1>
    <img src="{{ '/assets/icons/activity.svg' | relative_url }}"
         class="page-icon"
         alt="Traces">
    Traces
</h1>

<p class="page-description">
    Use <strong>Monitoring → Traces</strong> to search distributed traces, inspect span waterfalls, and map service dependencies—powered by in-cluster <strong>Tempo</strong> when the tracing plugin is installed and reachable.
</p>

<div class="prerequisite-box">

    <div class="prerequisite-header">

        <img src="{{ '/assets/icons/info.svg' | relative_url }}"
             alt="Info">

        <h3>Prerequisites</h3>

    </div>

    <p>
        Sign in to your organization with <code>kube:read</code> (all monitoring API routes require it). Select a <strong>connected cluster</strong> in the workspace header so trace APIs proxy to the right Tempo instance.
    </p>

    <p><strong>Who can use Traces:</strong></p>

    <ul>
        <li><strong>Owner</strong>, <strong>Admin</strong>, <strong>Member</strong>, and <strong>Viewer</strong> — open <strong>Monitoring → Traces</strong>, load dashboards, and call Tempo proxy APIs when RBAC allows monitoring.</li>
        <li><strong>Unassigned</strong> — no monitoring access until given a tenant role.</li>
    </ul>

    <p>
        Live traces require the <strong>Tempo</strong> marketplace / cluster plugin (typical namespace <code>monitoring</code>). Workloads must export OTLP traces to Tempo; Kaptan does not invent trace volume when Tempo is offline.
    </p>

</div>

<hr>

<h2>Step-by-Step Guide</h2>

<div class="step-layout">

    <div class="step-left">

        <div class="step-item">

            <div class="step-circle-ui">1</div>

            <div class="step-content">

                <h3>Sign in and select a cluster</h3>

                <p>
                    Sign in with your <strong>Organization ID</strong>, then choose the cluster in the workspace header. Monitoring fetches append <code>clusterId</code> so Tempo status and dashboards target that estate.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">2</div>

            <div class="step-content">

                <h3>Open Traces</h3>

                <p>Navigate to:</p>

                <p><strong>Monitoring → Traces</strong> (<code>/monitoring/traces</code>)</p>

                <p>
                    Page title: <strong>Traces</strong>. Subtitle: <em>Query metrics, manage scrape targets, and explore time-series telemetry.</em> (route chrome) — the Traces tab focuses on distributed latency, errors, and dependencies.
                </p>

                <p>
                    Use the monitoring console tabs to move between Overview, Prometheus, Logs, SLOs, Alerts, Applications, and Dashboards.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">3</div>

            <div class="step-content">

                <h3>Install or verify Tempo</h3>

                <p>
                    If Tempo is not installed or reachable, the page shows a <strong>Distributed tracing</strong> banner with the server message (for example <em>Tempo is not installed. Install it from Cluster plugins…</em>) and <strong>Install Tempo</strong> → Marketplace.
                </p>

                <p>
                    Status comes from <code>GET /api/monitoring/tempo/status</code> and the aggregated
                    <code>GET /api/monitoring/traces/dashboard?window=</code>.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">4</div>

            <div class="step-content">

                <h3>Set time window and refresh</h3>

                <p>
                    On the monitoring toolbar, choose <strong>24H</strong>, <strong>7D</strong>, <strong>30D</strong>, or <strong>90D</strong> (default <strong>30D</strong>). Click <strong>Refresh</strong> to reload trace dashboard slices for the current cluster and window.
                </p>

                <p>
                    While loading, KPI tiles use skeletons—not fabricated trace counts.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">5</div>

            <div class="step-content">

                <h3>Read trace KPIs and charts</h3>

                <p>
                    When Tempo is reachable, review the KPI row (each includes trend/sparkline when data exists):
                </p>

                <ul>
                    <li><strong>Total Traces</strong> — sampled traces in the window.</li>
                    <li><strong>Errors</strong> — traces with error status.</li>
                    <li><strong>Avg Duration</strong> and <strong>P95 Duration</strong> — latency posture.</li>
                    <li><strong>Services</strong> — distinct services seen in the sample.</li>
                    <li><strong>Ingest / min</strong> — approximate ingestion rate from observed traces.</li>
                </ul>

                <p>
                    Charts: <strong>Trace volume</strong> (total vs errors), <strong>Latency</strong> (p50 / p95 / p99), and <strong>Service map</strong> (services with trace and error counts; hub service highlighted).
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">6</div>

            <div class="step-content">

                <h3>Inspect traces and waterfall</h3>

                <p>
                    In the <strong>Traces</strong> table, review Trace ID, Service, Operation, Duration, Status, Start, and Spans. The <strong>Trace details</strong> panel shows the most recent trace’s waterfall (span hierarchy, timing bars, attributes) and operational insights.
                </p>

                <p>
                    For programmatic search and legacy-style filtering, use:
                </p>

                <ul>
                    <li><code>GET /api/monitoring/tempo/traces?namespace=&amp;service=&amp;limit=</code> — last-hour Tempo search (namespace tag and service filters).</li>
                    <li><code>GET /api/monitoring/tempo/traces/{traceId}</code> — full span waterfall for one trace.</li>
                </ul>

                <p>
                    From <strong>Monitoring → Logs</strong>, namespace links can open Traces with <code>?namespace=</code> for correlated investigation.
                </p>

            </div>

        </div>

    </div>

    <div class="step-right">

        <div class="project-form">

            <div class="form-header">

                <h2>Trace search</h2>

            </div>

            <label>

                Namespace

                <input
                    type="text"
                    placeholder="Optional — e.g. production">

            </label>

            <label>

                Service

                <input
                    type="text"
                    placeholder="Optional — e.g. payments-api">

            </label>

            <label>

                Limit

                <select>
                    <option>20 (default)</option>
                    <option>40</option>
                    <option>50 (max)</option>
                </select>

            </label>

            <p class="go-hint" style="margin-top:12px;">
                Dashboard window: <strong>30D</strong> · <button type="button" class="create-btn" style="display:inline;padding:4px 10px;">Filter</button>
            </p>

        </div>

    </div>

</div>

<hr>

<h2>Field reference</h2>

| Field / API | Required | Behavior |
|-------------|:--------:|----------|
| **clusterId** (workspace header) | Recommended | Scopes Tempo status, dashboard, and trace proxies to the selected cluster. |
| **window** | No | <code>24h</code>, <code>7d</code>, <code>30d</code>, <code>90d</code> on <code>/traces/dashboard</code> for KPI trends and buckets. |
| **namespace** (Tempo search API) | No | Filters <code>/api/monitoring/tempo/traces</code> via trace tags (last hour search window on the server). |
| **service** | No | Limits search results to a service name. |
| **limit** | No | 1–50 on Tempo search; defaults to 20 when omitted or out of range. |
| **traceId** | Yes (detail) | Required on <code>/tempo/traces/{traceId}</code> for waterfall span data. |
| **Marketplace / Tempo plugin** | For live data | Without install + reachability, KPIs show <em>Not installed</em> and charts are unavailable. |

<hr>

<h2>What Happens Next?</h2>

<p>After traces are flowing:</p>

<ul>
    <li>Correlate with <strong>Monitoring → Logs</strong> (Loki) using the same namespace context.</li>
    <li>Validate SLO error budgets on <strong>Monitoring → SLOs</strong> that depend on latency or availability signals.</li>
    <li>Triage firing rules on <strong>Monitoring → Alerts</strong>; alert explain flows may link back to Traces.</li>
    <li>Return to <strong>Monitoring → Overview</strong> for Prometheus, Loki, and Tempo stack health in one place.</li>
    <li>Enterprise CLI: <code>observability status</code> reports Tempo install/reachability for the selected cluster.</li>
</ul>

<div class="resource-grid-info">

<div class="resource-card workspace" id="tempo-unreachable">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/activity.svg' | relative_url }}"
             alt="Unreachable">

        <h3>Installed but unreachable</h3>

    </div>

    <p>
        Tempo is registered in-cluster but the control plane cannot reach the query frontend (network, DNS, or workload not ready).
    </p>

    <ul>
        <li>Status message explains connectivity; charts show <em>unavailable</em> instead of synthetic traces</li>
        <li>Confirm the cluster agent and services <code>tempo</code> / <code>tempo-query-frontend</code> in the monitoring namespace</li>
        <li>Restart or upgrade the plugin from <strong>Marketplace</strong> if probes stay failing</li>
    </ul>

</div>

<div class="resource-card project" id="tempo-not-installed">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Install">

        <h3>Tempo not installed</h3>

    </div>

    <p>
        Without the tracing plugin, trace KPIs stay at zero and search APIs return empty result sets with not-installed status.
    </p>

    <ul>
        <li>Use <strong>Install Tempo</strong> on the Traces tab or install from <strong>Marketplace</strong></li>
        <li>Instrument workloads with OpenTelemetry exporters pointed at Tempo distributors</li>
        <li>Metrics-only estates still work on <strong>Prometheus</strong>; traces remain empty until ingestion is configured</li>
    </ul>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>Traces tab vs Tempo search API</h3>

    </div>

    <p>
        The <strong>Traces</strong> monitoring tab aggregates up to ~50 recent traces for KPIs, service map edges, and a default waterfall in the detail panel—honest empty states when none are returned.
    </p>

    <p>
        <code>/api/monitoring/tempo/traces</code> is ideal for namespace/service drill-down (last hour). Pair trace IDs with logs and metrics in incident response rather than relying on a single signal.
    </p>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/monitoring/logs/' | relative_url }}">
        ← Logs
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/monitoring/slos/' | relative_url }}">
        SLOs →
    </a>

</div>
