---
layout: default
nav_order: 3
parent: Security
title: Governance
permalink: /kaptan/security/governance/
---

<link rel="stylesheet" href="{{ '/assets/css/approvals.css' | relative_url }}">

# Governance

<div class="approval-intro">
  <p>
    Open <strong>Security → Governance</strong> (<code>/governance</code>) to manage policy engines,
    library definitions, assignments, packs, and compliance signals across your fleet.
    The dashboard loads from <code>/api/policies/dashboard</code> for the selected time window—live engine
    posture, violations, and trends, not static demo scores.
  </p>
</div>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why governance?</strong>
    <p>
      One enforcement layer gates risky changes before they land: GitOps syncs, deployments, marketplace installs,
      YAML apply, and AI-proposed fixes evaluate through <strong>OPA</strong>, <strong>Gatekeeper</strong>, and
      <strong>Kyverno</strong>. Blocked operations return a policy report instead of silently mutating clusters.
    </p>
  </div>
</div>

<section class="approval-section approval-section-request-types" markdown="1">

## What governance covers

Policy content and enforcement span three engines plus operational wrappers:

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Type</th>
      <th>When it applies</th>
      <th>Typical scope</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>OPA (Rego)</strong></td>
      <td>
        In-process evaluation using built-in and imported <code>deny</code> rules—always available without cluster CRDs
      </td>
      <td>Library policies, assignments, deploy/GitOps/AI enforcement gate</td>
    </tr>
    <tr>
      <td><strong>Gatekeeper</strong></td>
      <td>
        When ConstraintTemplates and Constraints are installed; engine can be enabled per tenant
      </td>
      <td>Admission-style constraints, pack imports, cluster CRD detection</td>
    </tr>
    <tr>
      <td><strong>Kyverno</strong></td>
      <td>
        When ClusterPolicies are present; validate rules enforced in-process (mutate-only rules are rejected for enforcement)
      </td>
      <td>Validate patterns, image and security policies</td>
    </tr>
    <tr>
      <td><strong>Policy pack</strong></td>
      <td>
        Curated or custom bundles that enable engines and set assignment modes in one action
      </td>
      <td>Preview, dry-run, apply pack from the Overview or Packs tab</td>
    </tr>
    <tr>
      <td><strong>Assignment</strong></td>
      <td>
        Activates a library policy at cluster or namespace scope in <strong>enforce</strong>, <strong>warn</strong>, or <strong>disabled</strong> mode
      </td>
      <td>Namespace pickers, compliance scans, open violations</td>
    </tr>
  </tbody>
</table>

</section>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Governance vs Vulnerabilities</strong>
    <p>
      <strong>Governance</strong> defines and enforces <em>policy rules</em> (configuration, admission, image requirements).
      <strong>Vulnerabilities</strong> and <strong>Images</strong> report <em>CVE and inventory</em> findings.
      Violation lists feed both: <code>/api/policies/violations</code> powers compliance tabs and image policy columns.
    </p>
  </div>
</div>

