---
layout: default
nav_order: 1
parent: Developer Portal
title: Catalog
permalink: /kaptan/developer-portal/catalog/
---

<link rel="stylesheet" href="{{ '/assets/css/approvals.css' | relative_url }}">

# Catalog

<div class="approval-intro">
  <p>
    Open <strong>Developer Portal → Catalog</strong> (<code>/developer-portal</code>)
    to discover, manage, and govern Kubernetes packages and Helm charts across your organization.
    The dashboard loads live marketplace data—install counts, advisories, and trends—not static demo metrics.
  </p>
</div>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why a catalog?</strong>
    <p>
      It gives platform teams one place to standardize what developers can install (observability, GitOps,
      policy engines, OpenCost, and other add-ons), trace package health, and connect installs to
      <strong>Governance</strong> policies before changes reach clusters.
    </p>
  </div>
</div>

<section class="approval-section approval-section-request-types" markdown="1">

## What the catalog covers

Entries are driven by the <strong>marketplace</strong> and connected repository sources:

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
      <td><strong>Marketplace package</strong></td>
      <td>
        A plugin or stack published in Kaptan Marketplace (Helm chart, operator bundle, or platform blueprint)
        that tenants can install onto registered clusters
      </td>
      <td>Package name, version, publisher, category (e.g. observability, security)</td>
    </tr>
    <tr>
      <td><strong>Repository-sourced chart</strong></td>
      <td>
        Packages whose metadata references a Helm or Git repository you connected under
        <strong>Administration → Integrations → Source control</strong>
      </td>
      <td>Repository URL, branch or chart path</td>
    </tr>
    <tr>
      <td><strong>Cluster plugin</strong></td>
      <td>
        Custom or catalog-defined cluster plugins (see <strong>Developer Portal → Plugins</strong> /
        <code>/marketplace</code>) installed per fleet cluster
      </td>
      <td>Cluster target, namespace, plugin contract</td>
    </tr>
  </tbody>
</table>

</section>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Catalog vs Plugins marketplace</strong>
    <p>
      <strong>Catalog</strong> is the FinOps-style dashboard (KPIs, security overview, activity).
      <strong>Plugins</strong> (<code>/marketplace</code>) is where operators run install, upgrade, and uninstall flows.
      Use <strong>Browse Catalog</strong> on the overview to jump to the <strong>Packages</strong> tab; use
      <strong>Settings → Plugins marketplace</strong> for full install UX.
    </p>
  </div>
</div>

