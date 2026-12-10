---
layout: default
nav_order: 2
parent: Security
title: Images
permalink: /kaptan/security/images/
---

<link rel="stylesheet" href="{{ '/assets/css/drift-detection.css' | relative_url }}">

# Images

<div class="approval-intro">
  <p>
    Open <strong>Security → Images</strong> (<code>/images</code>) to inventory container images
    <strong>actually running</strong> on your connected cluster, see vulnerability and policy posture per repository,
    and drill into workloads that reference each image. Data comes from
    <code>/api/vulnerabilities/images</code> (scoped with <code>clusterId</code>) and
    <code>/api/policies/violations</code>—not static sample inventory.
  </p>
</div>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why an image center?</strong>
    <p>
      Supply-chain risk lives in what you deploy. Images groups tags by repository, rolls up CVE counts from the same
      scan pipeline as <strong>Vulnerabilities</strong>, and maps <strong>Governance</strong> policy violations to
      the workloads pulling each image—so teams can shrink attack surface and retire unused tags.
    </p>
  </div>
</div>

<section class="approval-section approval-section-request-types" markdown="1">

## What the inventory covers

Each row represents a <strong>repository</strong> on the cluster (newest tag shown; additional tags counted in detail):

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
      <td><strong>Deployed image</strong></td>
      <td>
        Unique <code>registry/repository:tag</code> (or digest) referenced by pods on the scoped cluster;
        inventory walks live workload metadata
      </td>
      <td>Image name, registry chip (ECR, GCR, GHCR, Docker Hub, etc.), tag, optional digest</td>
    </tr>
    <tr>
      <td><strong>Vulnerability rollup</strong></td>
      <td>
        Per-image severity counts from the active vulnerability scanner (Trivy Operator when installed, otherwise
        the platform <strong>local-analyzer</strong> on deployed images)
      </td>
      <td>Critical / high / medium / low counts in the table and detail panel</td>
    </tr>
    <tr>
      <td><strong>Policy state</strong></td>
      <td>
        Image-related violations from the policy engine matched to workloads using the repository
      </td>
      <td>Compliant, Non-Compliant, or Unknown when policy results cannot be loaded</td>
    </tr>
    <tr>
      <td><strong>Hygiene signals</strong></td>
      <td>
        Optional cluster enrichments: pod counts (in use / unused), node image cache for <strong>size</strong>,
        events for <strong>last pulled</strong>
      </td>
      <td>Sources flags <code>pods</code>, <code>nodes</code>, <code>events</code> on the API response</td>
    </tr>
  </tbody>
</table>

</section>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Images vs Vulnerabilities vs Catalog</strong>
    <p>
      <strong>Images</strong> is repository-centric inventory with policy and size hygiene.
      <strong>Vulnerabilities</strong> (<code>/vulnerabilities</code>) is finding-centric remediation (CVE table, exports, trends).
      The Vulnerabilities <strong>Images</strong> tab embeds this same view. <strong>Developer Portal → Catalog</strong>
      covers marketplace <em>packages</em> to install—not workload images already on the cluster.
    </p>
  </div>
</div>

