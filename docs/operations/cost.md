---
layout: default
nav_order: 3
parent: Developer Portal
title: GitOps
permalink: /kaptan/developer-portal/gitops/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">◈</div>
      <span class="cost-eyebrow">DEVELOPER PORTAL / GITOPS</span>
    </div>

    <h1>GitOps</h1>

    <p class="cost-hero-description">
      Manage Git repositories that continuously reconcile Kubernetes applications to your clusters.
      Track sync health, environment promotion, approval gates, and policy compliance from one control plane.
    </p>

    <div class="cost-hero-tags">
      <span>Declarative delivery</span>
      <span>Multi-environment sync</span>
      <span>Approval gates</span>
      <span>Policy enforcement</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Developer Portal → GitOps</strong> (<code>/gitops</code>) for a live tenant dashboard from
      <code>/api/gitops/dashboard</code>. Connect <strong>source control</strong>, register repositories, define
      <strong>GitOps applications</strong> bound to <strong>environments</strong> on fleet clusters, then sync with
      optional <strong>dual-control approvals</strong> and OPA / Gatekeeper / Kyverno checks before apply.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>Read access</h3>
          <code>deploy:read</code>
          <p>View GitOps overview, applications, repositories, sync history, and pending approvals.</p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Management access</h3>
          <code>deploy:write</code>
          <p>Register apps, trigger syncs, configure environments, and approve or reject sync requests when eligible.</p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why GitOps in Kaptan?</h3>
        <p>
          Git remains the source of truth while Kaptan handles reconciliation to connected clusters, records sync
          attempts, surfaces <strong>drifted</strong> applications, and enforces governance before changes land in
          production namespaces.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="register-and-apps">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>Repositories and applications</h2>
        <p>Connect Git and register workloads for continuous delivery.</p>
      </div>
    </div>

    <p>
      Use <strong>Register Repository</strong> on the GitOps header (or <code>?register=1</code> on the Applications tab)
      to browse synced repos from <strong>Administration → Integrations → Source control</strong> and create a
      GitOps application. Each app points at a repo path, branch or revision, target <strong>environment</strong>, and
      registered <strong>cluster</strong>.
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Automatic refresh on push</h3>
          <p>Webhook-driven reconciliation when Git changes land.</p>
        </div>
      </div>

      <p>
        Configure your forge to call <code>POST /api/v1/gitops/webhooks/github</code> (see <strong>Settings</strong> tab)
        so pushes trigger an immediate refresh without manual sync only.
      </p>

      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>Manual sync</strong>
          <span>Trigger sync from the application detail view.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Auto sync</strong>
          <span>Reconcile when Git revision changes (app configuration).</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Promotion</strong>
          <span>Move revisions across environments when promotion rules allow.</span>
        </div>
      </div>
    </div>

    <h3 class="cost-subheading">Delivery models</h3>

    <div class="cost-engine-grid">
      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">PLATFORM APPS</span>
        </div>
        <h3>GitOps applications</h3>
        <p>Manifests in Git reconciled to namespaces on registered clusters (bootstrap paths supported).</p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">RELATED</span>
        </div>
        <h3>PAC &amp; Pipelines</h3>
        <p>
          <strong>My applications</strong> covers PAC lifecycle; <strong>Pipelines</strong> adds workflow automation
          with approval stages—complementary to GitOps sync.
        </p>
      </article>
    </div>

    <p>
      Environments are created <strong>per cluster</strong> (not a global org list). Set approval rules, promotion order,
      and <strong>block self-approval</strong> on the environment in the <strong>Settings</strong> tab.
    </p>

  </section>

  <section class="cost-section" id="overview-panels">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Overview dashboard</h2>
        <p>KPIs and charts on the <strong>Overview</strong> tab.</p>
      </div>
    </div>

    <p>
      These panels sit on the Overview tab; other tabs deep-dive into tables and configuration.
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>KPI strip</h3>
        <p>Applications, Repositories, Sync success rate, Sync failures, Avg. sync duration, Drifted applications.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">⚑</span>
        <h3>Application status</h3>
        <p>Donut of Synced, Out of Sync, Syncing, Failed, and Unknown states.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">☁</span>
        <h3>Sync activity trend</h3>
        <p>Succeeded vs failed sync attempts over the selected time window.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">⇄</span>
        <h3>Health by cluster</h3>
        <p>Healthy applications per registered cluster with percentage health.</p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">▤</span>
        <h3>GitOps health &amp; policy compliance</h3>
        <p>Ring metrics for reconciliation health and policy posture; AI insights with links to failing apps.</p>
      </article>

    </div>

    <div class="cost-note">
      <strong>Cluster filter</strong>
      <p>
        Use the header <strong>Cluster</strong> selector (All clusters or one cluster) to narrow applications,
        events, and health rings. Combine with the <strong>time window</strong> control and <strong>Refresh</strong>.
      </p>
    </div>

  </section>

  <section class="cost-section" id="gitops-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How it works</h2>
        <p>From Git commit to reconciled cluster state.</p>
      </div>
    </div>

    <p>
      Kaptan reads desired state from Git (and environment configuration), evaluates policy, optionally waits for
      approvals, then applies manifests to the target cluster API.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>Commit in Git</strong>
        <p>Change manifests on the tracked branch or path.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>Detect &amp; plan</strong>
        <p>Webhook or manual sync builds a revision and policy report.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>Approve (if required)</strong>
        <p>Protected environments queue sync requests until approvers decide.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Reconcile</strong>
        <p>Apply to cluster; record Synced, Out of Sync, or Failed.</p>
      </article>

    </div>

  </section>

  <section class="cost-section" id="gitops-tabs">

    <div class="cost-section-heading">
      <span class="cost-section-number">04</span>
      <div>
        <h2>Page tabs</h2>
        <p>Explore GitOps views (<code>?view=</code> in the URL).</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Tab</th>
            <th>What it shows</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong class="cost-table-label">Overview</strong></td>
            <td>KPIs, status donut, sync trend, apps by environment, recent events, rings, apps table, connected repos.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Applications</strong></td>
            <td>Full application inventory, embedded app detail, create/register flows, per-app sync.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Repositories</strong></td>
            <td>Repos in use plus synced integrations with no apps yet; register new apps from here.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Sync History</strong></td>
            <td>Recorded sync attempts with revision, status, duration, and messages (filter by app).</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Policies</strong></td>
            <td>Pending <strong>approval queue</strong>, environment approval settings, links to Governance.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Events</strong></td>
            <td>Promotion and approval-related events across environments.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Settings</strong></td>
            <td>Source control, webhook docs, policy library links; per-environment approval and cluster binding.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>Applications table</h3>
      <p>
        The overview and Applications tabs list each GitOps app with repository, environment, sync status,
        health, last sync time, and revision. Status labels include <strong>Synced</strong>,
        <strong>Out of Sync</strong>, <strong>Syncing</strong>, and <strong>Failed</strong>.
      </p>

      <div class="cost-table-wrapper">
        <table class="cost-table">
          <thead>
            <tr>
              <th>Column</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Application</td>
              <td>Name and link to detail (<code>?view=applications&amp;app=&lt;id&gt;</code>).</td>
            </tr>
            <tr>
              <td>Repository / path</td>
              <td>Git remote and manifest path inside the repo.</td>
            </tr>
            <tr>
              <td>Environment</td>
              <td>GitOps environment (cluster-bound deployment target).</td>
            </tr>
            <tr>
              <td>Sync status</td>
              <td>Git desired state vs last successful reconciliation.</td>
            </tr>
            <tr>
              <td>Health</td>
              <td>Last reconciled workload health on the cluster.</td>
            </tr>
            <tr>
              <td>Revision</td>
              <td>Short Git SHA or tag last synced.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </section>

  <section class="cost-section" id="gitops-capabilities">

    <div class="cost-section-heading">
      <span class="cost-section-number">05</span>
      <div>
        <h2>GitOps capabilities</h2>
        <p>Operate delivery safely at scale.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>What you can do</h3>

        <ul class="cost-check-list">
          <li>Connect GitHub or GitLab under source-control integrations and list synced repositories.</li>
          <li>Register GitOps applications with environment and cluster targets.</li>
          <li>Trigger manual sync or rely on webhooks and auto-sync settings.</li>
          <li>Review <strong>Sync History</strong> for failures (policy blocked, cluster not connected, manifest errors).</li>
          <li>Approve or reject pending syncs on the <strong>Policies</strong> tab when you are an eligible approver.</li>
          <li>Configure environments: required approvals, N-of-M approvers, <strong>block self-approval</strong> for production.</li>
          <li>Drill into app detail for manifests, drift summary, and promotion panels.</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>Sync request detail includes</h3>
        </div>

        <ul>
          <li>Application and environment names.</li>
          <li>Requested revision and sync strategy.</li>
          <li>Policy report and whether the sync was blocked.</li>
          <li>Approval progress (dual-control / N-of-M).</li>
          <li>Drift summary when out of sync with live cluster.</li>
        </ul>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="gitops-permissions">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>Permissions</h2>
        <p>Access is controlled by platform RBAC and environment approver lists.</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Permission / rule</th>
            <th>Capability</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>deploy:read</code></td>
            <td>
              View GitOps dashboard, applications, repositories, sync history, and approval queue (read-only).
            </td>
          </tr>
          <tr>
            <td><code>deploy:write</code></td>
            <td>
              Create and update apps, trigger syncs, edit environment settings, decide approvals when assigned.
            </td>
          </tr>
          <tr>
            <td><code>policies:read</code> / <code>policies:write</code></td>
            <td>View or manage policy definitions evaluated before sync apply.</td>
          </tr>
          <tr>
            <td><strong>Environment approvers</strong></td>
            <td>Users or teams listed on the GitOps environment may approve syncs; self-approval blocked when configured.</td>
          </tr>
          <tr>
            <td><strong>Owner / Admin</strong></td>
            <td>Full platform configuration including integrations and RBAC.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="cost-section" id="drift-and-failures">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Drift and sync failures</h2>
        <p>Investigate out-of-sync apps and failed reconciliations.</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>Drifted applications KPI</h3>
        <p>
          The <strong>Drifted Applications</strong> KPI counts apps whose live cluster state does not match the
          desired Git revision. Use app detail and the Policies approval queue to inspect <strong>drift summary</strong>
          before approving a corrective sync.
        </p>
        <p>
          <strong>Sync failures</strong> increment when reconciliation errors occur (policy blocked, cluster
          disconnected, manifest parse errors). They do not always mean user-visible outages—check health rings and
          workload readiness separately.
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended starting point</strong>
      </div>
      <p>
        Connect <strong>source control</strong>, register at least one <strong>fleet cluster</strong>, create a
        non-production <strong>GitOps environment</strong>, then register your first application before enabling
        production approvals or auto-sync.
      </p>
    </div>

  </section>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/developer-portal/applications/' | relative_url }}">
       ← My Applications
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/developer-portal/pipelines/' | relative_url }}">
       Pipelines →
    </a>

</nav>

