---
layout: default
nav_order: 2
parent: Developer Portal
title: My Applications
permalink: /kaptan/developer-portal/applications/
---

<link rel="stylesheet" href="{{ '/assets/css/drift-detection.css' | relative_url }}">

<div class="drift-detection-page" markdown="1">

# My Applications

Open **Developer Portal → My applications** (`/applications`) to register, deploy, and operate **Platform as Code (PAC)** workloads on your fleet. The dashboard loads live tenant data from `/api/pac/dashboard`—application counts, deployment trends, sync posture, and runtime health.

Typical access uses platform roles with **`deploy:read`** to browse and **`deploy:write`** to create or change applications. Running governed deploys and workflows may also require **`deploy:write`**, **`workflows:run`**, and passing **policy** checks before apply.

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why My Applications?</strong>
    <p>
      Platform teams need durable application records—image, namespace, environment, and resource pack—not only raw Kubernetes objects.
      My Applications ties composition, deployments, reconciliation, and health signals so developers can see when the
      <strong>platform spec</strong> matches the cluster and when <strong>pods are actually ready</strong>.
    </p>
  </div>
</div>

## Supported application types

Applications are classified for filtering and analytics on the overview table:

| Type | Typical use |
|------|-------------|
| **Kubernetes** | Native workloads declared through PAC and applied to the cluster |
| **Container** | Container-centric specs (image, resources, probes) |
| **Helm** | Chart-driven releases managed through the application lifecycle |
| **GitOps** | Git-backed apps linked to your delivery model (see also **Developer Portal → GitOps**) |
| **Other** | Custom or mixed packs not in the primary categories |

Resource **packs** (for example `generic`) supply defaults when you click **New Application**.

## How it works

Kaptan compares **what you declared** in the PAC application spec with **what is running** on registered clusters, then surfaces sync and health separately.

<div class="drift-flow">
  <div class="drift-flow-step drift-flow-blue">
    <div class="drift-flow-icon">&lt;/&gt;</div>
    <strong>1. Platform spec</strong>
    <span>PAC application<br>Spec &amp; Values</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-flow-step drift-flow-green">
    <div class="drift-flow-icon">☁</div>
    <strong>2. Cluster state</strong>
    <span>Live workloads<br>on fleet clusters</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-flow-step drift-flow-purple">
    <div class="drift-flow-icon">⌕</div>
    <strong>3. Deploy / reconcile</strong>
    <span>Plan, policy gate,<br>apply to namespace</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-result">
    <div class="drift-result-row drift-result-ok">
      <span class="drift-result-icon">✓</span>
      <span><strong>In sync</strong><small>Spec matches inventory</small></span>
    </div>
    <div class="drift-result-row drift-result-alert">
      <span class="drift-result-icon">!</span>
      <span><strong>Out of sync</strong><small>Spec differs from cluster (pods may still run)</small></span>
    </div>
  </div>
</div>

## My Applications dashboard

The overview is a single page (not separate Operations tabs) with KPIs, charts, and a filterable application table. Use the header **time window** and **Refresh** to reload live metrics.

| Area | Purpose |
|------|---------|
| **KPI row** | Applications, Healthy, Deploying, Failed, Boosted, Release attention |
| **Application Status** | Donut of sync states (in sync, deploying, failed, out of sync, draft) |
| **Deployment Trend** | Successful vs failed deployments over the window |
| **Applications by Type** | Distribution across Kubernetes, Helm, GitOps, etc. |
| **Recent Deployments** | Latest deploy events with timestamps |
| **Resource Usage** | CPU/memory gauges and top apps by usage when telemetry exists |
| **AI Insights** | Out-of-sync, failed deploy, and boost recommendations with deep links |
| **Applications table** | Searchable inventory with type, repo, environment, sync, health, version |

The live banner summarizes tenant applications, deployments, and release attention for the selected window. Failed API loads show **Applications unavailable** with **Retry**—no fabricated counts.

---

## Applications table