<div class="approvals-page">

  <section class="approval-section" id="using-images">

    <div class="approval-section-heading">
      <span class="approval-section-number">01</span>
      <div>
        <h2>Using the Images page</h2>
        <p>Toolbar, KPIs, charts, and the inventory table.</p>
      </div>
    </div>

    <p>
      Page title: <strong>Images</strong>. Subtitle:
      <em>Discover, manage and secure container images used across your Kubernetes workloads.</em>
      Reports honor the <strong>cluster</strong> selected in workspace scope.
    </p>

    <div class="approval-feature-grid">

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-purple">
          <span aria-hidden="true">▤</span>
        </div>
        <h3>Dashboard</h3>
        <p>
          KPI strip, images by namespace, registry distribution donut, vulnerability breakdown bars, and policy
          compliance donut. Use <strong>Refresh</strong> to reload cluster inventory and policy violations.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-blue">
          <span aria-hidden="true">◷</span>
        </div>
        <h3>Inventory table</h3>
        <p>
          Filter chips, sortable columns: name, registry, tag, size, vulnerabilities, policy, last pulled.
          <strong>Export CSV</strong> exports the current filtered rows.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-green">
          <span aria-hidden="true">⌕</span>
        </div>
        <h3>Detail panel</h3>
        <p>
          <strong>Overview</strong>, <strong>Vulnerabilities</strong> (with link to CVE search),
          <strong>Usage</strong> (workloads and namespaces), <strong>Policy</strong>, <strong>Metadata</strong>,
          plus <strong>Pull Command</strong> copy.
        </p>
      </article>

    </div>

    <h3 class="approval-subheading">Overview KPIs</h3>

    <div class="approval-field-grid">
      <div><strong>Total Images</strong><span>Distinct repositories in scope (grouped from deployed tags).</span></div>
      <div><strong>Unique Tags</strong><span>Raw tag count across all repositories.</span></div>
      <div><strong>Vulnerable Images</strong><span>Repositories with critical or high CVE counts.</span></div>
      <div><strong>Policy Violations</strong><span>Repositories tied to active image policy breaches; shows — when policy engine is unavailable.</span></div>
      <div><strong>Responsible</strong><span>Top <code>managed-by</code> / owner label across images when present on workloads.</span></div>
      <div><strong>Registry / Namespace filters</strong><span>Toolbar dropdowns plus search by name, tag, or digest.</span></div>
      <div><strong>Time range</strong><span>Last 7 or 30 days for session KPI sparklines (when unfiltered).</span></div>
      <div><strong>Add Registry</strong><span>Primary action → <code>/registries</code> for OCI registry configuration.</span></div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Live banner</strong>
        <p>
          The banner names the cluster, active scanner, and which optional fields (sizes, pull times, policy) are missing.
          If the cluster is disconnected, you see <strong>No cluster connected</strong> or <strong>Images unavailable</strong>
          with <strong>Retry</strong>—never invented image rows.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="image-filters">

    <div class="approval-section-heading">
      <span class="approval-section-number">02</span>
      <div>
        <h2>Inventory filters (chips)</h2>
        <p>Quick views on the table.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table">
        <thead>
          <tr>
            <th scope="col">Chip</th>
            <th scope="col">Purpose</th>
            <th scope="col">Typical next step</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>All</strong></td>
            <td>Every repository in the current toolbar scope</td>
            <td>Select a row for detail or export CSV</td>
          </tr>
          <tr>
            <td><strong>Vulnerable</strong></td>
            <td>Critical or high severities on any tag in the repo</td>
            <td>Open detail → Vulnerabilities or <code>/vulnerabilities?q=&lt;repo&gt;</code></td>
          </tr>
          <tr>
            <td><strong>Policy Violation</strong></td>
            <td>Matched governance violations on using workloads</td>
            <td>Review Policy tab → <strong>Governance</strong></td>
          </tr>
          <tr>
            <td><strong>Outdated</strong></td>
            <td>Older tags still present while a newer tag runs in the same repository</td>
            <td>Consolidate tags and rebuild CI to publish one golden digest</td>
          </tr>
          <tr>
            <td><strong>High Size</strong></td>
            <td>Images at or above ~250&nbsp;MB when node cache reports size</td>
            <td>Shrink base images or move to distroless builds</td>
          </tr>
          <tr>
            <td><strong>Unused</strong></td>
            <td>No running pods reference the image (when pod inventory is available)</td>
            <td>Remove stale tags from registries and manifests</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="approval-muted">
      Chips show <strong>—</strong> when the cluster cannot supply the underlying signal (for example unused/high size without pods or nodes).
    </p>

  </section>

  <section class="approval-section" id="remediation-flow">

    <div class="approval-section-heading">
      <span class="approval-section-number">03</span>
      <div>
        <h2>From inventory to remediation</h2>
        <p>Close the loop on risky images.</p>
      </div>
    </div>

    <div class="approval-flow" aria-label="Image remediation process">

      <div class="approval-flow-step">
        <span class="approval-flow-index">01</span>
        <strong>Connect cluster</strong>
        <span class="approval-flow-caption">Fleet registration</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-yellow">
        <span class="approval-flow-index">02</span>
        <strong>Inventory images</strong>
        <span class="approval-flow-caption">Pods + optional node/event metadata</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-purple">
        <span class="approval-flow-index">03</span>
        <strong>Triage filters</strong>
        <span class="approval-flow-caption">Vulnerable · violation · outdated</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-green">
        <span class="approval-flow-index">04</span>
        <strong>Rebuild &amp; roll</strong>
        <span class="approval-flow-caption">New digest in GitOps / deploy</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-blue">
        <span class="approval-flow-index">05</span>
        <strong>Verify</strong>
        <span class="approval-flow-caption">Refresh Images · Vulnerabilities</span>
      </div>

    </div>

    <div class="approval-outcome-grid">
      <div class="approval-outcome-card approval-outcome-success">
        <strong>✓ Compliant</strong>
        <p>Policy column shows <strong>Compliant</strong>; vulnerability cell shows <strong>None</strong> or only low severities.</p>
      </div>
      <div class="approval-outcome-card approval-outcome-danger">
        <strong>✕ Non-Compliant</strong>
        <p>Policy violations block promotion until Governance rules pass or exceptions are recorded.</p>
      </div>
    </div>

    <p>
      Install <strong>Trivy Operator</strong> from <strong>Developer Portal → Plugins</strong> for cluster-native CVE
      reports that feed both Images and Vulnerabilities.
    </p>

    <div class="approval-callout approval-callout-warning">
      <span class="approval-callout-symbol" aria-hidden="true">!</span>
      <div>
        <strong>Cluster scope</strong>
        <p>
          Image inventory is per connected cluster. Change header scope before comparing environments; API calls outside
          your federated access are rejected.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="governance">

    <div class="approval-section-heading">
      <span class="approval-section-number">04</span>
      <div>
        <h2>Governance and registries</h2>
        <p>Policies and provenance.</p>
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
        The <strong>Policy Compliance</strong> donut and per-row <strong>Policy</strong> column reflect violations from
        <code>/api/policies/violations</code>. Define and enforce rules under
        <strong>Security → Governance</strong> (OPA, Gatekeeper, Kyverno)—for example signed images, allowed registries,
        or blocked CVE severities at admission.
      </p>

      <div class="approval-outcome-grid">
        <div class="approval-outcome-card approval-outcome-success">
          <strong>✓ Allowed registry</strong>
          <p>Images pull only from configured OCI endpoints you manage.</p>
        </div>
        <div class="approval-outcome-card approval-outcome-danger">
          <strong>✕ Denied pull</strong>
          <p>Workload stays non-compliant until manifest or policy changes.</p>
        </div>
      </div>
    </div>

    <p>
      Use <strong>+ Add Registry</strong> (<code>/registries</code>) or
      <strong>Administration → Integrations → Registries</strong> to register pull secrets and provenance for
      supply-chain controls. Registry chips in the table classify ECR, ACR, GCR, GHCR, and other hosts automatically.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Related surfaces</strong>
        <p>
          <strong>Vulnerabilities</strong> for CVE drill-down and exports;
          <strong>Pipelines</strong> STO scans for pre-deploy gates;
          <strong>Operations Hub</strong> widgets link here for fleet-wide posture snapshots.
        </p>
        <a class="approval-inline-link" href="{{ '/kaptan/security/vulnerabilities/' | relative_url }}">
          Vulnerabilities →
        </a>
      </div>
    </div>

  </section>

  <section class="approval-section" id="image-lifecycle">

    <div class="approval-section-heading">
      <span class="approval-section-number">05</span>
      <div>
        <h2>Row and policy states</h2>
        <p>How inventory rows are labeled.</p>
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
            <td>No matched policy violations for workloads using this repository.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-rejected">Non-Compliant</span></td>
            <td>At least one active violation references the image or its workloads.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-pending">Unknown</span></td>
            <td>Policy engine could not be queried; compliance donut unavailable.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-auto">None (vulns)</span></td>
            <td>Scanner reported zero CVEs for deployed tags in this repo.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-emergency">Critical / High</span></td>
            <td>Table shows counts or severity pills; repo appears under <strong>Vulnerable</strong> chip.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-pending">Not scanned</span></td>
            <td>No vulnerability data yet—connect scanner or wait for workload inventory.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-canceled">In Use / Unused</span></td>
            <td>Detail badge from running pod counts when pod source is available.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="approval-section" id="who-can-view">

    <div class="approval-section-heading">
      <span class="approval-section-number">06</span>
      <div>
        <h2>Who can view and export?</h2>
        <p>Roles and API permissions.</p>
      </div>
    </div>

    <h3 class="approval-subheading">Typical permissions</h3>

    <div class="approval-permission-grid">

      <article class="approval-permission-card">
        <code>kube:read</code>
        <p>
          Required for <code>GET /api/v1/vulnerabilities/images</code> (same gate as the Vulnerabilities APIs).
        </p>
      </article>

      <article class="approval-permission-card">
        <code>policies:read</code>
        <p>
          View policy violation rollups; write access needed to change rules in Governance.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>integrations:manage</code>
        <p>
          Register OCI registries and install Trivy Operator—optional for read-only inventory.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>kube:write</code>
        <p>
          Roll workloads to patched images after remediation (namespace-scoped for Members).
        </p>
      </article>

    </div>

    <p>
      <strong>Viewers</strong> browse and export CSV read-only.
      <strong>Members</strong> remediate within RBAC scope.
      <strong>Admins</strong> configure registries, scanners, and policies.
    </p>

    <div class="approval-permission-section">
      <h3>Security navigation</h3>
      <ul class="approval-detail-list">
        <li><strong>Vulnerabilities</strong> — CVE findings, trends, and exports.</li>
        <li><strong>Images</strong> — this page; deployed image inventory.</li>
        <li><strong>Governance</strong> — policy engines and compliance.</li>
      </ul>
    </div>

    <aside class="approval-tip-card">
      <div class="approval-tip-heading">
        <div>
          <span class="approval-tip-eyebrow">RECOMMENDED CONFIGURATION</span>
          <h3>Golden image hygiene</h3>
        </div>
      </div>

      <p>
        Register approved registries, enforce pull policies in Governance, and scan with Trivy Operator on every
        production cluster.
      </p>

      <p>
        Weekly review <strong>Unused</strong> and <strong>Outdated</strong> chips; chase <strong>Vulnerable</strong>
        repos via the linked CVE view.
      </p>

      <p>
        Label workloads with <code>managed-by</code> so the <strong>Responsible</strong> KPI routes cleanup to the right team.
      </p>
    </aside>

  </section>

  <section class="approval-section approval-section-last" id="exports-and-metadata">

    <div class="approval-section-heading">
      <span class="approval-section-number">07</span>
      <div>
        <h2>Export, metadata, and deep links</h2>
        <p>Operational visibility without leaving Images.</p>
      </div>
    </div>

    <p>
      Use the table <strong>Export CSV</strong> action for the active filter set (name, registry, tag, size,
      vulnerability summary, policy state, namespaces). Copy <strong>Pull Command</strong> from the detail footer for
      local reproduction.
    </p>

    <div class="approval-notification-grid">
      <div class="approval-notification-item">
        <span class="approval-notification-icon">◉</span>
        <div>
          <strong>CVE drill-down</strong>
          <p>Detail → Vulnerabilities links to <code>/vulnerabilities?q=&lt;repository&gt;</code>.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">✉</span>
        <div>
          <strong>Digest &amp; size</strong>
          <p>Shown when the cluster reports node image cache; otherwise labeled not reported.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">↗</span>
        <div>
          <strong>Embedded view</strong>
          <p>Same dashboard appears under Vulnerabilities → <strong>Images</strong> tab for in-context triage.</p>
        </div>
      </div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Refresh and filters</strong>
        <p>
          Registry, namespace, and search filters apply before KPIs and charts update. Changing time range affects
          session trend sparklines when no row-level filters are active.
        </p>
      </div>
    </div>

  </section>

  <footer class="approval-page-footer">
    <span class="approval-footer-mark" aria-hidden="true">✓</span>
    <div>
      <strong>Know what runs</strong>
      <p>
        Use Images to see which registries and tags your clusters actually pull, which repos are risky or stale, and
        where policy says no—then fix it with rebuilt digests and governed rollouts.
      </p>
    </div>
  </footer>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/security/vulnerabilities/' | relative_url }}">
        ← Vulnerabilities
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/security/governance/' | relative_url }}">
        Governance →
    </a>

</div>
