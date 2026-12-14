---
layout: default
nav_order: 8
parent: Optimize
title: Remediation
permalink: /kaptan/optimize/remediation/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">◈</div>
      <span class="cost-eyebrow">OPTIMIZE / FINOPS</span>
    </div>

    <h1>Remediation</h1>

    <p class="cost-hero-description">
      Track optimization actions applied to your clusters, verify outcomes,
      and measure realized and projected monthly savings — the FinOps ledger
      for Kubernetes rightsizing, scaling, and smart scheduling.
    </p>

    <div class="cost-hero-tags">
      <span>Action ledger</span>
      <span>Verification</span>
      <span>Savings rollup</span>
      <span>Recommendations &amp; schedules</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Optimize → Remediation</strong> to review
      <strong>FinOps action history</strong>, status trends, and
      <strong>monthly savings</strong> tied to applied optimizations.
      Actions are recorded when you apply recommendations, create schedules,
      run schedule dry-runs, or when the scheduling worker executes a run.
      Select a <strong>connected cluster</strong>, choose a
      <strong>time window</strong>, and use the <strong>ledger</strong>
      to filter and search individual entries.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>View remediation</h3>
          <code>Signed-in tenant user</code>
          <p>
            Browse the dashboard, ledger, verification, and savings tabs.
            Data loads from <code>GET /api/finops/actions</code>,
            <code>/savings</code>, and <code>/estimate</code> (currency).
          </p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Apply optimizations</h3>
          <code>Admin role</code>
          <p>
            Scale workloads from recommendations, create schedules, and run
            schedule dry-runs. Mutations require FinOps administration
            (<code>POST /finops/recommendations/{id}/apply</code> and related
            schedule endpoints).
          </p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why a remediation ledger?</h3>
        <p>
          FinOps only improves operations when changes are visible and
          attributable. Remediation centralizes what was attempted, whether it
          succeeded, projected monthly savings, and verification posture — without
          inventing actions when the ledger is empty or no cluster is selected.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="remediation-chrome">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>Page header and controls</h2>
        <p>Time window, refresh, ledger, and reports.</p>
      </div>
    </div>

    <p>
      The page title is <strong>Remediation</strong> with the subtitle
      <em>Optimization actions, verification, and savings ledger for Kubernetes FinOps.</em>
      When live data is available, a banner notes that trends compare the
      selected window with the previous window.
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Header actions</h3>
          <p>Adjust the analysis window and jump to related Optimize pages.</p>
        </div>
      </div>

      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>Time window</strong>
          <span>Last 24 hours, 7 days, 30 days (default), or 90 days.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Refresh</strong>
          <span>Reload actions, savings, and estimate data.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>View ledger</strong>
          <span>Open the <strong>Ledger</strong> tab for the full action table.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Open reports</strong>
          <span>Navigate to <strong>Optimize → Reports</strong> for exports.</span>
        </div>
      </div>
    </div>

    <p>
      Optional URL parameters: <code>?window=7d</code> and
      <code>?view=ledger</code> ( <code>overview</code>, <code>ledger</code>,
      <code>verification</code>, <code>savings</code> ).
      A cluster must be selected; without a registered cluster the UI shows
      an honest empty dashboard and prompts you to register one.
    </p>

  </section>

  <section class="cost-section" id="remediation-overview">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Overview tab</h2>
        <p>KPIs, trends, and charts above the action ledger.</p>
      </div>
    </div>

    <p>
      <strong>Overview</strong> combines six KPI tiles, an action trend chart,
      status mix donut, insights, verification ring, savings-by-kind bars, and
      a paginated <strong>Action ledger</strong> preview.
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>KPI row</h3>
        <p>
          Total actions, applied (with % of total), pending, failed,
          realized save (<em>/mo</em>), and projected save (<em>/mo</em>).
          Each tile includes trend vs. the prior window and a sparkline.
        </p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">⇄</span>
        <h3>Action trend</h3>
        <p>
          Stacked line chart of applied, pending, and failed actions over
          time buckets for the selected window.
        </p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">◎</span>
        <h3>Status mix</h3>
        <p>Donut of applied, pending, and failed counts in the window.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">⚑</span>
        <h3>Verification</h3>
        <p>
          Ring showing % verified; list of verified, awaiting confirm, failed
          checks, and average confirm time when available.
        </p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">▤</span>
        <h3>Savings by kind</h3>
        <p>
          Bar list of action kinds (for example scale, schedule, rightsize)
          ranked by monthly savings in the window.
        </p>
      </article>

    </div>

    <div class="cost-note">
      <strong>Optimize Overview shortcut</strong>
      <p>
        On <strong>Optimize Overview</strong>, the <strong>Recent Optimization Actions</strong>
        card lists recent ledger rows with <strong>View History →</strong> linking here.
      </p>
    </div>

  </section>

  <section class="cost-section" id="remediation-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How actions enter the ledger</h2>
        <p>From recommendations and schedules to recorded outcomes.</p>
      </div>
    </div>

    <p>
      Kaptan persists <strong>FinOps actions</strong> in PostgreSQL per tenant.
      The Remediation UI composes dashboard metrics from the latest actions and
      savings summary — it does not fabricate activity when APIs return nothing.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>Discover savings</strong>
        <p>Recommendations from live cluster cost estimates on <strong>Optimize → Recommendations</strong>.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>Apply or schedule</strong>
        <p>Admin applies scale on a Deployment, creates a smart schedule, or runs a dry-run preview.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>Record action</strong>
        <p>Ledger entry stores kind, status, workload, monthly save, dry-run flag, and detail.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Review remediation</strong>
        <p>Trends, verification, and savings tabs confirm impact; export via <strong>Reports</strong>.</p>
      </article>

    </div>

    <h3 class="cost-subheading">Common action kinds</h3>

    <div class="cost-engine-grid">
      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">RECOMMENDATIONS</span>
        </div>
        <h3><code>apply_scale</code></h3>
        <p>Scale a Deployment from a recommendation (live apply or dry-run preview).</p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">SCHEDULING</span>
        </div>
        <h3><code>create_schedule</code> · <code>schedule_run</code></h3>
        <p>
          Create schedules from recommendations; worker records real
          <code>schedule_run</code> executions. <code>schedule_dry_run</code>
          previews targets without scaling.
        </p>
      </article>
    </div>

  </section>

  <section class="cost-section" id="remediation-tabs">

    <div class="cost-section-heading">
      <span class="cost-section-number">04</span>
      <div>
        <h2>Page tabs</h2>
        <p>Four views for history, trust, and savings.</p>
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
            <td>Full dashboard: KPIs, action trend, status donut, insights, verification, savings by kind, and ledger table.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Ledger</strong></td>
            <td>Action ledger only — same table as Overview with filters and pagination.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Verification</strong></td>
            <td>Verification posture ring and insights focused on failed or pending actions.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Savings</strong></td>
            <td>Savings-by-kind chart plus link to <strong>Optimize → Reports</strong> for chargeback and exports.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>Action ledger table</h3>
      <p>
        The ledger lists up to <strong>50</strong> actions in the selected
        time window (newest first), paginated <strong>8 rows per page</strong>
        in the UI.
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
              <td>Status</td>
              <td>Applied, pending, failed, or preview; dry-runs append <code>· dry-run</code>.</td>
            </tr>
            <tr>
              <td>Kind</td>
              <td>Action type tag (for example <code>apply_scale</code>, <code>create_schedule</code>).</td>
            </tr>
            <tr>
              <td>Action</td>
              <td>Human-readable title of the optimization.</td>
            </tr>
            <tr>
              <td>Workload</td>
              <td><code>namespace/workload</code> when attributable.</td>
            </tr>
            <tr>
              <td>Save /mo</td>
              <td>Projected monthly savings in the tenant display currency.</td>
            </tr>
            <tr>
              <td>When</td>
              <td>UTC timestamp when the action was recorded.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>Ledger filters:</strong> All, Applied, Pending, Failed, and
        Dry-run — plus free-text search across title, detail, kind, namespace,
        workload, and status.
      </p>
    </div>

  </section>

  <section class="cost-section" id="remediation-capabilities">

    <div class="cost-section-heading">
      <span class="cost-section-number">05</span>
      <div>
        <h2>Remediation capabilities</h2>
        <p>Operate the ledger and drive new actions.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>What you can do</h3>

        <ul class="cost-check-list">
          <li>Compare action volume and savings across 24h, 7d, 30d, or 90d windows.</li>
          <li>Spot pending or failed actions from insights and open the ledger or verification tab.</li>
          <li>Review realized monthly save (from the savings API) vs. projected save (ledger + open recommendations).</li>
          <li>Apply a scale recommendation on a Deployment (admin) with optional dry-run.</li>
          <li>Create a smart shutdown schedule from a recommendation (admin).</li>
          <li>Run schedule dry-runs that record preview rows without mutating the cluster.</li>
          <li>Export realized and projected savings via <strong>Optimize → Reports</strong> and chargeback CSV.</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>Stored action fields</h3>
        </div>

        <ul>
          <li>Recommendation or schedule linkage IDs.</li>
          <li>Replica from/to for scale actions.</li>
          <li>Pods affected and monthly save.</li>
          <li>Status, error message, and dry-run flag.</li>
          <li>Optional metadata (schedule name, run action, target counts).</li>
        </ul>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="remediation-permissions">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>Permissions and API</h2>
        <p>Who can view vs. who can mutate FinOps state.</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Access</th>
            <th>Capability</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>Tenant user</code></td>
            <td>
              View Remediation; call <code>GET /finops/actions</code>,
              <code>GET /finops/savings</code>, and read recommendations/estimates
              used for currency and projections.
            </td>
          </tr>
          <tr>
            <td><code>Admin</code></td>
            <td>
              Apply recommendations (<code>POST /finops/recommendations/{id}/apply</code>),
              create schedules from recommendations, create/update/run schedules,
              and schedule dry-runs. Failures still write failed ledger rows.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      <strong>CLI (Enterprise):</strong>
      <code>kaptan optimize remediation list</code>,
      <code>kaptan optimize remediation approve &lt;id&gt;</code>,
      <code>kaptan optimize remediation execute &lt;id&gt; --yes</code>
      (execute is destructive and requires confirmation).
    </p>

  </section>

  <section class="cost-section" id="remediation-empty">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Empty ledger and insights</h2>
        <p>Expected behavior before optimizations run.</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>No actions in window</h3>
        <p>
          Charts show unavailable states; KPIs trend against zero; insights
          recommend visiting <strong>Optimize → Recommendations</strong> to
          apply FinOps fixes. The ledger message reads
          <em>No remediation actions recorded yet.</em>
        </p>
        <p>
          When actions exist but filters exclude them, the table shows
          <em>No actions match the current filters.</em>
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended starting point</strong>
      </div>
      <p>
        Connect a cluster, review <strong>Recommendations</strong>, apply or
        schedule at least one change (or run a dry-run), then return here to
        confirm ledger entries and savings KPIs. Use <strong>Verification</strong>
        when failed actions appear, and <strong>Reports</strong> for finance-facing
        exports.
      </p>
    </div>

  </section>

</div>

  <nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/optimize/autoscaling/' | relative_url }}">
       ← Autoscaling
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/optimize/rules-policies/' | relative_url }}">
       Rules &amp; Policies →
    </a>

  </nav>
