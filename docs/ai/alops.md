---
layout: default
nav_order: 1
parent: Artificial Intelligence
title: AIOps
permalink: /axio/artificial-intelligence/aiops/
---

<link rel="stylesheet" href="{{ '/assets/css/approvals.css' | relative_url }}">

# AIOps

<div class="approval-intro">
  <p>
    Open <strong>Artificial Intelligence → AIOps</strong> (<code>/aiops</code>)
    for incident operations, AI-assisted insights, remediation
    <strong>recommendations</strong>, <strong>playbooks</strong>, dependency
    context, and <strong>governed autonomy</strong>. The primary UI loads a
    live dashboard from <code>GET /api/aiops/dashboard</code>; the
    <strong>Autonomy</strong> tab (and legacy
    <code>?workbench=operations|graph|autonomy</code>) opens the deeper
    operations workbench with overview APIs, entity graph, and remediation
    policies.
  </p>
</div>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why AIOps?</strong>
    <p>
      It correlates cluster signals into incidents and recommendations,
      supports root-cause analysis, and routes fixes through approval and
      verification — so autonomous remediation stays accountable. Related AI
      surfaces under the same nav group include <strong>Agents</strong>,
      <strong>Gateway</strong>, <strong>Prompts</strong>, and
      <strong>MCP Servers</strong>; cluster chat lives under
      <strong>AI Copilot</strong> (<code>/assistant</code>) in enterprise builds.
    </p>
  </div>
</div>

<section class="approval-section approval-section-request-types" markdown="1">

## Workstream types

The AIOps experience centers on four operational lanes:

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Lane</th>
      <th>When you use it</th>
      <th>Typical scope</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Incidents</strong></td>
      <td>
        Open or critical cluster issues detected from scans, correlations,
        SLO breaches, or manual creation — track through acknowledge,
        investigate, and resolve.
      </td>
      <td>Namespace, workload, severity, assignee</td>
    </tr>
    <tr>
      <td><strong>Recommendations</strong></td>
      <td>
        AI- or rules-generated remediation proposals waiting for
        <strong>approve</strong> and optional <strong>execute</strong>
        (admin-gated), with verification and rollback APIs.
      </td>
      <td>Single recommendation ID and target resource</td>
    </tr>
    <tr>
      <td><strong>Playbooks</strong></td>
      <td>
        Defined remediation workflows; run on demand and review
        <code>playbook-runs</code> for automation outcomes.
      </td>
      <td>Playbook template and run history</td>
    </tr>
    <tr>
      <td><strong>Dependency graph</strong></td>
      <td>
        Entity relationships from incidents and KOKG (Kubernetes
        operational knowledge graph) — investigation, impact radius, sync.
      </td>
      <td>Entity keys, depth, cluster context</td>
    </tr>
  </tbody>
</table>

</section>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Governed remediation</strong>
    <p>
      <code>POST /aiops/recommendations/{id}/approve</code> and
      <code>.../execute</code> require an <strong>admin</strong> role.
      Execution success is distinct from verification — check
      <code>GET .../verification</code> after apply. Remediation autonomy
      limits are configured under <strong>Autonomy</strong> via
      <code>GET/PUT /aiops/remediation/policies</code>.
    </p>
  </div>
</div>

