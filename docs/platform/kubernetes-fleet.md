---
layout: default
title: Fleet from UI
parent: Platform
grand_parent: Kaptan
nav_order: 2
permalink: /kaptan/platform/overview/fleet/kubernetes-fleet/
---

<link rel="stylesheet" href="{{ '/assets/css/workspace-ui.css' | relative_url }}">

<h1>
    <img src="{{ '/assets/icons/layers.svg' | relative_url }}"
         class="page-icon"
         alt="Fleet">
    Fleet from the UI
</h1>

<p class="page-description">
    Use <strong>Platform → Fleet</strong> to manage your Kubernetes fleet—inventory, health, drift, and reconciliation—and <strong>register clusters</strong> so the Operations Hub and Explorer receive live data.
</p>

<div class="prerequisite-box">

    <div class="prerequisite-header">

        <img src="{{ '/assets/icons/info.svg' | relative_url }}"
             alt="Info">

        <h3>Prerequisites</h3>

    </div>

    <p>
        Sign in with your <strong>Organization ID</strong> and ensure you can reach the control plane API. To <strong>register</strong> or <strong>unregister</strong> clusters, you need an <strong>Owner</strong> or <strong>Admin</strong> role (and permissions such as <code>clusters:write</code>).
    </p>

    <p><strong>Who can manage fleet registration:</strong></p>

    <ul>
        <li><strong>Owner</strong> and <strong>Admin</strong> — see <strong>Platform → Fleet</strong>, use <strong>Register cluster</strong>, run connection refresh, and unregister clusters.</li>
        <li><strong>Member</strong> and <strong>Viewer</strong> — the Fleet nav entry is admin-oriented; you may not see registration actions. Use <strong>Operations Hub</strong> and Explorer when RBAC allows <code>clusters:read</code> / <code>kube:read</code>.</li>
        <li><strong>Unassigned</strong> — no fleet or cluster access until given a role.</li>
    </ul>

    <p>
        For EKS/GKE/AKS registration, connect the relevant cloud integration or vault secrets first under <strong>Administration → Integrations</strong> when your provider requires it.
    </p>

    <p>
        Non-admin users see an informational banner on the Fleet page: cluster registration requires an administrator.
    </p>

</div>

<hr>

<h2>Step-by-Step Guide</h2>

<div class="step-layout">

    <div class="step-left">

        <div class="step-item">

            <div class="step-circle-ui">1</div>

            <div class="step-content">

                <h3>Sign in to Kaptan</h3>

                <p>
                    Sign in with your <strong>Organization ID</strong> (8-character code at login), then password or SSO. Fleet inventory is scoped to that tenant only.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">2</div>

            <div class="step-content">

                <h3>Open Fleet</h3>

                <p>Navigate to:</p>

                <p><strong>Platform → Fleet</strong> (<code>/clusters</code>)</p>

                <p>
                    The page title is <strong>Fleet</strong> with the subtitle: <em>Manage your Kubernetes fleet — clusters, health, drift detection, and reconciliation from one control plane.</em>
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">3</div>

            <div class="step-content">

                <h3>Review fleet KPIs and health</h3>

                <p>
                    On the Fleet dashboard, review the KPI row (live when clusters exist):
                </p>

                <ul>
                    <li><strong>Total Clusters</strong> — inventory count and how many are connected.</li>
                    <li><strong>Connected</strong> / <strong>Disconnected</strong> — connectivity share; disconnected clusters link to <strong>Needs attention</strong>.</li>
                    <li><strong>Fleet Groups</strong> — configured cluster groups (see advanced section).</li>
                    <li><strong>Active Deployments</strong> — activity in the selected time range.</li>
                    <li><strong>Fleet Health</strong> — aggregate health percentage.</li>
                </ul>

                <p>
                    Use the toolbar <strong>time range</strong> (1h–30d) and <strong>Refresh</strong> to reload fleet dashboard APIs.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">4</div>

            <div class="step-content">

                <h3>Start cluster registration</h3>

                <p>
                    Click <strong>Register cluster</strong> (toolbar or Operations Hub <strong>+ Add cluster</strong>). You are taken to:
                </p>

                <p><strong>Administration → Integrations → Cluster registration</strong> (<code>/administration/integrations/cluster-registration</code>)</p>

                <p>
                    Choose a provider hub: <strong>Amazon EKS</strong>, <strong>Google GKE</strong>, <strong>Azure AKS</strong>, or <strong>Custom</strong> (kubeconfig, bearer token, or cluster agent).
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">5</div>

            <div class="step-content">

                <h3>Fill in cluster details</h3>

                <p>In the registration form, provide:</p>

                <ul>
                    <li><strong>Cluster name</strong> (required) — unique in the organization; validated and normalized by the UI.</li>
                    <li><strong>Provider / flavor</strong> — EKS, GKE, AKS, or custom paths.</li>
                    <li><strong>Authentication</strong> — IAM role, kubeconfig from Platform Vault, cloud connection, and/or <strong>cluster agent</strong> as offered for that provider.</li>
                    <li><strong>Metadata</strong> (optional) — tier, category, team, cost center, compliance labels, fleet group, default namespaces.</li>
                </ul>

                <p>
                    Click <strong>Register cluster</strong>. While submitting, the button shows <strong>Registering…</strong>. Validation errors appear inline in the form.
                </p>

            </div>

        </div>

        <div class="step-item">

            <div class="step-circle-ui">6</div>

            <div class="step-content">

                <h3>Complete agent install and connection test</h3>

                <p>
                    For <strong>cluster agent</strong> mode, install the agent using the token and manifests shown after registration (<strong>Cluster agents</strong> table on Fleet). Run a <strong>connection test</strong> from cluster actions until status is <strong>connected</strong>.
                </p>

                <p>
                    On success, the cluster appears in Fleet inventory and can be selected on the <strong>Operations Hub</strong> header (<strong>Connected · agent online</strong>). Disconnected clusters cannot be used for single-cluster hub scope.
                </p>

            </div>

        </div>

    </div>

    <div class="step-right">

        <div class="project-form">

            <div class="form-header">

                <h2>Register cluster</h2>

            </div>

            <label>

                Provider

                <select>
                    <option>Amazon EKS</option>
                    <option>Google GKE</option>
                    <option>Azure AKS</option>
                    <option>Custom</option>
                </select>

            </label>

            <label>

                Cluster name *

                <input
                    type="text"
                    placeholder="e.g. kaptan-local">

            </label>

            <label>

                Authentication

                <select>
                    <option>Cluster agent</option>
                    <option>IAM role (EKS)</option>
                    <option>Kubeconfig (vault)</option>
                </select>

            </label>

            <label>

                Fleet group

                <select>
                    <option>Optional — select group</option>
                </select>

            </label>

            <div class="form-actions">

                <button class="cancel-btn">Cancel</button>

                <button class="create-btn">Register cluster</button>

            </div>

        </div>

    </div>

