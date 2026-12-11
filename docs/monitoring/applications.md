---
layout: default
title: Applications
parent: Monitoring
nav_order: 7
permalink: /kaptan/monitoring/applications/
---

<link rel="stylesheet" href="{{ '/assets/css/workspace-ui.css' | relative_url }}">

<h1>
    <img src="{{ '/assets/icons/layers.svg' | relative_url }}"
         class="page-icon"
         alt="Applications">
    Applications
</h1>

<p class="page-description">
    Use <strong>Monitoring → Applications</strong> to view <strong>golden signals</strong> (traffic, errors, latency, CPU, memory, restarts) for <strong>PAC-registered applications</strong>, scoped to your organization and hydrated from Prometheus when reachable.
</p>

<div class="prerequisite-box">

    <div class="prerequisite-header">

        <img src="{{ '/assets/icons/info.svg' | relative_url }}"
             alt="Info">

        <h3>Prerequisites</h3>

    </div>

    <p>
        Sign in to your organization. Reading signals requires <code>kube:read</code> on <code>GET /api/monitoring/applications/signals</code>. Applications must exist in the <strong>PAC</strong> registry (<code>pac_applications</code>)—register them from <strong>Applications</strong> (<code>/applications</code>) or the Developer Portal before this page can list them.
    </p>

    <p><strong>Who can use Applications monitoring:</strong></p>

    <ul>
        <li><strong>Owner</strong>, <strong>Admin</strong>, <strong>Member</strong>, and <strong>Viewer</strong> — open <strong>Monitoring → Applications</strong> and load golden-signal summaries when authenticated with monitoring access.</li>
        <li><strong>Application owners</strong> — register or update apps on <strong>Applications</strong> (PAC APIs) so they appear in the monitoring table.</li>
        <li><strong>Unassigned</strong> — no monitoring or application inventory until given a role.</li>
    </ul>

    <p>
        Metric columns show <strong>—</strong> when Prometheus is not reachable (<code>promReachable: false</code>). Kaptan does not fabricate request rates or latency; the app row still lists name and namespace from the registry.
    </p>

</div>

<hr>

<h2>Step-by-Step Guide</h2>

<div class="step-layout">

    <div class="step-left">

        <div class="step-item">

            <div class="step-circle-ui">1</div>

            <div class="step-content">

                <h3>Register applications (if needed)</h3>

                <p>
                    Go to <strong>Applications</strong> (<code>/applications</code>) and create a PAC application (name, namespace, and definition). The Developer Portal also links <strong>Register application</strong> to the same inventory.
                </p>

                <p>
                    Monitoring lists up to <strong>50</strong> applications per tenant, ordered by recent update. Duplicate name+namespace pairs are not allowed within a tenant.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">2</div>

            <div class="step-content">

                <h3>Open Applications (monitoring)</h3>

                <p>Navigate to:</p>

                <p><strong>Monitoring → Applications</strong> (<code>/monitoring/applications</code>)</p>

                <p>
                    Page title: <strong>Applications</strong>. Subtitle: <em>Application-centric golden signals and dependency health.</em>
                    The monitoring console nav links Overview, Prometheus, Logs, Traces, SLOs, Alerts, and Dashboards.
                </p>

                <p>
                    From <strong>Monitoring → Overview</strong>, the <strong>Alerting applications</strong> panel links here when apps have correlated alerts; the <strong>Monitored applications</strong> KPI counts PAC registrations.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">3</div>

            <div class="step-content">

                <h3>Confirm Prometheus and ingress metrics</h3>

                <p>
                    Golden signals query in-cluster Prometheus: pod CPU/memory and restarts via kube/cAdvisor series; traffic, errors, and latency p95 via <strong>nginx ingress controller</strong> metrics when deployments and ingress match the application name pattern.
                </p>

                <p>
                    Check stack health on <strong>Monitoring → Prometheus</strong> or <code>GET /api/monitoring/prometheus/status</code>. Without reachability, every numeric column is <strong>—</strong>.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">4</div>

            <div class="step-content">

                <h3>Load the signals table</h3>

                <p>
                    The page calls <code>GET /api/monitoring/applications/signals</code> on load (no separate Refresh control on this view—reload the browser to refresh). Each row includes:
                </p>

                <ul>
                    <li><strong>Application</strong> and <strong>Namespace</strong></li>
                    <li><strong>Traffic</strong> — ingress request rate (req/s)</li>
                    <li><strong>Errors</strong> — 5xx ingress error rate</li>
                    <li><strong>Latency p95</strong> — ingress duration at 95th percentile (ms)</li>
                    <li><strong>CPU</strong> — aggregate container CPU (cores)</li>
                    <li><strong>Memory</strong> — working set bytes</li>
                    <li><strong>Restarts</strong> — pod restarts in the last hour</li>
                </ul>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">5</div>

            <div class="step-content">

                <h3>Drill into rollouts and dependencies</h3>

                <p>
                    Use <strong>Rollout</strong> on a row to open progressive delivery for that app (<code>/applications/{applicationId}/progressive</code>). Rollout verification can consume Prometheus gates via <code>GET /api/monitoring/prometheus/rollout-gates</code>.
                </p>

                <p>
                    For dependency topology (outside this table), open the application’s <strong>Dependency graph</strong> from the PAC app shell (<code>/applications/{id}/dependency-graph</code>). Correlate firing rules on <strong>Monitoring → Alerts</strong> and explain flows via <code>POST /api/monitoring/alerts/explain</code>.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">6</div>

            <div class="step-content">

                <h3>Empty registry</h3>

                <p>
                    If no PAC applications exist, the page shows: <em>Register applications to see golden signals.</em>
                    That is expected—not a connectivity failure.
                </p>

                <p>
                    Estate-wide alerting apps also appear on <code>GET /api/monitoring/dashboard</code> (<code>topAlertingApps</code>) when the overview aggregate is loaded from the monitoring console.
                </p>

            </div>

        </div>

    </div>

    <div class="step-right">

        <div class="project-form">

            <div class="form-header">

                <h2>Register application</h2>

            </div>

            <label>

                Application name *

                <input
                    type="text"
                    placeholder="e.g. payments-api">

            </label>

            <label>

                Namespace *

                <input
                    type="text"
                    placeholder="e.g. production">

            </label>

            <label>

                Definition / template

                <select>
                    <option>Select PAC definition</option>
                </select>

            </label>

            <div class="form-actions">

                <button class="cancel-btn" type="button">Cancel</button>

                <button class="create-btn" type="button">Create</button>

            </div>

            <p class="go-hint" style="margin-top:12px;">
                Created on <strong>Applications</strong> (<code>/applications</code>) · <code>POST /api/v1/pac/applications</code>
            </p>

        </div>

    </div>