<div class="approvals-page">

  <section class="approval-section" id="using-aiops">

    <div class="approval-section-heading">
      <span class="approval-section-number">01</span>
      <div>
        <h2>Using the AIOps page</h2>
        <p>Dashboard tabs, time window, and workbench.</p>
      </div>
    </div>

    <p>
      Page title <strong>AIOps</strong> with subtitle
      <em>Incidents, recommendations, playbooks, and governed remediation across the Kubernetes estate.</em>
      Query parameters: <code>?window=7d</code> (<code>24h</code>, <code>7d</code>,
      <code>30d</code>, <code>90d</code>) and <code>?view=incidents</code>
      (<code>overview</code>, <code>incidents</code>, <code>recommendations</code>,
      <code>playbooks</code>, <code>graph</code>, <code>autonomy</code>).
    </p>

    <div class="approval-feature-grid">

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-purple">
          <span aria-hidden="true">▤</span>
        </div>
        <h3>Overview &amp; Incidents</h3>
        <p>
          Six KPI tiles, incident trend chart (critical / warning / info),
          service health list, AI incident insights, dependency preview,
          recent RCAs, automation donut, top playbooks, and the incidents table.
          <strong>Overview</strong> and <strong>Incidents</strong> tabs render the same body.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-blue">
          <span aria-hidden="true">◷</span>
        </div>
        <h3>Recommendations &amp; playbooks</h3>
        <p>
          Dedicated tabs link into the workbench for full recommendation
          queues and playbook catalogs. Approve or execute from API or
          legacy operations panel.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-green">
          <span aria-hidden="true">⌕</span>
        </div>
        <h3>Graph &amp; autonomy</h3>
        <p>
          Full-width dependency graph; <strong>Autonomy</strong> embeds the
          workbench (operations, KOKG graph, remediation policies, L3 worker
          status, operational readiness).
        </p>
      </article>

    </div>

    <h3 class="approval-subheading">Header actions</h3>

    <div class="approval-field-grid">
      <div><strong>Time window</strong><span>Trends compare the selected window with the previous window.</span></div>
      <div><strong>Refresh</strong><span>Reload <code>/api/aiops/dashboard</code>.</span></div>
      <div><strong>Dependency graph</strong><span>Opens the <strong>Dependency graph</strong> tab.</span></div>
      <div><strong>Analyze incidents</strong><span>Opens the <strong>Incidents</strong> tab / table filters.</span></div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Incident table</strong>
        <p>
          Columns: Severity, Status, Title, Namespace, Resource, Updated.
          Filters: All, Open, Critical, Resolved — plus search. Eight rows per page with pagination.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="aiops-kpis">

    <div class="approval-section-heading">
      <span class="approval-section-number">02</span>
      <div>
        <h2>Dashboard KPIs</h2>
        <p>Headline operational metrics on Overview.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table">
        <thead>
          <tr>
            <th scope="col">KPI</th>
            <th scope="col">Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Open Incidents</strong></td>
            <td>Non-resolved incidents in scope for the window.</td>
          </tr>
          <tr>
            <td><strong>Critical</strong></td>
            <td>Incidents at critical severity.</td>
          </tr>
          <tr>
            <td><strong>Pending Recs</strong></td>
            <td>Remediation recommendations awaiting decision.</td>
          </tr>
          <tr>
            <td><strong>Autonomous Actions</strong></td>
            <td>Completed or in-flight autonomous remediation activity.</td>
          </tr>
          <tr>
            <td><strong>SLOs at Risk</strong></td>
            <td>SLO evaluations in warning or at-risk state.</td>
          </tr>
          <tr>
            <td><strong>Service Health</strong></td>
            <td>Aggregate health percentage across tracked services.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="approval-section" id="incident-lifecycle">

    <div class="approval-section-heading">
      <span class="approval-section-number">03</span>
      <div>
        <h2>How incident operations work</h2>
        <p>From detection through analysis and resolution.</p>
      </div>
    </div>

    <div class="approval-flow" aria-label="AIOps incident flow">

      <div class="approval-flow-step">
        <span class="approval-flow-index">01</span>
        <strong>Signal detected</strong>
        <span class="approval-flow-caption">Scan, SLO, or correlate</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-yellow">
        <span class="approval-flow-index">02</span>
        <strong>Incident created</strong>
        <span class="approval-flow-caption">Listed on dashboard</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-purple">
        <span class="approval-flow-index">03</span>
        <strong>Investigate</strong>
        <span class="approval-flow-caption">Acknowledge, assign, analyze</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-green">
        <span class="approval-flow-index">04</span>
        <strong>Remediate</strong>
        <span class="approval-flow-caption">Recommendation or playbook</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-blue">
        <span class="approval-flow-index">05</span>
        <strong>Resolve &amp; verify</strong>
        <span class="approval-flow-caption">Status + verification APIs</span>
      </div>

    </div>




    <div class="approval-outcome-grid">
      <div class="approval-outcome-card approval-outcome-success">
        <strong>✓ Resolved</strong>
        <p>Incident closed; drops out of Open filter.</p>
      </div>
      <div class="approval-outcome-card approval-outcome-danger">
        <strong>! Critical open</strong>
        <p>Surfaces in KPIs, trend chart, and Critical filter.</p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="recommendation-approvals">

    <div class="approval-section-heading">
      <span class="approval-section-number">04</span>
      <div>
        <h2>Recommendation approve &amp; execute</h2>
        <p>Human gates before cluster mutations.</p>
      </div>
    </div>

    <div class="approval-pac-panel">
      <div class="approval-pac-panel-header">
        <span class="approval-pac-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Remediation decision</h3>
          <span class="approval-mini-label">ADMIN</span>
        </div>
      </div>

      <p>
        List recommendations with <code>GET /aiops/recommendations</code>.
        Approve with optional immediate execute flag; execute applies an
        approved proposal. Additional paths: verification, rollback,
        dismiss, L3 eligibility, recovery plan/execute.
      </p>

      <div class="approval-outcome-grid">
        <div class="approval-outcome-card approval-outcome-success">
          <strong>✓ Approve</strong>
          <p>Records approver; may chain to execute when requested.</p>
        </div>
        <div class="approval-outcome-card approval-outcome-danger">
          <strong>✕ Dismiss / rollback</strong>
          <p>Close or revert when policies allow.</p>
        </div>
      </div>
    </div>

    <p>
      CLI (enterprise): <code>kaptan ai remediation list</code>,
      <code>kaptan ai remediation approve &lt;id&gt;</code>,
      <code>kaptan ai remediation execute &lt;id&gt; --yes</code>
      — verification is reported separately from execution.
    </p>

  </section>

  <section class="approval-section" id="incident-states">

    <div class="approval-section-heading">
      <span class="approval-section-number">05</span>
      <div>
        <h2>Incident and RCA status</h2>
        <p>Labels shown in the UI and API.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table approval-status-table">
        <thead>
          <tr>
            <th scope="col">Status</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="approval-status approval-status-pending">Open</span></td>
            <td>Active incident; included in Open filter.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-pending">Acknowledged</span></td>
            <td>Owned but not yet resolved.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-pending">Investigating</span></td>
            <td>Analysis in progress (RCA list uses similar states).</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-approved">Resolved</span></td>
            <td>Closed; visible under Resolved filter only.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      Severities in the incident trend and table:
      <strong>critical</strong>, <strong>warning</strong>, and
      <strong>info</strong>.
    </p>

  </section>

  <section class="approval-section" id="who-can-act">

    <div class="approval-section-heading">
      <span class="approval-section-number">06</span>
      <div>
        <h2>Who can view and act?</h2>
        <p>Authentication and admin boundaries.</p>
      </div>
    </div>

    <h3 class="approval-subheading">Roles</h3>

    <div class="approval-permission-grid">

      <article class="approval-permission-card">
        <code>Tenant user</code>
        <p>
          View dashboard, overview, incidents, recommendations (read),
          playbooks, timeline, SLOs, graphs, and operational readiness
          endpoints that use <code>requireUser</code>.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>Admin</code>
        <p>
          Approve and execute recommendations, update remediation
          policies, run playbooks, and other AIOps mutations gated by
          <code>requireAdmin</code>.
        </p>
      </article>

    </div>

    <div class="approval-permission-section">
      <h3>Autonomy workbench</h3>
      <ul class="approval-detail-list">
        <li>
          <strong>Operations</strong> — overview, findings, scheduler, incidents,
          recommendations inline actions.
        </li>
        <li>
          <strong>Dependency graph</strong> — KOKG entity graph, sync, investigation,
          impact radius (<code>/api/aiops/graph</code>, <code>/api/aiops/kokg/*</code>).
        </li>
        <li>
          <strong>Autonomy &amp; readiness</strong> — remediation policies, L3 worker
          status, resilience and SLO verification readiness stacks.
        </li>
      </ul>

      <div class="approval-callout approval-callout-warning">
        <span class="approval-callout-symbol" aria-hidden="true">!</span>
        <div>
          <strong>Policy before autonomy</strong>
          <p>
            L3 autonomous execution honors remediation policies and
            eligibility checks — do not enable broad auto-execute until
            operational readiness reports green.
          </p>
        </div>
      </div>
    </div>

    <aside class="approval-tip-card">
      <div class="approval-tip-heading">
        <div>
          <span class="approval-tip-eyebrow">RECOMMENDED WORKFLOW</span>
          <h3>Incidents → recommendations → verification</h3>
        </div>
      </div>

      <p>
        Triage from the <strong>Incidents</strong> tab, open
        <strong>Dependency graph</strong> for blast radius, approve a
        targeted recommendation, then confirm
        <strong>verification</strong> before closing the incident.
      </p>

      <p>
        Pair with <strong>AI Copilot</strong> for conversational triage;
        use <strong>MCP Servers</strong> for approved tool access with
        propose/approve invocation patterns.
      </p>
    </aside>

  </section>

  <section class="approval-section approval-section-last" id="aiops-apis">

    <div class="approval-section-heading">
      <span class="approval-section-number">07</span>
      <div>
        <h2>Related APIs</h2>
        <p>Common endpoints beyond the dashboard.</p>
      </div>
    </div>

    <div class="approval-notification-grid">
      <div class="approval-notification-item">
        <span class="approval-notification-icon">◉</span>
        <div>
          <strong>Intelligence</strong>
          <p><code>/aiops/overview</code>, <code>/aiops/timeline</code>, findings, investigations.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">✉</span>
        <div>
          <strong>Capacity &amp; cost</strong>
          <p><code>/aiops/capacity/forecast</code>, <code>/aiops/cost/optimizations</code>.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">↗</span>
        <div>
          <strong>Security &amp; compliance</strong>
          <p><code>/aiops/security/operations</code>, <code>/aiops/compliance/drift</code>.</p>
        </div>
      </div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Empty dashboard</strong>
        <p>
          With no incidents yet, charts and service health show empty states
          honestly. Connect cluster intelligence scans and SLOs to populate
          trends and insights.
        </p>
      </div>
    </div>

  </section>

  <footer class="approval-page-footer">
    <span class="approval-footer-mark" aria-hidden="true">✓</span>
    <div>
      <strong>Operations with governed AI remediation</strong>
      <p>
        Use AIOps as the control plane for incidents and recommendations,
        and Autonomy for policies, graph context, and readiness before
        increasing automation.
      </p>
    </div>
  </footer>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/axio/artificial-intelligence/' | relative_url }}">
        ← Artificial Intelligence
    </a>

    <a class="nav-button next"
        href="{{ '/axio/artificial-intelligence/agents/' | relative_url }}">
        Agents →
    </a>

</div>
