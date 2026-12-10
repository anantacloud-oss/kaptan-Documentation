---
layout: default
nav_order: 1
parent: Security
title: Vulnerabilities
permalink: /kaptan/security/vulnerabilities/
---

<link rel="stylesheet" href="{{ '/assets/css/approvals.css' | relative_url }}">

# Vulnerabilities

<div class="approval-intro">
  <p>
    Open <strong>Security → Vulnerabilities</strong> (<code>/vulnerabilities</code>) to discover, prioritize, and
    remediate CVEs and image issues across workloads on your <strong>connected fleet cluster</strong>.
    The <strong>Vulnerability Intelligence Center</strong> loads live scan results from
    <code>/api/vulnerabilities/report</code> and trend data from <code>/api/vulnerabilities/trend</code>—not static demo counts.
  </p>
</div>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why vulnerability intelligence?</strong>
    <p>
      It ties deployed container images on the cluster to severity-ranked findings, remediation guidance, and policy
      violations so platform and application teams can shrink attack surface before changes reach production—and
      align with <strong>Governance</strong> image policies and <strong>Operations Hub</strong> security panels.
    </p>
  </div>
</div>

<section class="approval-section approval-section-request-types" markdown="1">

## What findings cover

Results combine <strong>runtime image analysis</strong> with optional <strong>Trivy Operator</strong> reports and pipeline STO signals:

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Type</th>
      <th>When it appears</th>
      <th>Typical scope</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Runtime / image CVE</strong></td>
      <td>
        Findings for container images running on the selected cluster; primary source is
        <strong>Trivy Operator</strong> when installed from <strong>Developer Portal → Plugins</strong>
        (<code>trivy-operator</code>), otherwise a built-in <strong>local-analyzer</strong> matches deployed images
      </td>
      <td>CVE, package, image, namespace, workload, CVSS, fix version</td>
    </tr>
    <tr>
      <td><strong>STO (pipeline scan)</strong></td>
      <td>
        SAST/DAST and related scan results from workflow security test orchestration, merged into the report when STO
        history exists for the tenant
      </td>
      <td>Source label, blocking counts, workflow-linked context</td>
    </tr>
    <tr>
      <td><strong>Image hygiene</strong></td>
      <td>
        Non-CVE hygiene signals (for example digest or provenance gaps) may appear with
        <code>HYGIENE-</code> identifiers—they are tracked separately from CVE totals where noted in the API
      </td>
      <td>Image metadata, policy hints</td>
    </tr>
    <tr>
      <td><strong>Policy violation</strong></td>
      <td>
        Image policy breaches from <code>/api/policies/violations</code> shown on the <strong>Policies</strong> tab
      </td>
      <td>Policy name, resource, namespace, severity message</td>
    </tr>
  </tbody>
</table>

</section>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Vulnerabilities vs Images</strong>
    <p>
      <strong>Vulnerabilities</strong> emphasizes CVE prioritization, findings drill-down, and remediation groups.
      <strong>Security → Images</strong> (<code>/images</code>) focuses on deployed image inventory and hygiene.
      The Vulnerabilities <strong>Images</strong> tab embeds the same image report API
      (<code>/api/vulnerabilities/images</code>) for in-context browsing.
    </p>
  </div>
</div>