<div class="approvals-page">

  <section class="approval-section" id="using-catalog">

    <div class="approval-section-heading">
      <span class="approval-section-number">01</span>
      <div>
        <h2>Using the Catalog page</h2>
        <p>Navigate views, filters, and live dashboard panels.</p>
      </div>
    </div>

    <p>
      The Catalog page title is <strong>Catalog</strong> with the subtitle
      <em>Discover, manage and govern Kubernetes packages and Helm charts.</em>
      Data is loaded from <code>/api/marketplace/dashboard</code> for the selected time window
      (query param <code>window</code>, default <strong>30d</strong>).
    </p>

    <div class="approval-feature-grid">

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-purple">
          <span aria-hidden="true">▤</span>
        </div>
        <h3>Overview</h3>
        <p>
          KPI tiles, category donut, growth trend, top packages, security ring, repository sources,
          AI insights, and recent activity. Use <strong>Refresh</strong> to reload live data.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-blue">
          <span aria-hidden="true">◷</span>
        </div>
        <h3>Packages</h3>
        <p>
          Searchable table of all catalog packages: publisher, category, installs, version, status
          (<strong>Installed</strong>, <strong>Update available</strong>, or <strong>Available</strong>),
          and source.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-green">
          <span aria-hidden="true">⌕</span>
        </div>
        <h3>Repositories, Policies &amp; Settings</h3>
        <p>
          <strong>Repositories</strong> — chart/repo sources and links to source-control integrations.
          <strong>Policies</strong> — install governance and plugin allow-list.
          <strong>Settings</strong> — shortcuts to Marketplace, Source control, and Governance.
        </p>
      </article>

    </div>

    <h3 class="approval-subheading">Overview KPIs</h3>

    <div class="approval-field-grid">
      <div><strong>Total Packages</strong><span>Count in the tenant catalog with period-over-period trend.</span></div>
      <div><strong>Installed Packages</strong><span>Currently installed across the fleet.</span></div>
      <div><strong>Adoption Rate</strong><span>Installed ÷ total packages in the window.</span></div>
      <div><strong>Updates Available</strong><span>Newer versions published for installed packages.</span></div>
      <div><strong>Security Advisories</strong><span>Known CVE or advisory hits requiring review.</span></div>
      <div><strong>Time window</strong><span>Calendar selector in the header; trends compare to the previous window.</span></div>
      <div><strong>Browse Catalog</strong><span>Primary action — switches to the Packages tab (<code>?view=packages</code>).</span></div>
      <div><strong>URL params</strong><span><code>view</code> (tab) and <code>window</code> are reflected in the address bar.</span></div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Live banner</strong>
        <p>
          When data is healthy, a live banner summarizes marketplace packages, installs, and advisories.
          If the API fails, the page shows <strong>Catalog unavailable</strong> with <strong>Retry</strong>—no fabricated package counts.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="catalog-views">

    <div class="approval-section-heading">
      <span class="approval-section-number">02</span>
      <div>
        <h2>Catalog views (tabs)</h2>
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
            <td>Executive snapshot: growth, publishers, security, activity</td>
            <td>Open <strong>Top Packages</strong> or <strong>View All</strong> on publishers/sources</td>
          </tr>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-workflow" aria-hidden="true">⚙</span>
                Packages
              </span>
            </td>
            <td>Full inventory table with install and version status</td>
            <td>Install or upgrade from <strong>Plugins marketplace</strong></td>
          </tr>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-policy" aria-hidden="true">▤</span>
                Repositories
              </span>
            </td>
            <td>Where charts are sourced; inferred URLs plus integration hooks</td>
            <td><strong>Manage repository connections</strong> → Source control</td>
          </tr>
          <tr>
            <td><strong>Policies</strong></td>
            <td>Install policies and plugin allow-list entry points</td>
            <td><strong>Install policies</strong> → Governance; <strong>Plugin allow-list</strong> → Marketplace</td>
          </tr>
          <tr>
            <td><strong>Settings</strong></td>
            <td>Plugins marketplace, Source control, Governance policies</td>
            <td>Configure integrations before broad self-service</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="approval-section" id="install-flow">

    <div class="approval-section-heading">
      <span class="approval-section-number">03</span>
      <div>
        <h2>How package installation works</h2>
        <p>From catalog discovery to cluster changes—with policy enforcement.</p>
      </div>
    </div>

    <div class="approval-flow" aria-label="Catalog install process">

      <div class="approval-flow-step">
        <span class="approval-flow-index">01</span>
        <strong>Discover in Catalog</strong>
        <span class="approval-flow-caption">Overview or Packages tab</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-yellow">
        <span class="approval-flow-index">02</span>
        <strong>Open Plugins marketplace</strong>
        <span class="approval-flow-caption">Select cluster target</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-purple">
        <span class="approval-flow-index">03</span>
        <strong>Plan &amp; policy check</strong>
        <span class="approval-flow-caption">OPA / Gatekeeper / Kyverno</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-green">
        <span class="approval-flow-index">04</span>
        <strong>Install or upgrade</strong>
        <span class="approval-flow-caption">Helm apply to cluster</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-blue">
        <span class="approval-flow-index">05</span>
        <strong>Reflect in Catalog</strong>
        <span class="approval-flow-caption">Installed · activity feed</span>
      </div>

    </div>

    <div class="approval-outcome-grid">
      <div class="approval-outcome-card approval-outcome-success">
        <strong>✓ Installed</strong>
        <p>Package status shows <strong>Installed</strong>; KPIs and adoption rate update on refresh.</p>
      </div>
      <div class="approval-outcome-card approval-outcome-danger">
        <strong>✕ Blocked by policy</strong>
        <p>Install does not proceed when policy evaluation returns <strong>Blocked</strong>; fix policy or request an exception.</p>
      </div>
    </div>

    <p>
      Many teams install observability from here (for example <strong>OpenCost</strong> or the Kaptan observability stack)
      so <strong>Optimize</strong> and <strong>Operations Hub</strong> cost panels can receive real allocation data.
    </p>

    <div class="approval-callout approval-callout-warning">
      <span class="approval-callout-symbol" aria-hidden="true">!</span>
      <div>
        <strong>Cluster must be connected</strong>
        <p>
          Installs target clusters registered in <strong>Platform → Fleet</strong>. Disconnected clusters cannot
          receive marketplace releases.
        </p>
      </div>
    </div>

    <h3 class="approval-subheading">Security overview panel</h3>

    <p>
      The Overview tab shows a <strong>Security Overview</strong> ring: healthy packages vs
      <strong>Deprecated</strong> vs <strong>Vulnerable</strong> counts. Triage advisories from KPIs or
      <strong>AI Insights</strong>, then review affected rows on the Packages tab.
    </p>

  </section>

  <section class="approval-section" id="governance">

    <div class="approval-section-heading">
      <span class="approval-section-number">04</span>
      <div>
        <h2>Governance and policies</h2>
        <p>Control what the catalog may install.</p>
      </div>
    </div>

    <div class="approval-pac-panel">
      <div class="approval-pac-panel-header">
        <span class="approval-pac-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Install policies</h3>
          <span class="approval-mini-label">GOVERNANCE</span>
        </div>
      </div>

      <p>
        The <strong>Policies</strong> tab links to <strong>Governance</strong> for OPA, Gatekeeper, and Kyverno
        rules that gate deploy and apply operations—including marketplace installs when evaluation is enabled.
      </p>

      <div class="approval-outcome-grid">
        <div class="approval-outcome-card approval-outcome-success">
          <strong>✓ Allowed</strong>
          <p>Install proceeds; activity appears under <strong>Recent Activity</strong>.</p>
        </div>
        <div class="approval-outcome-card approval-outcome-danger">
          <strong>✕ Denied</strong>
          <p>Cluster state unchanged; review policy report in Governance or workflow pending actions.</p>
        </div>
      </div>
    </div>

    <p>
      Use the <strong>Plugin allow-list</strong> on the Policies tab to restrict which marketplace packages
      operators may install. Pair with signed-chart requirements described in Governance settings.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Related developer surfaces</strong>
        <p>
          <strong>My applications</strong>, <strong>GitOps</strong>, and <strong>Pipelines</strong> live alongside
          Catalog under Developer Portal for application lifecycle—not the same as Helm marketplace packages.
        </p>
        <a class="approval-inline-link" href="{{ '/kaptan/developer-portal/applications/' | relative_url }}">
          My applications →
        </a>
      </div>
    </div>

  </section>

  <section class="approval-section" id="package-lifecycle">

    <div class="approval-section-heading">
      <span class="approval-section-number">05</span>
      <div>
        <h2>Package status lifecycle</h2>
        <p>How rows appear in the Packages table.</p>
      </div>
    </div>

    <p>Package rows commonly use the following statuses.</p>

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
            <td><span class="approval-status approval-status-pending">Available</span></td>
            <td>Published in the catalog but not installed on any targeted cluster in scope.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-approved">Installed</span></td>
            <td>Active install matches the catalog version on at least one cluster.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-pending">Update available</span></td>
            <td>Installed, but a newer chart or app version is published—listed in <strong>Updates Available</strong> KPI.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-auto">Healthy</span></td>
            <td>No deprecated or vulnerable flags in the security overview for that package.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-emergency">Deprecated</span></td>
            <td>Publisher marked deprecation; plan migration via Packages or Marketplace.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-rejected">Vulnerable</span></td>
            <td>Matches a security advisory; prioritize upgrade or removal.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-canceled">Removed</span></td>
            <td>Uninstalled from clusters; may still appear in activity history until the next sync.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Scorecards (IDP API)</strong>
        <p>
          The platform also exposes an Internal Developer Portal service catalog with maturity
          <strong>scorecards</strong> for PAC apps, GitOps apps, and blueprints via <code>/api/v1/idp/*</code>.
          The Catalog UI emphasized here is the marketplace dashboard developers use day to day.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="who-can-manage">

    <div class="approval-section-heading">
      <span class="approval-section-number">06</span>
      <div>
        <h2>Who can browse and install?</h2>
        <p>Roles and integration permissions.</p>
      </div>
    </div>

    <h3 class="approval-subheading">Typical permissions</h3>

    <div class="approval-permission-grid">

      <article class="approval-permission-card">
        <code>kube:read</code>
        <p>
          View Catalog and marketplace metadata when signed in with platform access (Viewer+ on many tenants).
        </p>
      </article>

      <article class="approval-permission-card">
        <code>integrations:manage</code>
        <p>
          Connect source-control and cloud integrations that feed repository-sourced charts.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>clusters:write</code> / <code>kube:cluster:write</code>
        <p>
          Required for marketplace installs that mutate cluster state (typically Admin or delegated Member).
        </p>
      </article>

      <article class="approval-permission-card">
        <code>policies:write</code>
        <p>
          Configure Governance rules and catalog install policies linked from the Policies tab.
        </p>
      </article>

    </div>

    <p>
      Organization <strong>Owner</strong> and <strong>Admin</strong> roles can configure integrations,
      marketplace allow-lists, and policies. <strong>Members</strong> may install when RBAC and policy allow.
      <strong>Viewers</strong> browse Catalog read-only.
    </p>

    <span class="approval-permission-section">
      <h3>Developer Portal navigation</h3>
      <ul class="approval-detail-list">
        <li><strong>Catalog</strong> — this page; discovery and health.</li>
        <li><strong>My applications</strong> — registered app workloads and ownership.</li>
        <li><strong>GitOps</strong> — sync from connected Git repositories.</li>
        <li><strong>Pipelines</strong> — workflow runs with approval gates.</li>
        <li><strong>Plugins</strong> — install/uninstall UX for marketplace items.</li>
      </ul>
    </span>

    <aside class="approval-tip-card">
      <div class="approval-tip-heading">
        <div>
          <span class="approval-tip-eyebrow">RECOMMENDED CONFIGURATION</span>
          <h3>Standardize platform add-ons</h3>
        </div>
      </div>

      <p>
        Publish a short allow-list of charts (ingress, metrics, OpenCost, policy agents) via Catalog Policies,
        then point developers to <strong>Browse Catalog</strong> instead of ad hoc Helm installs.
      </p>

      <p>
        Connect Git-backed chart repos under <strong>Source control</strong> so repository sources in Catalog
        reflect your golden paths.
      </p>

      <p>
        After installs, verify adoption on the Overview KPIs and chase <strong>Updates Available</strong> during
        maintenance windows.
      </p>
    </aside>

  </section>

  <section class="approval-section approval-section-last" id="catalog-activity">

    <div class="approval-section-heading">
      <span class="approval-section-number">07</span>
      <div>
        <h2>Activity and insights</h2>
        <p>Stay current without leaving the catalog.</p>
      </div>
    </div>

    <p>
      <strong>Recent Activity</strong> lists install, upgrade, and failure events with timestamps.
      <strong>AI Insights</strong> highlights adoption changes, pending updates, and open advisories with links
      to the Packages tab (<code>?view=packages</code>).
    </p>

    <div class="approval-notification-grid">
      <div class="approval-notification-item">
        <span class="approval-notification-icon">◉</span>
        <div>
          <strong>In-app</strong>
          <p>Catalog activity rows and governance notifications for blocked installs.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">✉</span>
        <div>
          <strong>Advisories</strong>
          <p>Security advisories KPI and vulnerable package counts on Overview.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">↗</span>
        <div>
          <strong>Integrations</strong>
          <p>Email, Slack, or Teams when configured under Administration notification policies.</p>
        </div>
      </div>
    </div>

    <p>
      Platform operators should align catalog advisories with <strong>Security → Vulnerabilities</strong> for
      cluster-wide posture—not only chart metadata.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Refresh and windows</strong>
        <p>
          Changing the header time window refetches dashboard metrics and updates sparklines on KPIs.
          Deep links preserve tab and window—for example
          <code>/developer-portal?view=packages&amp;window=7d</code>.
        </p>
      </div>
    </div>

  </section>

  <footer class="approval-page-footer">
    <span class="approval-footer-mark" aria-hidden="true">✓</span>
    <div>
      <strong>Self-service with guardrails</strong>
      <p>
        Use Catalog to discover what is installed, what is outdated, and what is risky—then install through
        Marketplace with policy checks and fleet-connected clusters.
      </p>
    </div>
  </footer>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/optimize/cost-explorer/' | relative_url }}">
        ← Cost Explorer
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/developer-portal/plugins/' | relative_url }}">
        Plugins marketplace →
    </a>

</div>

