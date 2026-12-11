---
layout: default
title: Alerts
parent: Monitoring
nav_order: 6
permalink: /kaptan/monitoring/alerts/
---

<link rel="stylesheet" href="{{ '/assets/css/workspace-ui.css' | relative_url }}">

<h1>
    <img src="{{ '/assets/icons/layers.svg' | relative_url }}"
         class="page-icon"
         alt="Alerts">
    Alerts
</h1>

<p class="page-description">
    Use <strong>Monitoring → Alerts</strong> to review <strong>firing and pending Prometheus alerts</strong>, <strong>rule health</strong>, <strong>silences</strong>, and <strong>Alertmanager</strong> routing for the cluster selected in the workspace header.
</p>

<div class="prerequisite-box">

    <div class="prerequisite-header">

        <img src="{{ '/assets/icons/info.svg' | relative_url }}"
             alt="Info">

        <h3>Prerequisites</h3>

    </div>

    <p>
        Sign in to your organization. Monitoring read APIs require <code>kube:read</code>. Alert data is proxied from in-cluster <strong>Prometheus</strong> (rules and <code>/api/v1/alerts</code>); production routing uses the <strong>Alertmanager</strong> marketplace plugin when installed.
    </p>

    <p><strong>Who can do what:</strong></p>

    <ul>
        <li><strong>Owner</strong>, <strong>Admin</strong>, <strong>Member</strong>, and <strong>Viewer</strong> — open <strong>Monitoring → Alerts</strong>, load <code>/api/monitoring/alerts/dashboard</code>, and read Prometheus/Alertmanager status.</li>
        <li><strong>Users with <code>kube:namespace:write</code></strong> — create or delete platform silences, post Alertmanager silences, and save ChatOps notification routes (<code>POST /api/monitoring/silences</code>, <code>POST /api/monitoring/alertmanager/silences</code>, <code>PUT /api/monitoring/alertmanager/notifications</code>).</li>
        <li><strong>Unassigned</strong> — no monitoring access until given a tenant role.</li>
    </ul>

    <p>
        When Prometheus is unreachable, firing counts stay at zero and panels show unavailable or empty states—Kaptan does not fabricate critical alerts.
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
                    Sign in with your <strong>Organization ID</strong>. Choose a <strong>connected cluster</strong> in the workspace header so alert proxies target the correct Prometheus and Alertmanager endpoints (<code>clusterId</code> on monitoring APIs).
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">2</div>

            <div class="step-content">

                <h3>Open Alerts</h3>

                <p>Navigate to:</p>

                <p><strong>Monitoring → Alerts</strong> (<code>/monitoring/alerts</code>)</p>

                <p>
                    Page title: <strong>Alerts</strong>. Subtitle: <em>Review firing alerts, routes, and acknowledgement state.</em>
                    Use monitoring tabs for Overview, Prometheus, Logs, Traces, SLOs, Applications, and Dashboards.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">3</div>

            <div class="step-content">

                <h3>Confirm Prometheus and Alertmanager</h3>

                <p>
                    The <strong>Alertmanager</strong> KPI tile shows connection state (for example <strong>Connected</strong>, <em>Not installed</em>, or unreachable detail). Install plugins from <strong>Marketplace</strong> when status reports missing components.
                </p>

                <p>
                    Status endpoints: <code>GET /api/monitoring/prometheus/status</code>,
                    <code>GET /api/monitoring/alertmanager/status</code>.
                    Dashboard aggregate: <code>GET /api/monitoring/alerts/dashboard?window=</code>.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">4</div>

            <div class="step-content">

                <h3>Set time window and refresh</h3>

                <p>
                    On the monitoring toolbar, select <strong>24H</strong>, <strong>7D</strong>, <strong>30D</strong>, or <strong>90D</strong> (default <strong>30D</strong>). Click <strong>Refresh</strong> to reload alert dashboard data for the current scope.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">5</div>

            <div class="step-content">

                <h3>Review KPIs and charts</h3>

                <p>
                    KPI row (with trends/sparklines when data exists):
                </p>

                <ul>
                    <li><strong>Firing</strong> and <strong>Pending</strong> — active alert states from Prometheus.</li>
                    <li><strong>Active Rules</strong> and <strong>Rule Groups</strong> — alerting rule inventory.</li>
                    <li><strong>Silences</strong> — active platform and Alertmanager silences in scope.</li>
                    <li><strong>Alertmanager</strong> — install/reachability label and detail subtext.</li>
                </ul>

                <p>
                    Charts: <strong>Alert activity</strong> (firing, pending, resolved), <strong>Alerts by severity</strong> (critical / warning / info), and <strong>Alerts by source</strong>. The <strong>Firing alerts</strong> panel shows a clear <em>No firing alerts</em> state when the count is zero, plus operational insights.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">6</div>

            <div class="step-content">

                <h3>Triage rules, mute, and explain</h3>

                <p>
                    The <strong>Alert Rules</strong> table lists status, rule name, severity, group, PromQL expression, duration, and last evaluated time.
                </p>

                <p>
                    Additional APIs (also used by Prometheus console panels and automation):
                </p>


                <p>
                    Critical firing alerts can block delivery gates until resolved or silenced. <strong>Monitoring → Overview</strong> surfaces critical counts with shortcuts to this page.
                </p>

            </div>

        </div>

    </div>

    <div class="step-right">

        <div class="project-form">

            <div class="form-header">

                <h2>Create silence</h2>

            </div>

            <label>

                Alert name

                <input
                    type="text"
                    placeholder="Optional — e.g. TargetDown">

            </label>

            <label>

                Namespace

                <input
                    type="text"
                    placeholder="Optional — e.g. monitoring">

            </label>

            <label>

                Reason *

                <input
                    type="text"
                    placeholder="Maintenance window">

            </label>

            <label>

                Duration (hours)

                <select>
                    <option>4 (default)</option>
                    <option>8</option>
                    <option>24</option>
                </select>

            </label>

            <div class="form-actions">

                <button class="cancel-btn" type="button">Cancel</button>

                <button class="create-btn" type="button">Mute</button>

            </div>

            <p class="go-hint" style="margin-top:12px;">
                Requires <code>kube:namespace:write</code> · <code>POST /api/monitoring/silences</code>
            </p>

        </div>

    </div>

