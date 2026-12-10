---
layout: default
nav_order: 5
parent: Optimize
title: Recommendations
permalink: /kaptan/optimize/recommendations/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">◈</div>
      <span class="cost-eyebrow">OPTIMIZE / RECOMMENDATIONS</span>
    </div>

    <h1>Recommendations</h1>

    <p class="cost-hero-description">
      Turn live cluster inventory and allocation into ranked rightsizing and
      scheduling opportunities—with projected monthly savings, severity, and
      a ledger of applied FinOps actions.
    </p>

    <div class="cost-hero-tags">
      <span>Rightsizing</span>
      <span>Off-hours shutdown</span>
      <span>Replica reduction</span>
      <span>Applied-action ledger</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Optimize → Recommendations</strong> (<code>/optimize/recommendations</code>).
      The dashboard loads from <code>GET /api/finops/recommendations/dashboard?window=</code> with optional
      <code>clusterId</code> from your workspace cluster filter. Use URL params
      <code>?view=opportunities</code> and <code>?window=7d</code> to deep-link tabs and time range.
      Pick a <strong>connected cluster</strong>, review KPIs on <strong>Overview</strong>, then triage the
      <strong>Opportunities</strong> table.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>Read access</h3>
          <code>Authenticated user</code>
          <p>View recommendations, savings rollups, and the action ledger when the cluster scope is connected.</p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Apply &amp; schedule</h3>
          <code>Admin</code>
          <p>Apply scale changes or create schedules from a recommendation via FinOps APIs (dry-run supported).</p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why recommendations?</h3>
        <p>
          The engine derives opportunities from real workload cost inventory—not static demo data.
          <strong>Potential save</strong> is deduped per workload; savings are
          <strong>not realized</strong> until apply or schedule actions succeed and appear in
          <strong>Recent actions</strong> and <strong>Remediation</strong>.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="recommendation-engine">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>How recommendations are built</h2>
        <p>Live FinOps estimate in, ranked rows out.</p>
      </div>
    </div>

    <p>
      For each <strong>Deployment</strong> and <strong>StatefulSet</strong> in cluster inventory, the optimizer
      evaluates shutdown eligibility, missing requests, replica counts, and (when OpenCost allocation is the cost basis)
      managed-compute premium patterns. Each row includes category, severity, monthly save, and flags such as
      <code>canSchedule</code> and <code>canScale</code>.
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Recommendation categories</h3>
          <p>Grouped on the Categories tab and Opportunities filters.</p>
        </div>
      </div>

      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>Off-hours shutdown</strong>
          <span><code>schedule_shutdown</code> — scale to zero outside business hours (Fargate/Autopilot or non-prod).</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Rightsizing</strong>
          <span><code>rightsize</code> — add CPU/memory requests for chargeback accuracy.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Reduce replicas</strong>
          <span><code>reduce_replicas</code> — lower baseline in non-critical environments.</span>
        </div>
      </div>
    </div>

    <h3 class="cost-subheading">Data sources</h3>

    <div class="cost-engine-grid">
      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">ALWAYS</span>
        </div>
        <h3>Cluster inventory</h3>
        <p>Replicas, requests, shutdown-eligible labels, and environment metadata from connected fleet clusters.</p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">WHEN AVAILABLE</span>
        </div>
        <h3>OpenCost allocation</h3>
        <p>
          Enables managed-compute premium insights when <code>costBasis=opencost_allocation</code>.
          Install OpenCost from <strong>Developer Portal → Plugins → Marketplace</strong>.
        </p>
      </article>
    </div>

    <p>
      If the cluster is disconnected, KPIs show <strong>—</strong> and insights link to
      <strong>Platform → Fleet</strong>. Refresh after deploys, label changes, or OpenCost install.
    </p>

  </section>

  <section class="cost-section" id="overview-panels">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Overview tab panels</h2>
        <p>KPIs and charts on the default view.</p>
      </div>
    </div>

    <p>
      The <strong>Overview</strong> tab is the landing view. Header actions: time window, refresh, and
      <strong>View opportunities</strong>.
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>KPI strip</h3>
        <p>Open recs, High severity, Potential save, Schedulable, Rightsizing, Applied actions—with trends and sparklines.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">☁</span>
        <h3>Applied actions trend</h3>
        <p>Line chart of applied vs failed actions per bucket for the selected window.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">⇄</span>
        <h3>Savings by category</h3>
        <p>Donut of potential savings mix (center shows projected/potential total).</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">⚑</span>
        <h3>Severity mix &amp; namespaces</h3>
        <p>High/medium/low donut plus bar list of top namespaces by savings exposure.</p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">▤</span>
        <h3>Recent actions &amp; insights</h3>
        <p>Last ledger rows (status, save, when) beside guidance cards with optional deep links.</p>
      </article>

    </div>

    <div class="cost-note">
      <strong>Optimize Overview link</strong>
      <p>
        The <strong>Optimize Overview</strong> hub surfaces top recommendations and savings KPIs; use Recommendations
        for the full filterable list and category analytics.
      </p>
    </div>

  </section>

  <section class="cost-section" id="cost-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How it works</h2>
        <p>From detection to realized savings.</p>
      </div>
    </div>

    <p>
      Recommendations refresh when FinOps reloads estimate and savings data for the scoped cluster.
      Successful applies write to <code>finops_actions</code> and feed trend charts.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>Connect cluster</strong>
        <p>Inventory and cost estimate available.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>Rank opportunities</strong>
        <p>Engine assigns severity, category, and monthly save.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>Triage in UI</strong>
        <p>Filter by high, schedulable, or rightsizing.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Apply or schedule</strong>
        <p>Admin APIs scale workloads or create Smart Scheduling profiles.</p>
      </article>

    </div>

  </section>

  <section class="cost-section" id="cost-tabs">

    <div class="cost-section-heading">
      <span class="cost-section-number">04</span>
      <div>
        <h2>Page tabs</h2>
        <p>Four views (<code>?view=</code>).</p>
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
            <td>KPI strip, applied-action trend, savings by category, severity mix, top namespaces, recent actions, and insights.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Opportunities</strong></td>
            <td>Filterable, searchable table of all open recommendations with severity, category, namespace, and save per month.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Categories</strong></td>
            <td>Category and severity donuts plus namespace exposure bar chart for savings distribution.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Insights</strong></td>
            <td>Guidance list and note that projected savings require successful apply/schedule to realize.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>Opportunities table</h3>
      <p>
        Filter chips: <strong>All</strong>, <strong>High</strong>, <strong>Schedulable</strong>, <strong>Rightsizing</strong>.
        Search matches title, namespace, workload, and category label. Pagination shows 8 rows per page.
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
              <td>Recommendation</td>
              <td>Title and detail text from the optimization engine.</td>
            </tr>
            <tr>
              <td>Severity</td>
              <td><code>high</code>, <code>medium</code>, or <code>low</code> (pill styling by severity).</td>
            </tr>
            <tr>
              <td>Category</td>
              <td>Human label (Off-hours shutdown, Rightsizing, Reduce replicas, etc.).</td>
            </tr>
            <tr>
              <td>Namespace</td>
              <td>Target Kubernetes namespace when scoped to a workload.</td>
            </tr>
            <tr>
              <td>Save / mo</td>
              <td>Projected monthly savings in dashboard currency (often USD).</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </section>

  <section class="cost-section" id="cost-capabilities">

    <div class="cost-section-heading">
      <span class="cost-section-number">05</span>
      <div>
        <h2>Remediation capabilities</h2>
        <p>Act on recommendations and track outcomes.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>What you can do</h3>

        <ul class="cost-check-list">
          <li>Compare <strong>potential save</strong> vs <strong>realized save</strong> on the dashboard payload.</li>
          <li>Apply a scale recommendation: <code>POST /api/finops/recommendations/{id}/apply</code> with optional <code>dryRun</code> (Admin).</li>
          <li>Create a schedule from a recommendation: <code>POST /api/finops/recommendations/{id}/schedule</code> (Admin).</li>
          <li>Configure ongoing off-hours profiles under <strong>Optimize → Smart Scheduling</strong>.</li>
          <li>Verify outcomes on <strong>Optimize → Remediation</strong> and in <strong>Recent actions</strong>.</li>
          <li>Cross-check workloads flagged in <strong>Resource Atlas</strong> (missing-requests, shutdown-eligible).</li>
          <li>Align labels and policies on <strong>Optimize → Rules &amp; Policies</strong> (for example compute-type labels).</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>Row metadata includes</h3>
        </div>

        <ul>
          <li>Workload kind, name, namespace, and compute type.</li>
          <li>Current replicas and suggested scale when applicable.</li>
          <li>Pods affected and monthly save estimate.</li>
          <li>Tags (off-hours, nonprod, requests, replicas).</li>
          <li><code>canScale</code> / <code>canSchedule</code> for eligible remediations.</li>
        </ul>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="cost-permissions">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>Permissions</h2>
        <p>View vs change cluster resources.</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Role / capability</th>
            <th>Access</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Authenticated tenant user</strong></td>
            <td>Read recommendations dashboard, list recommendations, and view action history for allowed cluster scope.</td>
          </tr>
          <tr>
            <td><code>kube:read</code></td>
            <td>Typical minimum to explore FinOps and cluster-linked optimization views.</td>
          </tr>
          <tr>
            <td><strong>Admin</strong></td>
            <td>Apply recommendations, schedule from recommendations, and manage FinOps schedules/profiles.</td>
          </tr>
          <tr>
            <td><code>kube:write</code></td>
            <td>Required at the cluster for scale operations initiated by FinOps apply flows.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="cost-section" id="cost-anomalies">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Action ledger &amp; trust</h2>
        <p>When savings counts are “real.”</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>Failed applies and dry runs</h3>
        <p>
          The <strong>Applied actions</strong> chart tracks <strong>Applied</strong> vs <strong>Failed</strong> buckets.
          Recent actions show status tones (success, dry-run, error). Use <strong>dryRun: true</strong> on apply
          before production changes.
        </p>
        <p>
          Projected figures on Insights are planning values until the ledger records a successful apply or an
          enabled schedule runs in the cluster.
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended starting point</strong>
      </div>
      <p>
        Connect a non-production cluster, fix <strong>missing-requests</strong> rightsizing rows, then prioritize
        <strong>High</strong> + <strong>Schedulable</strong> shutdown candidates. Dry-run one apply, enable a Smart Scheduling
        profile, and confirm the action appears in <strong>Recent actions</strong> before promoting the same pattern to production.
      </p>
    </div>

  </section>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/optimize/cost-sources/' | relative_url }}">
       ← Cost Sources
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/optimize/smart-scheduling/' | relative_url }}">
       Smart Scheduling →
    </a>

</nav>