</div>

<hr>

<h2>Field reference</h2>

| Field / signal | Required | Behavior |
|----------------|:--------:|----------|
| **PAC application** | Yes | Row source is <code>pac_applications</code>; without registration the table is empty. |
| **name + namespace** | Yes | PromQL filters use <code>deployment=~".*name.*"</code> and <code>pod=~".*name.*"</code> in the app namespace (defaults to <code>default</code> if blank). |
| **promReachable** | N/A | When false, numeric cells render <strong>—</strong>; registry metadata still shows. |
| **Traffic / Errors / Latency** | No | Need reachable Prometheus plus nginx ingress controller metrics matching the deployment filter. |
| **CPU / Memory / Restarts** | No | Need reachable Prometheus plus kube/cAdvisor series for matching pods. |
| **applications/signals** | — | Tenant-scoped list API; not the same as the UI-v2 monitoring window toolbar on other tabs. |
| **clusterId** | Recommended | Prometheus proxy for scalars respects monitoring cluster scope when set in the workspace header. |

<hr>

<h2>What Happens Next?</h2>

<p>After applications appear with live signals:</p>

<ul>
    <li>Open <strong>Rollout</strong> for canary/analysis gates tied to Prometheus.</li>
    <li>Triage <strong>Monitoring → Alerts</strong> when overview lists the app under <strong>Alerting applications</strong>.</li>
    <li>Inspect logs and traces filtered by the same namespace on <strong>Logs</strong> and <strong>Traces</strong>.</li>
    <li>Define <strong>SLOs</strong> on services that map to these application names.</li>
    <li>Manage deployments, releases, and reconciliation from the PAC app routes under <code>/applications/{id}/…</code>.</li>
    <li>Enterprise CLI: PAC commands such as application create/list against the same registry the monitoring API reads.</li>
</ul>

<div class="resource-grid-info">

<div class="resource-card workspace" id="apps-empty">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Empty">

        <h3>No registered applications</h3>

    </div>

    <p>
        The signals API returns an empty array and the UI prompts you to register applications.
    </p>

    <ul>
        <li>Create apps on <strong>Applications</strong> (<code>/applications</code>)</li>
        <li>Ensure name/namespace match workloads you expect to monitor</li>
        <li>This is not the same as “Prometheus down”—check reachability separately</li>
    </ul>

</div>

<div class="resource-card project" id="apps-metrics-dash">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/folder.svg' | relative_url }}"
             alt="Dashes">

        <h3>Rows without metrics</h3>

    </div>

    <p>
        Applications list correctly but all metric columns show <strong>—</strong>.
    </p>

    <ul>
        <li><code>promReachable</code> is false—install or fix <strong>Prometheus</strong></li>
        <li>Ingress golden signals need <code>nginx_ingress_controller_*</code> metrics and naming alignment</li>
        <li>CPU/memory need running pods matching the name filter in the declared namespace</li>
    </ul>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>Monitoring tab vs Applications page</h3>

    </div>

    <p>
        Inside the unified monitoring console, the <strong>Applications</strong> tab shows a short card with <strong>Open applications</strong> linking to this dedicated page. Golden-signal tables live here—not on the tab itself.
    </p>

    <p>
        Dependency graphs and full progressive-delivery controls live under each PAC application. Use this monitoring view for a fleet-wide signal table; use Alerts and Overview for alert correlation across apps.
    </p>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/monitoring/alerts/' | relative_url }}">
        ← Alerts
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/monitoring/dashboards/' | relative_url }}">
        Dashboards →
    </a>

</div>
