---
layout: default
nav_order: 10
parent: Optimize
title: Reports
permalink: /kaptan/optimize/reports/
---

<link rel="stylesheet" href="{{ '/assets/css/approvals.css' | relative_url }}">

# Reports

<div class="approval-intro">
  <p>
    Open <strong>Optimize → Reports</strong> for FinOps reporting:
    <strong>savings summaries</strong>, trend charts, namespace rollups,
    and <strong>chargeback CSV</strong> exports. Data is assembled from
    live FinOps APIs for the <strong>selected cluster</strong> — dollar
    amounts and trends stay empty until remediation actions and savings
    summaries are recorded; the UI does not fabricate metrics.
  </p>
</div>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why reports?</strong>
    <p>
      Finance and platform teams need a single place to see realized vs.
      projected optimization savings, export chargeback aligned with the
      Cost Explorer allocation model, and jump to the remediation ledger
      for auditability.
    </p>
  </div>
</div>

<section class="approval-section approval-section-request-types" markdown="1">

## Report types

The dashboard and **Exports** tab surface the following outputs:

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Type</th>
      <th>Format</th>
      <th>What it contains</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Chargeback CSV</strong></td>
      <td>CSV download</td>
      <td>
        Workload- and namespace-level monthly cost from the FinOps estimate;
        same allocation model as <strong>Cost Explorer</strong>. File name
        <code>finops-chargeback.csv</code>.
      </td>
    </tr>
    <tr>
      <td><strong>Savings views</strong></td>
      <td>In-app charts</td>
      <td>
        Realized, projected, and potential (recommendations) monthly savings;
        savings trend and mix for the selected time window.
      </td>
    </tr>
    <tr>
      <td><strong>Action ledger</strong></td>
      <td>Link to Remediation</td>
      <td>
        Full remediation history (status, workload, monthly save) on
        <strong>Optimize → Remediation</strong> (<code>?view=ledger</code>).
      </td>
    </tr>
  </tbody>
</table>

</section>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Cluster required</strong>
    <p>
      Reports load FinOps data for the active cluster selector. Without a
      registered cluster, KPIs and charts show zeros and insights prompt you
      to register a cluster or record actions in Remediation.
    </p>
  </div>
</div>

