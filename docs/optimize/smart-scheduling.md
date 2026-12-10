---
layout: default
nav_order: 6
parent: Optimize
title: Smart Scheduling
permalink: /kaptan/optimize/smart-scheduling/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">◈</div>
      <span class="cost-eyebrow">OPTIMIZE / SMART SCHEDULING</span>
    </div>

    <h1>Smart Scheduling</h1>

    <p class="cost-hero-description">
      Automate off-hours Kubernetes scaling—scale deployments down outside business
      hours and restore them on schedule—with namespace coverage, dependency-aware
      ordering, and a ledger of successful runs and savings.
    </p>

    <div class="cost-hero-tags">
      <span>Off-hours shutdown</span>
      <span>Schedule profiles</span>
      <span>Namespace coverage</span>
      <span>FinOps worker</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Optimize → Smart Scheduling</strong> (<code>/optimize/smart-scheduling</code>).
      The dashboard loads from <code>GET /api/finops/schedules/dashboard?window=</code> with optional
      <code>clusterId</code> from your workspace cluster filter. Use
      <code>?view=schedules</code> to jump to the schedules tab. A background
      <strong>FinOps schedule worker</strong> claims due schedules from PostgreSQL and applies scale actions
      against the connected cluster.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>Read access</h3>
          <code>Authenticated user</code>
          <p>View schedules dashboard, list schedules, and inspect run history for your cluster scope.</p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Management access</h3>
          <code>Admin</code>
          <p>Create/update/delete schedules and profiles, run now, dry-run, and apply namespace plans.</p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why smart scheduling?</h3>
        <p>
          Non-production and shutdown-eligible workloads often run 24×7 by default.
          Schedules capture <strong>eligible exposure</strong> dollars from FinOps inventory and turn
          <strong>Recommendations</strong> schedulable items into recurring scale-down/up automation—without manual kubectl at night.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="schedule-profiles">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>Schedule profiles and discovery</h2>
        <p>Build dependency-aware off-hours plans per namespace.</p>
      </div>
    </div>

    <p>
      Advanced setup uses a multi-step <strong>schedule profile</strong> flow: create a profile, pick an
      eligible namespace, discover workloads, set replica targets, define operating days and shutdown/startup
      hours (timezone-aware), then review and save. Discovery and planning APIs live under
      <code>/api/finops/scheduling/...</code>.
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Wizard steps (profile builder)</h3>
          <p>End-to-end namespace scheduling workflow.</p>
        </div>
      </div>

      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>Profile &amp; namespace</strong>
          <span>Name the profile; select from eligible namespaces (protected namespaces excluded).</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Discover workloads</strong>
          <span><code>GET .../scheduling/namespaces/{namespace}/discovery</code> lists shutdown candidates.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Replicas &amp; order</strong>
          <span>Configure scale-to-zero targets and draggable shutdown/startup dependency order.</span>
        </div>
      </div>
    </div>

    <h3 class="cost-subheading">Direct schedule API</h3>

    <div class="cost-engine-grid">
      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">CRUD</span>
        </div>
        <h3>FinOps schedules</h3>
        <p>
          <code>POST /api/finops/schedules</code> creates a schedule with namespaces, UTC hours,
          shutdown days, scale target, and optional label/compute filters (Admin).
        </p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">RUN</span>
        </div>
        <h3>Run &amp; dry-run</h3>
        <p>
          <code>POST /api/finops/schedules/{id}/run</code> and
          <code>.../dry-run</code> validate impact before enabling production schedules.
        </p>
      </article>
    </div>

    <p>
      Label workloads with <code>finops.kaptan.dev/compute-type</code> (see
      <strong>Optimize → Rules &amp; Policies</strong>) so scheduling recommendations align with compute tier filters.
    </p>

  </section>

  <section class="cost-section" id="overview-panels">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Overview tab panels</h2>
        <p>Operational picture above the schedules list.</p>
      </div>
    </div>

    <p>
      Header actions: <strong>time window</strong>, <strong>Refresh</strong>, and
      <strong>Manage schedules</strong> (switches to the Schedules tab).
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>KPI strip</h3>
        <p>Schedules, Enabled, Paused, Namespaces covered, Eligible exposure, Runs in window.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">☁</span>
        <h3>Schedule runs trend</h3>
        <p>Line chart of successful vs failed runs per time bucket for the selected window.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">⇄</span>
        <h3>Enabled vs paused</h3>
        <p>Donut of enabled and disabled (paused) schedules.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">⚑</span>
        <h3>Namespace coverage</h3>
        <p>Bar list showing schedules per namespace and how many are enabled.</p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">▤</span>
        <h3>Recent runs</h3>
        <p>Ledger rows: run title, status, projected monthly save, and relative timestamp.</p>
      </article>

    </div>

    <div class="cost-note">
      <strong>From Recommendations</strong>
      <p>
        Schedulable shutdown rows on <strong>Optimize → Recommendations</strong> can seed a schedule via
        <code>POST /api/finops/recommendations/{id}/schedule</code> (Admin). Cost Explorer’s
        <strong>New schedule</strong> action deep-links here.
      </p>
    </div>

  </section>

  <section class="cost-section" id="cost-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How it works</h2>
        <p>From profile to recurring savings.</p>
      </div>
    </div>

    <p>
      Schedules persist in <code>finops_schedules</code>; profiles and namespace dependencies live in
      related FinOps tables. The in-process worker evaluates cron-like rules and records
      <code>schedule_run</code> actions in the FinOps action ledger.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>Define scope</strong>
        <p>Namespaces, hours, days, scale target.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>Dry-run</strong>
        <p>Validate replica changes before enable.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>Worker executes</strong>
        <p>Scale down/up on schedule via cluster API.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Measure runs</strong>
        <p>Success/failure trends and savings in Overview.</p>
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
            <td>KPIs, run trend, enabled vs paused donut, namespace coverage, insights, and recent runs table.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Schedules</strong></td>
            <td>All schedules (name, status, namespaces, last run) plus schedule <strong>profiles</strong> with target counts.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Coverage</strong></td>
            <td>Namespace coverage bars and enabled/paused mix focused on fleet spread.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Insights</strong></td>
            <td>Guidance when disconnected, no schedules exist, or eligible exposure is unused.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>Schedule row fields</h3>
      <p>
        Each schedule stores namespaces, optional label selectors and compute types, action/scale target,
        shutdown days, and UTC start/end hours. <strong>Last run</strong> and <strong>last error</strong> surface operator debugging hints.
      </p>

      <div class="cost-table-wrapper">
        <table class="cost-table">
          <thead>
            <tr>
              <th>Field</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>enabled</code></td>
              <td>When false, schedule is <strong>Paused</strong> and skipped by the worker.</td>
            </tr>
            <tr>
              <td><code>shutdownDays</code></td>
              <td>Weekdays when off-hours rules apply.</td>
            </tr>
            <tr>
              <td><code>startHourUtc</code> / <code>endHourUtc</code></td>
              <td>UTC window boundaries for scale-down and scale-up transitions.</td>
            </tr>
            <tr>
              <td><code>scaleTo</code></td>
              <td>Target replica count during shutdown (often <code>0</code>).</td>
            </tr>
            <tr>
              <td><code>namespaces</code></td>
              <td>One or more namespaces included in the schedule scope.</td>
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
        <h2>Scheduling capabilities</h2>
        <p>Manage automation and verify outcomes.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>What you can do</h3>

        <ul class="cost-check-list">
          <li>List schedules: <code>GET /api/finops/schedules</code>.</li>
          <li>Create, update, and delete schedules and profiles (Admin).</li>
          <li>Run on demand or dry-run before enabling overnight shutdown.</li>
          <li>Discover eligible namespaces with <code>eligibleOnly=1</code> query support.</li>
          <li>Plan namespace shutdown order with dependency metadata (<code>.../plan</code>, <code>.../dependencies</code>).</li>
          <li>Monitor successes and failures on the <strong>Schedule runs</strong> trend chart.</li>
          <li>Confirm realized changes on <strong>Optimize → Remediation</strong> and FinOps action APIs.</li>
          <li>Tune governance labels on <strong>Rules &amp; Policies</strong> for compute-type aware targeting.</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>Run ledger includes</h3>
        </div>

        <ul>
          <li>Action kind tied to schedule ID (<code>schedule_run</code>).</li>
          <li>Success vs failed status per execution.</li>
          <li>Monthly save attributed when scale-down succeeds.</li>
          <li>Timestamps for dashboard “When” columns.</li>
          <li>Linkage to originating schedule or profile name in title/detail.</li>
        </ul>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="cost-permissions">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>Permissions</h2>
        <p>Who can view vs change schedules.</p>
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
            <td>Read schedules dashboard and list schedules/runs for permitted clusters.</td>
          </tr>
          <tr>
            <td><strong>Admin</strong></td>
            <td>Create/update/delete schedules and profiles; run, dry-run, and apply plans.</td>
          </tr>
          <tr>
            <td><code>kube:write</code></td>
            <td>Required at the cluster for scale operations initiated by the FinOps worker.</td>
          </tr>
          <tr>
            <td><strong>Cluster scope</strong></td>
            <td><code>clusterId</code> on API calls limits discovery and execution to registered fleet clusters.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="cost-section" id="cost-anomalies">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Failed runs &amp; safety</h2>
        <p>Operate schedules without surprise outages.</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>Investigate failed schedule runs</h3>
        <p>
          The run trend chart splits <strong>Success</strong> and <strong>Failed</strong> per bucket.
          Inspect <code>lastError</code> on paused schedules and cross-check Recent runs status pills.
          Use <strong>dry-run</strong> after dependency or replica target changes.
        </p>
        <p>
          Protected namespaces and non-selectable discovery rows are excluded intentionally—do not force
          production namespaces into off-hours profiles without review.
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended starting point</strong>
      </div>
      <p>
        Start with one <strong>non-production namespace</strong> from Recommendations schedulable workloads.
        Dry-run, enable a single overnight window, confirm a successful run in <strong>Recent runs</strong>, then
        expand namespace coverage and compare <strong>Eligible exposure</strong> KPI movement on Cost Explorer burn reviews.
      </p>
    </div>

  </section>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/optimize/recommendations/' | relative_url }}">
       ← Recommendations
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/security/vulnerabilities/' | relative_url }}">
       Vulnerabilities →
    </a>

</nav>