</div>

<hr>

<h2>Field reference</h2>

| Field | Required | Rules |
|-------|:--------:|-------|
| **Cluster name** | Yes | Unique per organization; normalized; shown in Fleet and Operations Hub scope selector. |
| **Provider (EKS / GKE / AKS / Custom)** | Yes | Determines auth fields and integration prerequisites. |
| **Cloud connection** | Conditional | Required for discovered EKS/GKE/AKS flows when using cloud-linked registration. |
| **Auth mode** | Yes | IAM role, kubeconfig secret, bearer token, or cluster agent—per provider support. |
| **Tier / category** | No | Metadata for FinOps and filtering (e.g. production vs non-production). |
| **Fleet group** | No | Associates the cluster with a fleet group for bulk operations and CLI <code>--group</code>. |
| **Default namespaces** | No | Comma-separated list stored as registration metadata. |

<hr>

<h2>What Happens Next?</h2>

<p>After a cluster is connected:</p>

<ul>
    <li>It appears on <strong>Platform → Fleet</strong> and in the Operations Hub <strong>Cluster inventory</strong> table.</li>
    <li>Select it on <strong>Platform → Operations Hub</strong> for per-cluster KPIs, node health, and utilization.</li>
    <li>Open the cluster detail page to define <strong>GitOps environments</strong>, run drift/reconciliation, and use Explorer.</li>
    <li>Expand <strong>Cluster inventory &amp; advanced fleet operations</strong> on Fleet for groups, bulk operations, audit trail, and agent install status.</li>
    <li>Use Enterprise CLI commands such as <code>kaptan fleet list</code>, <code>kaptan fleet health</code>, and <code>kaptan fleet groups list</code> against the same inventory.</li>
</ul>

<div class="resource-grid-info">

<div class="resource-card workspace" id="disconnected-fleet">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Disconnected">

        <h3>Disconnected clusters</h3>

    </div>

    <p>
        Clusters may show <code>disconnected</code>, <code>pending</code>, or similar until the agent or API credentials work.
    </p>

    <ul>
        <li>Fleet <strong>Needs Attention</strong> lists actionable connectivity issues</li>
        <li>Use <strong>Refresh fleet</strong> / connection refresh on the Fleet page</li>
        <li>Operations Hub does not invent metrics for offline clusters</li>
    </ul>

</div>

<div class="resource-card-workspace project" id="unregister-cluster">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/folder.svg' | relative_url }}"
             alt="Unregister">

        <h3>Unregister a cluster</h3>

    </div>

    <p>
        Removing a cluster from Fleet is permanent for that registration record.
    </p>

    <ul>
        <li>Confirm <strong>Unregister cluster</strong> from cluster inventory (admin)</li>
        <li>GitOps environments and bindings that reference the cluster may fail until re-registered</li>
        <li>Prefer fixing connectivity before unregistering production clusters</li>
    </ul>

    <p>
        <strong>Who can unregister:</strong> Organization <strong>Owner</strong> or <strong>Admin</strong>.
    </p>

</div>

</div>

<div class="tip-box">

    <div class="tip-header">

        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
             alt="Tip">

        <h3>Fleet groups and Operations Hub</h3>

    </div>

    <p>
        <strong>Fleet groups</strong> organize clusters for bulk fleet operations and intelligence filters. They complement—not replace—<strong>Projects</strong> and per-cluster <strong>GitOps environments</strong>.
    </p>

    <p>
        After registration, pick the cluster in the Operations Hub header to mirror the same scope as Fleet health panels (organization, provider, environment, cluster).
    </p>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/platform/operations-hub/' | relative_url }}">
        ← Kubernetes Operations Hub
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/platform/fleet/register-cluster-platform-as-code/' | relative_url }}">
        Register cluster using Platform as Code →
    </a>

</div>