The table is the operational center of My Applications.

| Column | Description |
|--------|-------------|
| **Application** | Name and display name; link to detail overview |
| **Type** | Kubernetes, Container, Helm, GitOps, or Other |
| **Repository** | Connected Git remote when configured |
| **Environment** | Target environment label (dev/stage/prod styling) |
| **Sync** | **In sync**, **Deploying**, **Failed**, **Out of sync**, or **Draft** — platform spec vs cluster inventory |
| **Health** | **Running**, **Starting**, **Not running**, etc. — live pod readiness (separate from sync) |
| **Last deployed** | Latest completed deployment start time |
| **Version** | Reported release/version when present |
| **Actions** | Open app, **Reconciliation**, **Deployments** |

**Sync ≠ Health:** An application can be **out of sync** while pods are still **running**. Use **Reconciliation** for spec drift; use health columns and monitoring for runtime issues.

### Sync and health statuses

| Sync status | Meaning |
|-------------|---------|
| **In sync** | Platform spec matches cluster inventory for this application |
| **Out of sync** | Declared spec differs from what Kaptan observes on the cluster |
| **Deploying** | A deployment run is in progress |
| **Failed** | Last deployment or sync path failed |
| **Draft** | Registered but not yet deployed |

| Health (runtime) | Meaning |
|------------------|---------|
| **Running** | Workloads report ready pods |
| **Starting** | Rollout in progress |
| **Not running / Not ready** | Pods not satisfying readiness |
| **Not deployed** | No runtime objects yet (common for drafts) |

---

## Application detail

Click an application to open `/applications/{id}` with these tabs:

| Tab | Purpose |
|-----|---------|
| **Overview** | Summary, metrics links, latest deployment |
| **Spec** | PAC application specification |
| **Values** | Helm-style values and overrides |
| **Deployments** | Run history, logs, and launch new deploys |
| **Releases** | Release metadata and promotion context |
| **Reconciliation** | Diff-style view of spec vs cluster (closest analog to “drift”) |
| **Delivery** | Progressive delivery settings |
| **Graph** | Dependency graph between related services |

The detail header polls about every **12 seconds** while the tab is visible to refresh application status.

---

<div class="drift-two-column">

<div class="drift-section">

<h2>Register an application</h2>

<p>Click <strong>New Application</strong> (or open <code>?new=1</code>) to create a PAC record (<code>deploy:write</code>).</p>

<ol>
  <li>Provide <strong>name</strong>, <strong>namespace</strong>, and workload details (image, resources, etc.).</li>
  <li>Choose a <strong>resource pack</strong> to apply opinionated defaults.</li>
  <li>Save — the app is created in <strong>Draft</strong> until you deploy.</li>
  <li>Open the app overview and start a deployment from <strong>Deployments</strong> or the launch panel.</li>
  <li>After apply, confirm **Sync** moves to <strong>In sync</strong> and **Health** reflects pod readiness.</li>
</ol>

<p>New applications redirect to <code>/applications/{id}</code> after create.</p>

<div class="drift-info-card">

<strong>Prerequisites</strong>

<p>Target cluster must be <strong>connected</strong> in Fleet. Deployments still pass the single policy enforcement gate—blocked applies do not mutate the cluster.</p>

</div>

</div>

<div class="drift-section">

<h2>Deployment outcomes</h2>

<p>Each application shows the latest sync and health separately.</p>

<div class="drift-status-card drift-success">

<strong>✓ In sync</strong>

<p>Platform inventory matches the declared spec. Health may still show **Starting** during rollouts.</p>

</div>

<div class="drift-status-card drift-failed">

<strong>! Out of sync</strong>

<p>Spec drift detected—open <strong>Reconciliation</strong> to review diffs. This does not automatically mean pods are down.</p>

</div>

<div class="drift-status-card drift-failed">

<strong>× Failed deploy</strong>

<p>The deployment run failed—check <strong>Deployments</strong> logs before reconciling. Policy blocks surface as failed or blocked runs, not silent success.</p>