<div class="approvals-page">

  <section class="approval-section" id="using-governance">

    <div class="approval-section-heading">
      <span class="approval-section-number">01</span>
      <div>
        <h2>Using the Governance page</h2>
        <p>Dashboard header, KPIs, and overview panels.</p>
      </div>
    </div>

    <p>
      Page title: <strong>Governance</strong>. Subtitle:
      <em>Set enforcement posture with policy packs, assignments, and continuous compliance signals across the fleet.</em>
      Data loads from <code>/api/policies/dashboard?window=</code> (default <strong>30d</strong>; also
      <strong>24h</strong>, <strong>7d</strong>, <strong>90d</strong>). Tabs use <code>?view=</code> on the URL.
    </p>

    <div class="approval-feature-grid">

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-purple">
          <span aria-hidden="true">▤</span>
        </div>
        <h3>Overview</h3>
        <p>
          KPI strip, policy posture donut, violations trend, violations by category, governance health score, engine
          cards, curated packs, AI insights, and recent events. <strong>Refresh</strong> reloads the dashboard.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-blue">
          <span aria-hidden="true">◷</span>
        </div>
        <h3>Library &amp; assignments</h3>
        <p>
          <strong>Policies</strong> — browse definitions, import Rego or native YAML.
          <strong>Assignments</strong> — bind policies to namespaces/clusters with enforcement mode.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-green">
          <span aria-hidden="true">⌕</span>
        </div>
        <h3>Engines, packs &amp; violations</h3>
        <p>
          <strong>Policy Engines</strong> and <strong>Policy Packs</strong> workspaces.
          <strong>Violations</strong> — compliance panel, scans, and remediation context.
          <strong>Settings</strong> — admission, exceptions, audit, enterprise governance.
        </p>
      </article>

    </div>

    <h3 class="approval-subheading">Overview KPIs</h3>

    <div class="approval-field-grid">
      <div><strong>Policy Engines</strong><span>Enabled count vs total (OPA, Gatekeeper, Kyverno).</span></div>
      <div><strong>Library Policies</strong><span>Definitions in the tenant library with window-over-window trend.</span></div>
      <div><strong>Active Assignments</strong><span>Policies currently assigned to a scope.</span></div>
      <div><strong>Curated Packs</strong><span>Available posture packs (built-in and custom).</span></div>
      <div><strong>Compliance Score</strong><span>Percentage for the selected window vs previous window.</span></div>
      <div><strong>Open Violations</strong><span>Unresolved policy breaches with trend from scan buckets.</span></div>
      <div><strong>Create Policy / Create Policy Pack</strong><span>Header actions jump to Policies and Packs tabs.</span></div>
      <div><strong>Legacy console</strong><span><code>?tab=engines|library|compliance|admission|exceptions|audit|enterprise</code> opens the full legacy Governance workspace.</span></div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Live banner</strong>
        <p>
          When healthy, the banner states that engines, packs, assignments, and compliance trends compare the active
          window with the prior period. On failure, <strong>Governance unavailable</strong> shows <strong>Retry</strong>—no fabricated compliance scores.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="governance-views">

    <div class="approval-section-heading">
      <span class="approval-section-number">02</span>
      <div>
        <h2>Governance views (tabs)</h2>
        <p>What each tab is for.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table">
        <thead>
          <tr>
            <th scope="col">Tab</th>
            <th scope="col">Purpose</th>
            <th scope="col">Typical next step</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-platform" aria-hidden="true">▤</span>
                Overview
              </span>
            </td>
            <td>Executive posture, trends, packs preview, insights</td>
            <td>Apply a pack or open <strong>Violations</strong></td>
          </tr>
          <tr>
            <td><strong>Policy Engines</strong></td>
            <td>Enable engines, status, Gatekeeper/Kyverno CRD detection</td>
            <td>Turn on missing engine before enforce assignments</td>
          </tr>
          <tr>
            <td><strong>Policy Packs</strong></td>
            <td>Preview, dry-run, apply curated or custom packs</td>
            <td><strong>Apply pack</strong> to enable policies cluster-wide</td>
          </tr>
          <tr>
            <td><strong>Policies</strong></td>
            <td>Policy library and <strong>import</strong> (Rego, ConstraintTemplate, ClusterPolicy YAML)</td>
            <td>Import org standards via <code>POST /api/v1/policies/import</code></td>
          </tr>
          <tr>
            <td><strong>Assignments</strong></td>
            <td>Map library policies to namespaces; set enforce / warn / disabled</td>
            <td>Assign baseline pack policies to production namespaces</td>
          </tr>
          <tr>
            <td><strong>Violations</strong></td>
            <td>Open violations, compliance scans, resolution workflow</td>
            <td>Fix workload YAML or record exception (Settings)</td>
          </tr>
          <tr>
            <td><strong>Settings</strong></td>
            <td>Shortcuts to admission control, exceptions, audit log, enterprise governance</td>
            <td>Configure admission or review audit history</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="approval-section" id="enforcement-flow">

    <div class="approval-section-heading">
      <span class="approval-section-number">03</span>
      <div>
        <h2>How enforcement works</h2>
        <p>From policy definition to allow or block.</p>
      </div>
    </div>

    <div class="approval-flow" aria-label="Policy enforcement process">

      <div class="approval-flow-step">
        <span class="approval-flow-index">01</span>
        <strong>Define policy</strong>
        <span class="approval-flow-caption">Library or import</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-yellow">
        <span class="approval-flow-index">02</span>
        <strong>Assign scope</strong>
        <span class="approval-flow-caption">Enforce / warn / off</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <motion class="approval-flow-step approval-flow-step-purple">
        <span class="approval-flow-index">03</span>
        <strong>Change proposed</strong>
        <span class="approval-flow-caption">GitOps · deploy · apply</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-green">
        <span class="approval-flow-index">04</span>
        <strong>Evaluate engines</strong>
        <span class="approval-flow-caption">OPA + Gatekeeper + Kyverno</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-blue">
        <span class="approval-flow-index">05</span>
        <strong>Allow or block</strong>
        <span class="approval-flow-caption">Violations · audit</span>
      </div>

    </div>

    <div class="approval-outcome-grid">
      <div class="approval-outcome-card approval-outcome-success">
        <strong>✓ Allowed</strong>
        <p>Change proceeds; compliance score and activity feed update on the next scan.</p>
      </div>
      <div class="approval-outcome-card approval-outcome-danger">
        <strong>✕ Blocked</strong>
        <p>Operation stops with a policy report (<strong>Report.Blocked</strong>); cluster state unchanged until remediated or excepted.</p>
      </div>
    </div>

    <p>
      <strong>Warn</strong> mode surfaces violations without blocking—useful when rolling out new rules before switching to
      <strong>enforce</strong> on production namespaces.
    </p>

    <div class="approval-callout approval-callout-warning">
      <span class="approval-callout-symbol" aria-hidden="true">!</span>
      <div>
        <strong>Human approvals still enforce policy</strong>
        <p>
          AI-suggested fixes and approved workflow steps are not exempt: they become pending actions that pass the same
          enforcement gate before apply.
        </p>
      </div>
    </div>

    <h3 class="approval-subheading">Where enforcement runs</h3>

    <p>
      GitOps sync requests, deployment plans, resource explorer apply/delete, marketplace installs, and AI-proposed
      manifests all funnel through the shared policy service. Connect findings to
      <strong>Developer Portal → GitOps → Policies</strong> approval queue and <strong>Pipelines</strong> gates.
    </p>

  </section>

  <section class="approval-section" id="packs-and-import">

    <div class="approval-section-heading">
      <span class="approval-section-number">04</span>
      <div>
        <h2>Policy packs and import</h2>
        <p>Accelerate baseline posture.</p>
      </div>
    </div>

    <div class="approval-pac-panel">
      <div class="approval-pac-panel-header">
        <span class="approval-pac-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Curated packs</h3>
          <span class="approval-mini-label">POSTURE</span>
        </div>
      </div>

      <p>
        Overview and <strong>Policy Packs</strong> list curated bundles (for example security baseline, resource limits,
        image trust). Use <strong>Preview</strong> and <strong>Dry-run</strong> before <strong>Apply pack</strong> to enable
        engines and assignment modes defined in the pack.
      </p>

      <div class="approval-outcome-grid">
        <div class="approval-outcome-card approval-outcome-success">
          <strong>✓ Custom pack</strong>
          <p><strong>Create Policy Pack</strong> builds tenant packs from selected library policies and engine toggles.</p>
        </div>
        <div class="approval-outcome-card approval-outcome-danger">
          <strong>✕ Import error</strong>
          <p>Unsupported Kyverno mutate-only rules are rejected—add validate rules for in-process enforcement.</p>
        </div>
      </div>
    </div>

    <p>
      Paste native YAML or Rego under <strong>Policies → Import</strong>, or call
      <code>POST /api/v1/policies/import</code>. Definitions persist in the policy store and appear in the library alongside built-ins.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Related surfaces</strong>
        <p>
          <strong>Catalog / Plugins</strong> install policy agents (Gatekeeper, Kyverno) from marketplace;
          <strong>Optimize → Rules &amp; Policies</strong> links here for cluster resource guardrails.
        </p>
        <a class="approval-inline-link" href="{{ '/kaptan/developer-portal/catalog/' | relative_url }}">
          Developer Portal Catalog →
        </a>
      </div>
    </div>

  </section>

  <section class="approval-section" id="violation-lifecycle">

    <div class="approval-section-heading">
      <span class="approval-section-number">05</span>
      <div>
        <h2>Violation and compliance states</h2>
        <p>How findings appear in the UI.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table approval-status-table">
        <thead>
          <tr>
            <th scope="col">State</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="approval-status approval-status-approved">Compliant</span></td>
            <td>No open violations for scanned scope; compliance score reflects passing checks.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-rejected">Open violation</span></td>
            <td>Policy failed for a resource; listed on Violations tab and in <code>/api/policies/violations</code>.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-pending">Warn</span></td>
            <td>Assignment in warn mode—surfaced in scans without blocking applies.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-emergency">Blocked</span></td>
            <td>Enforce mode prevented a change; operator sees policy messages in the activity report.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-auto">Excepted</span></td>
            <td>Time-boxed exemption under <strong>Settings → Exceptions</strong> (legacy console).</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-canceled">Resolved</span></td>
            <td>Remediation applied; violations trend shows resolved count over the window.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-pending">Engine off</span></td>
            <td>Framework disabled—its policies do not evaluate until re-enabled on Policy Engines tab.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="approval-section" id="who-can-manage">

    <div class="approval-section-heading">
      <span class="approval-section-number">06</span>
      <div>
        <h2>Who can view and manage policies?</h2>
        <p>Roles and permissions.</p>
      </div>
    </div>

    <h3 class="approval-subheading">Typical permissions</h3>

    <div class="approval-permission-grid">

      <article class="approval-permission-card">
        <code>policies:read</code>
        <p>
          View Governance dashboard, library, assignments, violations, and compliance scores (Viewer+).
        </p>
      </article>

      <article class="approval-permission-card">
        <code>policies:write</code>
        <p>
          Import policies, create packs, change assignments, apply packs, and manage exceptions (typically Admin or Owner).
        </p>
      </article>

      <article class="approval-permission-card">
        <code>kube:read</code>
        <p>
          Required alongside policies APIs for many security views; does not alone grant policy edits.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>integrations:manage</code>
        <p>
          Install Gatekeeper or Kyverno from Plugins when cluster controllers are not yet present.
        </p>
      </article>

    </div>

    <p>
      <strong>Members</strong> may trigger changes that policies evaluate but cannot alter library or assignments without
      <code>policies:write</code>.
      <strong>Viewers</strong> monitor posture read-only.
    </p>

    <div class="approval-permission-section">
      <h3>Security navigation</h3>
      <ul class="approval-detail-list">
        <li><strong>Vulnerabilities</strong> — CVE findings and remediation.</li>
        <li><strong>Images</strong> — deployed image inventory and policy column.</li>
        <li><strong>Governance</strong> — this page; policy engines and compliance.</li>
      </ul>
    </div>

    <aside class="approval-tip-card">
      <div class="approval-tip-heading">
        <div>
          <span class="approval-tip-eyebrow">RECOMMENDED CONFIGURATION</span>
          <h3>Production enforcement ladder</h3>
        </div>
      </div>

      <p>
        Import org policies, assign in <strong>warn</strong> to staging namespaces, then flip to <strong>enforce</strong> on production after a clean compliance window.
      </p>

      <p>
        Apply a curated <strong>policy pack</strong> on each new cluster registration before opening broad self-service in Catalog.
      </p>

      <p>
        Review <strong>Settings → Audit log</strong> after pack applies and sync blocks to capture evidence for change control.
      </p>
    </aside>

  </section>

  <section class="approval-section approval-section-last" id="activity-and-windows">

    <div class="approval-section-heading">
      <span class="approval-section-number">07</span>
      <div>
        <h2>Activity, windows, and deep links</h2>
        <p>Stay current across the fleet.</p>
      </div>
    </div>

    <p>
      <strong>Recent Governance Events</strong> on Overview lists pack applies, scan results, and engine changes.
      <strong>AI Governance Insights</strong> highlights compliance movement and assignment gaps with links to the
      Violations tab (<code>?view=violations</code>).
    </p>

    <div class="approval-notification-grid">
      <div class="approval-notification-item">
        <span class="approval-notification-icon">◉</span>
        <div>
          <strong>Time window</strong>
          <p>KPI trends and violation charts compare the selected window to the previous period.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">✉</span>
        <div>
          <strong>Notifications</strong>
          <p>Pair governance alerts with Administration notification routes (email, Slack, Teams).</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">↗</span>
        <div>
          <strong>Deep links</strong>
          <p>
            Examples:
            <code>/governance?view=policies</code>,
            <code>/governance?window=7d&amp;view=violations</code>,
            legacy <code>/governance?tab=compliance</code>.
          </p>
        </div>
      </div>
    </div>

    <p>
      Platform operators correlate Governance violations with <strong>Administration → Audit logs</strong> for who changed
      assignments and when packs were applied.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Refresh</strong>
        <p>
          Use header <strong>Refresh</strong> after imports, pack applies, or namespace assignment edits so KPIs and violation
          buckets match the live policy store.
        </p>
      </div>
    </div>

  </section>

  <footer class="approval-page-footer">
    <span class="approval-footer-mark" aria-hidden="true">✓</span>
    <div>
      <strong>Enforce with evidence</strong>
      <p>
        Use Governance to define what “good” looks like, assign it to the right scopes, and block or warn on everything
        else—with compliance scores and violations you can trace from dashboard to audit.
      </p>
    </div>
  </footer>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/security/images/' | relative_url }}">
        ← Images
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/administration/audit/' | relative_url }}">
        Audit logs →
    </a>

</div>