<div class="approvals-page">

  <section class="approval-section" id="using-vuln-center">

    <div class="approval-section-heading">
      <span class="approval-section-number">01</span>
      <div>
        <h2>Using the Vulnerability Intelligence Center</h2>
        <p>Header actions, cluster scope, and dashboard panels.</p>
      </div>
    </div>

    <p>
      Page title: <strong>Vulnerability Intelligence Center</strong>. Subtitle:
      <em>Discover, prioritize and remediate security vulnerabilities across your Kubernetes workloads, images and packages.</em>
      Scans respect the <strong>cluster</strong> in workspace scope (<code>clusterId</code> on API calls).
    </p>

    <div class="approval-feature-grid">

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-purple">
          <span aria-hidden="true">▤</span>
        </div>
        <h3>Overview</h3>
        <p>
          KPI tiles, severity donut, vulnerability trend, scan coverage, top images/packages/workloads, namespace risk,
          recent critical findings, and AI insights. Use <strong>Scan Now</strong> to refresh the live report.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-blue">
          <span aria-hidden="true">◷</span>
        </div>
        <h3>Findings</h3>
        <p>
          Full findings workspace with severity KPIs, intelligence charts, prioritized remediation groups, namespace and
          application filters, source and remediation status, expandable rows, and pagination.
        </p>
      </article>

      <article class="approval-feature-card">
        <aapproval-feature-icon approval-icon-green">
          <span aria-hidden="true">⌕</span>
        </div>
        <h3>Packages, CVEs, Policies &amp; Reports</h3>
        <p>
          <strong>Packages</strong> and <strong>CVE Database</strong> — sortable inventory tables with export.
          <strong>Policies</strong> — image policy violations with link to Governance.
          <strong>Reports</strong> — CSV/JSON export and scanner health.
        </p>
      </article>

    </div>

    <h3 class="approval-subheading">Overview KPIs</h3>

    <div class="approval-field-grid">
      <div><strong>Total Vulnerabilities</strong><span>Open findings across severities with trend from persisted snapshots.</span></div>
      <div><strong>Critical / High / Medium / Low</strong><span>Severity breakdown with sparklines when trend API data exists.</span></div>
      <div><strong>Scanned Images</strong><span>Distinct images in scope for the current cluster scan.</span></div>
      <div><strong>Time range</strong><span>Header selector: Last 7, 30, or 90 days (<code>hours=168|720|2160</code> on trend).</span></div>
      <div><strong>Scan Now</strong><span>Refetches report and embedded findings/images views for the scoped cluster.</span></div>
      <div><strong>URL params</strong><span><code>tab</code>, <code>severity</code>, and <code>q</code> (findings search); severity/query auto-open the Findings tab.</span></div>
      <div><strong>Live banner</strong><span>Reports cluster name, active scanner, and what trend data is persisted vs session-only.</span></div>
      <div><strong>Disconnected cluster</strong><span><strong>No cluster connected</strong> or <strong>Unable to scan cluster</strong> with Retry—no fabricated CVE rows.</span></div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Trivy Operator (recommended)</strong>
        <p>
          Install <strong>Trivy Operator</strong> from Plugins for cluster-native
          <code>VulnerabilityReport</code> CRs. Without it, Kaptan falls back to the <strong>local-analyzer</strong> for
          deployed images on connected clusters.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="vuln-views">

    <div class="approval-section-heading">
      <span class="approval-section-number">02</span>
      <div>
        <h2>Vulnerability views (tabs)</h2>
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
            <td>Executive snapshot: severity mix, trend, coverage, hotspots</td>
            <td>Open <strong>Recent Critical Findings → View All</strong> or AI insight links</td>
          </tr>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-workflow" aria-hidden="true">⚙</span>
                Findings
              </span>
            </td>
            <td>Filterable findings table, remediation center, scope by namespace/application</td>
            <td>Expand a row for recommendation, references, and fix version</td>
          </tr>
          <tr>
            <td><strong>Images</strong></td>
            <td>Deployed image inventory with vulnerability counts per repository</td>
            <td>Jump to related CVEs via image drill-down or <strong>Security → Images</strong></td>
          </tr>
          <tr>
            <td><strong>Packages</strong></td>
            <td>Aggregated vulnerable packages with fix versions and finding counts</td>
            <td>Plan base-image upgrades and rebuild pipelines</td>
          </tr>
          <tr>
            <td><strong>CVE Database</strong></td>
            <td>CVE-centric rollup: CVSS, affected images and workloads</td>
            <td>Prioritize by CVSS and blast radius</td>
          </tr>
          <tr>
            <td><strong>Policies</strong></td>
            <td>Active image policy violations from the policy engine</td>
            <td><strong>Manage policies</strong> → <code>/governance</code></td>
          </tr>
          <tr>
            <td><strong>Reports</strong></td>
            <td>Export findings CSV, full JSON report, scanner health table</td>
            <td>Share evidence with security reviewers or GRC workflows</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="approval-section" id="remediation-flow">

    <div class="approval-section-heading">
      <span class="approval-section-number">03</span>
      <div>
        <h2>How remediation works</h2>
        <p>From discovery to verified fix—with guardrails.</p>
      </div>
    </div>

    <div class="approval-flow" aria-label="Vulnerability remediation process">

      <div class="approval-flow-step">
        <span class="approval-flow-index">01</span>
        <strong>Connect cluster</strong>
        <span class="approval-flow-caption">Agent online in Fleet</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-yellow">
        <span class="approval-flow-index">02</span>
        <strong>Scan workloads</strong>
        <span class="approval-flow-caption">Trivy Operator or local-analyzer</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-purple">
        <span class="approval-flow-index">03</span>
        <strong>Prioritize</strong>
        <span class="approval-flow-caption">Severity · namespace · app</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-green">
        <span class="approval-flow-index">04</span>
        <strong>Remediate</strong>
        <span class="approval-flow-caption">Rebuild · roll · upgrade base</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-blue">
        <span class="approval-flow-index">05</span>
        <strong>Rescan &amp; export</strong>
        <span class="approval-flow-caption">Scan Now · Reports tab</span>
      </div>

    </div>

    <div class="approval-outcome-grid">
      <div class="approval-outcome-card approval-outcome-success">
        <strong>✓ Fix available</strong>
        <p>Finding shows a fix version or image rebuild path; remediation groups cluster similar work.</p>
      </div>
      <div class="approval-outcome-card approval-outcome-danger">
        <strong>✕ Policy blocked deploy</strong>
        <p>Image policy violations on the Policies tab may block promotion until Governance rules pass.</p>
      </div>
    </div>

    <p>
      The <strong>Prioritized remediation center</strong> on the Findings tab surfaces grouped actions (for example by
      image or CVE family) so teams can batch upgrades during maintenance windows.
    </p>

    <div class="approval-callout approval-callout-warning">
      <span class="approval-callout-symbol" aria-hidden="true">!</span>
      <div>
        <strong>Cluster and scope required</strong>
        <p>
          Reports require a <strong>connected</strong> cluster in scope. Users outside federated cluster access see a
          forbidden response for clusters outside their role scope.
        </p>
      </div>
    </div>

    <h3 class="approval-subheading">Notifications</h3>

    <p>
      The backend can emit in-app notifications when <strong>new critical</strong> vulnerabilities are detected
      (linking to <code>/vulnerabilities?severity=critical</code>). Configure email, Slack, or Teams under
      <strong>Administration → Notifications</strong> for broader alerting.
    </p>

  </section>

  <section class="approval-section" id="governance">

    <div class="approval-section-heading">
      <span class="approval-section-number">04</span>
      <div>
        <h2>Governance and policies</h2>
        <p>Prevent vulnerable images from shipping.</p>
      </div>
    </div>

    <div class="approval-pac-panel">
      <div class="approval-pac-panel-header">
        <span class="approval-pac-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Image policies</h3>
          <span class="approval-mini-label">GOVERNANCE</span>
        </div>
      </div>

      <p>
        The <strong>Policies</strong> tab lists violations from <code>/api/policies/violations</code>. Define and enforce
        rules under <strong>Security → Governance</strong> (OPA, Gatekeeper, Kyverno) so deploy and apply paths—including
        marketplace and GitOps—evaluate before workloads change.
      </p>

      <div class="approval-outcome-grid">
        <div class="approval-outcome-card approval-outcome-success">
          <strong>✓ Compliant</strong>
          <p>No open image policy violations for the scoped cluster.</p>
        </div>
        <div class="approval-outcome-card approval-outcome-danger">
          <strong>✕ Violation</strong>
          <p>Row shows resource, namespace, and message—remediate image or request an audited exception in Governance.</p>
        </div>
      </div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Related security surfaces</strong>
        <p>
          <strong>Catalog / Plugins</strong> installs scanners (Trivy Operator) and observability;
          <strong>Pipelines</strong> STO steps add SAST/DAST findings into the same report when runs complete.
        </p>
        <a class="approval-inline-link" href="{{ '/kaptan/developer-portal/plugins/' | relative_url }}">
          Plugins →
        </a>
      </div>
    </div>

  </section>

  <section class="approval-section" id="finding-lifecycle">

    <div class="approval-section-heading">
      <span class="approval-section-number">05</span>
      <div>
        <h2>Severity and finding states</h2>
        <p>How rows are labeled in findings and KPIs.</p>
      </div>
    </div>

    <p>Findings use standard severity labels and optional remediation metadata.</p>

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
            <td><span class="approval-status approval-status-rejected">Critical</span></td>
            <td>Highest priority; surfaced on Overview and may trigger in-app critical alerts.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-emergency">High</span></td>
            <td>Address in the current sprint; included in AI insight deep links.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-pending">Medium</span></td>
            <td>Scheduled remediation; monitor trend lines for regression.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-auto">Low</span></td>
            <td>Track for hygiene; often bundled in package-level upgrades.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-approved">Fix available</span></td>
            <td>Package or base image reports a fixed version in intelligence/remediation panels.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-canceled">No fix / pending vendor</span></td>
            <td>Mitigate via network policy, WAF, or workload isolation until a patch exists.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Operations Hub linkage</strong>
        <p>
          Home and Optimize panels link to <code>/vulnerabilities</code> for fleet-wide posture snapshots. Always drill
          into Vulnerabilities for cluster-scoped truth after changing header scope.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="who-can-view">

    <div class="approval-section-heading">
      <span class="approval-section-number">06</span>
      <h2>
        <div>
          Who can view and export?
        </div>
        <p>Roles and API permissions.</p>
      </h2>
    </div>

    <h3 class="approval-subheading">Typical permissions</h3>

    <div class="approval-permission-grid">

      <article class="approval-permission-card">
        <code>kube:read</code>
        <p>
          Required to call vulnerability APIs (<code>GET /api/v1/vulnerabilities/*</code>). Granted to most signed-in
          operators with cluster read access (Viewer+ on many tenants).
        </p>
      </article>

      <article class="approval-permission-card">
        <code>integrations:manage</code>
        <p>
          Install <strong>Trivy Operator</strong> and other security plugins from Plugins—not required to view findings.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>policies:read</code> / <code>policies:write</code>
        <p>
          View or edit Governance policies that produce image violations on the Policies tab.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>kube:cluster:write</code>
        <p>
          Roll remediated workloads (Deployments, StatefulSets) after image upgrades—typically Member+ with namespace scope.
        </p>
      </article>

    </div>

    <p>
      <strong>Owner</strong> and <strong>Admin</strong> roles configure scanners, policies, and notifications.
      <strong>Members</strong> remediate within RBAC cluster/namespace scope.
      <strong>Viewers</strong> browse and export read-only.
    </p>

    <div class="approval-permission-section">
      <h3>Security navigation</h3>
      <ul class="approval-detail-list">
        <li><strong>Vulnerabilities</strong> — this page; CVE and remediation focus.</li>
        <li><strong>Images</strong> — image inventory and supply-chain hygiene.</li>
        <li><strong>Governance</strong> — policy engines, compliance, and exceptions.</li>
      </ul>
    </div>

    <aside class="approval-tip-card">
      <div class="approval-tip-heading">
        <div>
          <span class="approval-tip-eyebrow">RECOMMENDED CONFIGURATION</span>
          <h3>Close the scan loop</h3>
        </div>
      </div>

      <p>
        Install <strong>Trivy Operator</strong> on every production-registered cluster and pin the install namespace
        (default <code>trivy-system</code>).
      </p>

      <p>
        Add STO scan steps in <strong>Pipelines</strong> for merge gates; chase critical findings from Operations Hub
        widgets into the Findings tab with <code>?severity=critical</code>.
      </p>

      <p>
        Pair image policies in Governance with Catalog allow-lists so only approved bases reach the cluster.
      </p>
    </aside>

  </section>

  <section class="approval-section approval-section-last" id="exports-and-trend">

    <div class="approval-section-heading">
      <span class="approval-section-number">07</span>
      <div>
        <h2>Exports, trend, and scanner health</h2>
        <p>Evidence and operational visibility.</p>
      </div>
    </div>

    <p>
      On the <strong>Reports</strong> tab, download <strong>Findings (CSV)</strong> or the <strong>full report (JSON)</strong>
      for auditors. The <strong>Scanner health</strong> panel shows the active scanner name, status, images scanned, and last
      success message (Trivy Operator vs <code>local-analyzer</code>).
    </p>

    <div class="approval-notification-grid">
      <div class="approval-notification-item">
        <span class="approval-notification-icon">◉</span>
        <div>
          <strong>Persisted trend</strong>
          <p>Severity trends replay from scan snapshots when the trend API reports data available.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">✉</span>
        <div>
          <strong>Critical alerts</strong>
          <p>In-app notifications for newly detected critical CVEs when notification wiring is enabled.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">↗</span>
        <div>
          <strong>Deep links</strong>
          <p>
            Example:
            <code>/vulnerabilities?tab=findings&amp;severity=critical&amp;q=openssl</code>
          </p>
        </div>
      </div>
    </div>

    <p>
      Align exported reports with <strong>Administration → Audit logs</strong> when demonstrating who changed workloads
      after remediation.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Refresh and time range</strong>
        <p>
          Changing the header range updates the vulnerability trend chart on Overview. Use <strong>Refresh</strong> or
          <strong>Scan Now</strong> after rollout to confirm CVE counts dropped.
        </p>
      </div>
    </div>

  </section>

  <footer class="approval-page-footer">
    <span class="approval-footer-mark" aria-hidden="true">✓</span>
    <div>
      <strong>Risk down, signal up</strong>
      <p>
        Use Vulnerabilities to see what is running, what is exploitable, and what to fix next—on real cluster data, with
        policy and pipeline context—not guesswork.
      </p>
    </div>
  </footer>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/optimize/smart-scheduling/' | relative_url }}">
        ← Smart Scheduling
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/security/images/' | relative_url }}">
        Images →
    </a>

</div>