</div>

<hr>

<h2>Field reference</h2>

| Field / API | Required | Behavior |
|-------------|:--------:|----------|
| **clusterId** | Recommended | Scopes Prometheus/Alertmanager proxies to the selected cluster. |
| **window** | No | <code>24h|7d|30d|90d</code> on <code>/alerts/dashboard</code> for activity buckets and KPI comparisons. |
| **alertName** (silence) | Conditional | Match a specific rule; combine with namespace or use bulk <code>alerts[]</code> on create. |
| **namespace** (silence) | No | Limits silence to alerts in one namespace. |
| **reason** (silence) | Yes | Stored for audit; required on platform silence create. |
| **ttlHours** | No | Normalized mute duration (default hours applied when omitted). |
| **Alertmanager plugin** | No | Required for in-cluster silences and native notification routing. |
| **Prometheus plugin** | Yes (for live alerts) | Without reachability, firing/pending KPIs remain zero and rules may be empty. |

<hr>

<h2>What Happens Next?</h2>

<p>After triaging alerts:</p>

<ul>
    <li>Validate metrics and targets on <strong>Monitoring → Prometheus</strong>.</li>
    <li>Follow explain-panel links to <strong>Logs</strong> and <strong>Traces</strong> for correlated signals.</li>
    <li>Check <strong>Monitoring → SLOs</strong> when burn-related alerts fire.</li>
    <li>Review <code>GET /api/monitoring/timeline</code> for correlated deploy and workflow activity.</li>
    <li>Return to <strong>Monitoring → Overview</strong> for estate-wide critical/warning counts.</li>
    <li>Enterprise CLI: <code>observability status</code> reflects Prometheus and alerting stack reachability.</li>
</ul>

<div class="resource-grid-info">

<div class="resource-card workspace" id="no-firing-alerts">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Quiet">

        <h3>No firing alerts</h3>

    </div>

    <p>
        Firing KPI is <strong>0</strong> and the panel shows <em>No firing alerts</em> for the selected window.
    </p>

    <ul>
        <li>Pending rules or inactive evaluations may still appear in the Alert Rules table</li>
        <li>Confirm this matches Prometheus <code>ALERTS{alertstate="firing"}</code> for your scope</li>
        <li>Silences suppress notifications but should not inflate firing counts</li>
    </ul>

</div>

<div class="resource-card project" id="alerts-unavailable">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/folder.svg' | relative_url }}"
             alt="Unavailable">

        <h3>Prometheus or Alertmanager unavailable</h3>

    </div>

    <p>
        Plugins missing or unreachable—dashboard shows zeros, idle Alertmanager KPI, and insights to connect the stack.
    </p>

    <ul>
        <li>Install <strong>Prometheus</strong> and <strong>Alertmanager</strong> from Marketplace</li>
        <li>PromQL proxies return <code>prometheus_not_installed</code> when the metrics plugin is down</li>
        <li>Platform silences still work; Alertmanager silences need a reachable AM API</li>
    </ul>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>Console tab vs deep alert ops</h3>

    </div>

    <p>
        The <strong>Alerts</strong> monitoring tab focuses on KPIs, severity/source breakdowns, firing posture, and the rules table—honest empty states when Prometheus reports none.
    </p>

    <p>
        Use <code>/api/monitoring/prometheus/alerts</code> for live alert cards, <code>/api/monitoring/alerts/explain</code> for guided triage, and mute APIs when you need acknowledged downtime. Critical alerts can pause deploy gates until silenced or cleared; keep notification routes (<code>alertmanager/notifications</code>) updated if you rely on Slack or email for ChatOps.
    </p>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/monitoring/slos/' | relative_url }}">
        ← SLOs
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/monitoring/applications/' | relative_url }}">
        Applications →
    </a>

</div>