</div>

</div>

</div>

<div class="drift-note">

<strong>Note:</strong> <strong>Failed</strong> sync status reflects deployment or apply failures. <strong>Out of sync</strong> means configuration drift between spec and cluster. Always check **Health** for user-facing outages.

</div>

---

<div class="drift-two-column">

<div class="drift-section">

<h2>Time window and refresh</h2>

<p>The overview header supports the same style of windows as other UI V2 dashboards (for example <strong>7d</strong> and <strong>30d</strong> via query param <code>window</code>).</p>

<div class="drift-schedule-grid">

<div class="drift-schedule-card">

<strong>7d</strong>

<span>Recent deploy activity</span>

</div>

<div class="drift-schedule-card">

<strong>30d</strong>

<span>Default steering view</span>

</div>

</div>

<p>Use **Refresh** after deploys or GitOps syncs so KPIs, trends, and **Recent Deployments** match current state.</p>

<p><strong>In-app</strong> insights appear on the overview when apps are out of sync, failed, or eligible for **boost** (HPA optimization). Configure broader notifications under <strong>Administration → Integrations</strong> (ChatOps, email) for workflow and GitOps events.</p>

</div>

<div class="drift-section">

<h2>Manage applications</h2>

<p>From the table row menu or detail tabs:</p>

<ul>
  <li><strong>Open application</strong> — Overview and operational context</li>
  <li><strong>Reconciliation</strong> — Investigate spec vs cluster differences</li>
  <li><strong>Deployments</strong> — Rerun, inspect runs, open run detail <code>/applications/{id}/deployments/{runId}</code></li>
  <li><strong>Spec / Values</strong> — Edit declared configuration before redeploy</li>
</ul>

<p>Table filters support **type**, **sync status**, **environment**, and text search with pagination.</p>

<p>Governed changes may require **GitOps environment** approvals or workflow gates when those paths are used alongside PAC—see **Pipelines** and **GitOps** for org-wide approval inboxes.</p>

</div>

</div>

<h2>Permissions</h2>

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Permission / role</th>
      <th>Capability</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>deploy:read</code></td>
      <td>View My Applications dashboard, app detail, deployments, and reconciliation</td>
    </tr>
    <tr>
      <td><code>deploy:write</code></td>
      <td>Create applications, edit spec/values, launch deployments</td>
    </tr>
    <tr>
      <td><code>workflows:run</code></td>
      <td>Trigger automation tied to application delivery workflows when configured</td>
    </tr>
    <tr>
      <td><code>policies:read</code> / <code>policies:write</code></td>
      <td>View or manage policy definitions that gate apply operations</td>
    </tr>
    <tr>
      <td><strong>Owner</strong> / <strong>Admin</strong></td>
      <td>Full platform configuration including integrations and RBAC</td>
    </tr>
    <tr>
      <td><strong>Viewer</strong></td>
      <td>Read-only access to applications and deployment history where granted</td>
    </tr>
  </tbody>
</table>

<h2>Related Developer Portal surfaces</h2>

<ul>
  <li><strong>Catalog</strong> — Marketplace packages (observability, policies) that support your apps</li>
  <li><strong>GitOps</strong> — Cluster sync from Git repositories (complementary to PAC-managed apps)</li>
  <li><strong>Pipelines</strong> — Workflow runs with approval stages</li>
  <li><strong>Monitoring → Applications</strong> — Golden signals per application where configured</li>
</ul>

<div class="drift-warning">

<strong>Important</strong>

<p><strong>Out of sync</strong> is configuration drift between PAC and the cluster—not the same as cloud IaC drift on VMs. <strong>Failed</strong> means a deployment or policy-blocked apply did not complete. Use **Reconciliation** and **Deployments** together when triaging.</p>

</div>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/developer-portal/catalog/' | relative_url }}">
        ← Catalog
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/developer-portal/gitops/' | relative_url }}">
        GitOps →
    </a>

</div>