<div class="approvals-page">

  <section class="approval-section" id="using-reports">

    <div class="approval-section-heading">
      <span class="approval-section-number">01</span>
      <div>
        <h2>Using the Reports page</h2>
        <p>Savings overview, exports, and chargeback download.</p>
      </div>
    </div>

    <p>
      The Reports page subtitle is
      <em>Savings summary, chargeback exports, and FinOps reporting for Kubernetes optimization.</em>
      Optional query parameters:
      <code>?window=7d</code> (<code>24h</code>, <code>7d</code>, <code>30d</code> default,
      <code>90d</code>) and <code>?view=savings</code>
      (<code>overview</code>, <code>savings</code>, <code>chargeback</code>, <code>exports</code>).
    </p>

    <div class="approval-feature-grid">

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-purple">
          <span aria-hidden="true">▤</span>
        </div>
        <h3>Overview</h3>
        <p>
          Six KPI tiles, savings trend chart (realized vs. projected),
          savings mix donut, savings by namespace, exports preview, and insights.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-blue">
          <span aria-hidden="true">◷</span>
        </div>
        <h3>Savings tab</h3>
        <p>
          Larger savings trend and namespace bar list for the selected window.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-green">
          <span aria-hidden="true">⌕</span>
        </div>
        <h3>Chargeback &amp; exports</h3>
        <p>
          <strong>Download chargeback CSV</strong> in the header; dedicated
          <strong>Chargeback</strong> and <strong>Exports</strong> tabs for the same artifacts.
        </p>
      </article>

    </div>

    <h3 class="approval-subheading">Header actions</h3>

    <div class="approval-field-grid">
      <div><strong>Time window</strong><span>Filter UI trends and window-scoped action rollups.</span></div>
      <div><strong>Refresh</strong><span>Reload <code>/savings</code>, <code>/actions</code>, and <code>/estimate</code>.</span></div>
      <div><strong>Exports</strong><span>Jump to the Exports tab.</span></div>
      <div><strong>Download chargeback CSV</strong><span><code>GET /api/finops/chargeback/export</code> (cluster-scoped via proxy).</span></div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Live banner</strong>
        <p>
          When data loads, a banner notes that trends compare the selected
          window (for example <em>last 30 days</em>). Errors append to the banner
          without hiding the honest empty state.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="reports-kpis">

    <div class="approval-section-heading">
      <span class="approval-section-number">02</span>
      <div>
        <h2>Key metrics (Overview KPIs)</h2>
        <p>Headline numbers with trend vs. the prior window.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table">
        <thead>
          <tr>
            <th scope="col">KPI</th>
            <th scope="col">Source</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Actions Recorded</strong></td>
            <td><code>GET /finops/savings</code> <code>actionsCount</code>, or count of actions in window</td>
          </tr>
          <tr>
            <td><strong>Applied</strong></td>
            <td><code>appliedCount</code> from savings API or applied actions in window</td>
          </tr>
          <tr>
            <td><strong>Potential Save</strong></td>
            <td>Recommendation projected monthly save (<code>recommendationProjectedSave</code>)</td>
          </tr>
          <tr>
            <td><strong>Realized Save</strong></td>
            <td><code>realizedMonthlySave</code> from the remediation ledger rollup</td>
          </tr>
          <tr>
            <td><strong>Projected Save</strong></td>
            <td><code>projectedMonthlySave</code> (ledger + open recommendations)</td>
          </tr>
          <tr>
            <td><strong>Last 30d Actions</strong></td>
            <td><code>last30DaysActions</code> when provided by savings summary</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      Display currency comes from <code>GET /finops/estimate</code>
      (<code>7d</code> or <code>30d</code> range passed for estimate/savings when loading live data).
    </p>

  </section>

  <section class="approval-section" id="reports-flow">

    <div class="approval-section-heading">
      <span class="approval-section-number">03</span>
      <div>
        <h2>How reporting data flows</h2>
        <p>From cluster FinOps APIs to charts and CSV.</p>
      </div>
    </div>

    <div class="approval-flow" aria-label="Reports data flow">

      <div class="approval-flow-step">
        <span class="approval-flow-index">01</span>
        <strong>Select cluster</strong>
        <span class="approval-flow-caption">Global cluster filter</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-yellow">
        <span class="approval-flow-index">02</span>
        <strong>Fetch FinOps APIs</strong>
        <span class="approval-flow-caption">Savings, actions, estimate</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-purple">
        <span class="approval-flow-index">03</span>
        <strong>Compose dashboard</strong>
        <span class="approval-flow-caption">KPIs, breakdown, by namespace</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-green">
        <span class="approval-flow-index">04</span>
        <strong>Visualize &amp; export</strong>
        <span class="approval-flow-caption">Charts + chargeback CSV</span>
      </div>

    </div>

    <div class="approval-outcome-grid">
      <div class="approval-outcome-card approval-outcome-success">
        <strong>✓ Savings recorded</strong>
        <p>Breakdown donut and namespace bars populate from applied actions and savings API.</p>
      </div>
      <div class="approval-outcome-card approval-outcome-danger">
        <strong>! No data yet</strong>
        <p>Trends show unavailable; insights link to Remediation and Recommendations.</p>
      </div>
    </div>

    <p>
      <strong>Savings by namespace</strong> aggregates <code>monthlySave</code>
      on in-window remediation actions per namespace (top eight namespaces).
    </p>

  </section>

  <section class="approval-section" id="chargeback-csv">

    <div class="approval-section-heading">
      <span class="approval-section-number">04</span>
      <div>
        <h2>Chargeback CSV</h2>
        <p>Export workload and namespace costs for finance showback.</p>
      </div>
    </div>

    <div class="approval-pac-panel">
      <div class="approval-pac-panel-header">
        <span class="approval-pac-icon" aria-hidden="true">↻</span>
        <div>
          <h3>FinOps chargeback export</h3>
          <span class="approval-mini-label">CSV</span>
        </div>
      </div>

      <p>
        The chargeback file is generated from the current FinOps
        <strong>Estimate</strong> (live cluster inventory and cost model).
        Columns include <code>section</code>, <code>namespace</code>,
        <code>workload</code>, <code>kind</code>, <code>compute_type</code>,
        <code>replicas</code>, and <code>monthly_cost_usd</code> for workload
        rows; namespace subtotals; and a summary row with source and monthly total.
      </p>

      <motion>
      </motion>
    </div>

    <p>
      If the cluster is not connected or estimate is unavailable, the CSV
      still downloads with a minimal <code>summary</code> row indicating
      <code>unavailable</code> — the API does not invent workload lines.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Cost Explorer alignment</strong>
        <p>
          Chargeback uses the same FinOps allocation model as
          <strong>Optimize → Cost Explorer</strong>. Use Reports for export;
          use Cost Explorer for interactive exploration.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="reports-tabs">

    <div class="approval-section-heading">
      <span class="approval-section-number">05</span>
      <div>
        <h2>Page tabs</h2>
        <p>Four views for savings analysis and downloads.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table approval-status-table">
        <thead>
          <tr>
            <th scope="col">Tab</th>
            <th scope="col">Contents</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="approval-status approval-status-pending">Overview</span></td>
            <td>Full dashboard: KPIs, savings trend, mix donut, namespace bars, exports cards, insights.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-approved">Savings</span></td>
            <td>Focused savings trend chart and namespace breakdown.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-approved">Chargeback</span></td>
            <td>Explanation copy and primary <strong>Download chargeback CSV</strong> button.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-approved">Exports</span></td>
            <td>All export cards: Chargeback CSV (download) and Action ledger (open Remediation).</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Insights</strong>
        <p>
          When realized savings exist, insights highlight applied remediation.
          When potential exceeds realized, insights point to Recommendations.
          Chargeback alignment with Cost Explorer is always surfaced when data exists.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="reports-permissions">

    <div class="approval-section-heading">
      <span class="approval-section-number">06</span>
      <div>
        <h2>Who can view and export?</h2>
        <p>Authentication and related Optimize permissions.</p>
      </div>
    </div>

    <h3 class="approval-subheading">Access</h3>

    <div class="approval-permission-grid">

      <article class="approval-permission-card">
        <code>Tenant user</code>
        <p>
          View Reports, read <code>GET /finops/savings</code>,
          <code>GET /finops/actions</code>, <code>GET /finops/estimate</code>,
          and download <code>GET /finops/chargeback/export</code>.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>Admin</code>
        <p>
          Required to apply recommendations and record new remediation actions
          that ultimately populate savings KPIs (via Remediation, not on this page).
        </p>
      </article>

    </div>

    <div class="approval-permission-section">
      <h3>Related pages</h3>
      <ul class="approval-detail-list">
        <li><strong>Remediation</strong> — source of action ledger rows and realized savings</li>
        <li><strong>Recommendations</strong> — potential monthly save not yet applied</li>
        <li><strong>Cost Explorer</strong> — interactive allocation and burn (same model as chargeback)</li>
        <li><strong>Optimize Overview</strong> — links into Reports for savings reporting</li>
      </ul>
    </div>

    <aside class="approval-tip-card">
      <div class="approval-tip-heading">
        <div>
          <span class="approval-tip-eyebrow">RECOMMENDED WORKFLOW</span>
          <h3>From optimization to finance export</h3>
        </div>
      </div>

      <p>
        Apply or schedule optimizations from <strong>Recommendations</strong>,
        confirm entries on <strong>Remediation</strong>, then review realized
        and projected savings on <strong>Reports</strong> before downloading
        chargeback CSV for showback or chargeback.
      </p>

      <p>
        Use <strong>Last 30d Actions</strong> and the savings trend to verify
        activity in the reporting window matches operational expectations.
      </p>
    </aside>

  </section>

  <section class="approval-section approval-section-last" id="reports-empty">

    <div class="approval-section-heading">
      <span class="approval-section-number">07</span>
      <div>
        <h2>Empty and unavailable states</h2>
        <p>Honest reporting when FinOps data is missing.</p>
      </div>
    </div>

    <p>
      With no savings summary and no in-window actions, insights recommend
      opening Remediation. Savings trend, mix donut, and namespace charts
      display unavailable messaging for the selected window rather than
      synthetic curves.
    </p>

    <div class="approval-notification-grid">
      <div class="approval-notification-item">
        <span class="approval-notification-icon">◉</span>
        <div>
          <strong>No cluster</strong>
          <p>Empty dashboard until a cluster is registered and selected.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">✉</span>
        <div>
          <strong>No actions</strong>
          <p>Action counts at zero; ledger link still available.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">↗</span>
        <div>
          <strong>Chargeback</strong>
          <p>CSV may contain only summary when estimate is unavailable.</p>
        </div>
      </div>
    </div>

    <div class="approval-callout approval-callout-warning">
      <span class="approval-callout-symbol" aria-hidden="true">!</span>
      <div>
        <strong>Do not confuse empty reports with zero savings</strong>
        <p>
          Zero KPIs often mean data has not been collected yet, not that
          optimization failed. Record remediations or connect cost estimate
          sources, then refresh.
        </p>
      </div>
    </div>

  </section>

  <footer class="approval-page-footer">
    <span class="approval-footer-mark" aria-hidden="true">✓</span>
    <div>
      <strong>FinOps reporting with audit trail</strong>
      <p>
        Use in-app charts for operational review and chargeback CSV for
        finance handoff — always tied to the same cluster scope and FinOps APIs.
      </p>
    </div>
  </footer>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/optimize/rules-policies/' | relative_url }}">
        ← Rules &amp; Policies
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/resources/cluster/' | relative_url }}">
        Cluster Resources →
    </a>

</div>
