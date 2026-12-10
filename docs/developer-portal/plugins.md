---
layout: default
nav_order: 5
parent: Developer Portal
title: Plugins
permalink: /kaptan/developer-portal/plugins/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">◈</div>
      <span class="cost-eyebrow">DEVELOPER PORTAL / PLUGINS</span>
    </div>

    <h1>Plugins</h1>

    <p class="cost-hero-description">
      Discover, install, and lifecycle-manage in-cluster platform plugins and operators—observability,
      policy, security, autoscaling, GitOps tooling, and custom stacks—on clusters registered in your fleet.
    </p>

    <div class="cost-hero-tags">
      <span>Marketplace catalog</span>
      <span>In-cluster operators</span>
      <span>Install ledger</span>
      <span>Custom YAML plugins</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Developer Portal → Plugins</strong> (<code>/marketplace</code>). The dashboard loads
      <code>/api/marketplace/apps</code> (catalog) and <code>/api/marketplace/installs</code> (tenant install ledger).
      Pick a <strong>cluster</strong> from the platform scope selector, choose a package, then install to a target
      <strong>namespace</strong> on that cluster. Monitoring, FinOps, and vulnerabilities surfaces deep-link here when a
      required plugin (for example Prometheus or OpenCost) is missing.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>Read access</h3>
          <code>Signed-in user</code>
          <p>Browse the catalog, KPIs, advisories, installed inventory, and activity history.</p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Management access</h3>
          <code>integrations:manage</code>
          <p>Create custom plugins, install, upgrade, edit manifests, and uninstall (Owner or Admin also allowed).</p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why Plugins in Kaptan?</h3>
        <p>
          Platform features often depend on cluster add-ons. Plugins centralizes discovery, governed install/uninstall,
          version advisories, and an auditable ledger so teams can enable Prometheus, policy engines, cost agents, and
          more without leaving the control plane.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="catalog-and-install">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>Catalog and installation</h2>
        <p>Install built-in packages or bring your own manifest.</p>
      </div>
    </div>

    <p>
      Use <strong>Create Cluster Plugin</strong>, <strong>Install from YAML</strong>, or the row
      <strong>Install</strong> action on the Overview tab. The <strong>Catalog</strong> tab opens the full
      operational installer (<code>?view=catalog&amp;app=&lt;id&gt;&amp;intent=install</code>) with version,
      image, namespace, manifest preview, and wizards for stacks such as the <strong>Kaptan Observability Stack</strong>.
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Install paths</h3>
          <p>Choose how you want to deploy a plugin.</p>
        </div>
      </div>

      <p>
        Guided install uses generated manifests from the catalog. <strong>Install from YAML</strong> and
        <strong>Edit manifest</strong> let operators preview, edit, and apply Kubernetes YAML.
        Tenant-defined plugins follow the public contract at
        <code>/samples/custom-cluster-plugin-contract.yaml</code>.
      </p>

      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>Guided install</strong>
          <span>Pick version, namespace, and options in the catalog workspace.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>YAML apply</strong>
          <span>Review or edit the manifest, then apply to the scoped cluster.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Custom plugin</strong>
          <span>Register a new marketplace app with your stack definition.</span>
        </div>
      </div>
    </div>

    <h3 class="cost-subheading">Package categories</h3>

    <div class="cost-engine-grid">
      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">BUILT-IN CATALOG</span>
        </div>
        <h3>Curated plugins</h3>
        <p>
          CI/CD, Security, Quality, Autoscaling, Networking, Observability, Policy, Backup, Infrastructure,
          Registry, Operations, and GitOps categories—plus tenant <strong>Custom</strong> packages.
        </p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">DOWNSTREAM</span>
        </div>
        <h3>Platform integration</h3>
        <p>
          FinOps (OpenCost), Monitoring (Prometheus), vulnerabilities (Trivy), autoscaling advisors, and
          Integration Hub blueprints install or reference packages from this catalog.
        </p>
      </article>
    </div>

    <p>
      Installs target the <strong>cluster</strong> in your current workspace scope. Namespace lists come from the live
      cluster API; when <code>default</code> exists it is preferred. A connected apiserver is required—otherwise install
      actions fail with cluster connectivity errors.
    </p>

  </section>

  <section class="cost-section" id="overview-panels">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Overview dashboard</h2>
        <p>KPIs and charts on the default <strong>Overview</strong> tab.</p>
      </div>
    </div>

    <p>
      Overview combines KPI tiles, adoption charts, and a searchable package browser with detail panel.
      Use <strong>Refresh</strong> to reload catalog and ledger data.
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>KPI strip</h3>
        <p>Total Packages, Installed, Advisories, Adoption %, Updates Available, Active Publishers—with trends where ledger/history allows.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">⚑</span>
        <h3>Catalog adoption by category</h3>
        <p>Installed vs total packages per category (top categories).</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">☁</span>
        <h3>Installation trend</h3>
        <p>Installed and uninstalled counts replayed from the install ledger (≈29 days).</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">⇄</span>
        <h3>Install status</h3>
        <p>Donut of Available, Installed, and Failed packages.</p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">▤</span>
        <h3>Package browser</h3>
        <p>Category chips, search, status filter, pagination, and side panel (Overview, Provision, Versions, Manifest).</p>
      </article>

    </div>

    <div class="cost-note">
      <strong>Legacy URLs</strong>
      <p>
        <code>?view=dashboard</code> maps to Overview. The legacy <code>?tab=</code> query opens the Catalog tab.
        Tab navigation uses <code>?view=</code> with ids such as <code>catalog</code>, <code>installed</code>,
        <code>advisories</code>, <code>configuration</code>, and <code>activity</code>.
      </p>
    </div>

  </section>

  <section class="cost-section" id="plugins-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How it works</h2>
        <p>From catalog selection to cluster reconcile.</p>
      </div>
    </div>

    <p>
      Kaptan resolves the catalog entry, builds or accepts manifests, applies resources through the cluster agent,
      and records the outcome in <code>marketplace_installs</code> for the tenant.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>Select package</strong>
        <p>Choose built-in or custom app; pick version and namespace.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>Preview manifest</strong>
        <p>Review YAML or complete a stack wizard (for example observability).</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>Apply to cluster</strong>
        <p>Backend applies objects; partial failures may show as Failed or degraded.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Ledger &amp; advise</strong>
        <p>Install row updated; advisories flag updates, failures, or decommissioning versions.</p>
      </article>

    </div>

  </section>

  <section class="cost-section" id="plugins-tabs">

    <div class="cost-section-heading">
      <span class="cost-section-number">04</span>
      <div>
        <h2>Page tabs</h2>
        <p>Explore plugin views (<code>?view=</code> on <code>/marketplace</code>).</p>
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
            <td>KPIs, adoption and distribution charts, installation trend, status donut, full package browser.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Catalog</strong></td>
            <td>Embedded marketplace workspace: install, upgrade, uninstall, manifest editor, custom plugin create.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Installed</strong></td>
            <td>Installed-only browser with the same detail panel and manage actions.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Advisories</strong></td>
            <td>Failed installs, decommissioning versions, and available updates with Resolve shortcuts.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Configuration</strong></td>
            <td>Table of installed plugins: namespace, version, image, resource count, actor, manifest edit.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Activity &amp; Logs</strong></td>
            <td>Ledger-derived events: Installed, Updated, Failed, Uninstalled with actor and detail.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>Package table columns</h3>
      <p>
        Rows show <strong>Package</strong> (logo and name), <strong>Category</strong>, <strong>Version</strong>,
        container <strong>Image</strong>, <strong>Publisher</strong>, and <strong>Status</strong>
        (Available, Installed, Failed). Status pills and update badges reflect ledger and catalog state.
      </p>

      <div class="cost-table-wrapper">
        <table class="cost-table">
          <thead>
            <tr>
              <th>Detail panel tab</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Overview</td>
              <td>Description, default version, version count, namespace, image.</td>
            </tr>
            <tr>
              <td>Provision</td>
              <td>Installed version, namespace, resource count, installed by, last change time.</td>
            </tr>
            <tr>
              <td>Versions</td>
              <td>All catalog versions; decommissioning labels when applicable.</td>
            </tr>
            <tr>
              <td>Manifest</td>
              <td>Open manifest editor (install preview or edit deployed manifest).</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </section>

  <section class="cost-section" id="plugins-capabilities">

    <div class="cost-section-heading">
      <span class="cost-section-number">05</span>
      <div>
        <h2>Plugin capabilities</h2>
        <p>Operate the marketplace safely at scale.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>What you can do</h3>

        <ul class="cost-check-list">
          <li>Browse categorized built-in packages and tenant-published custom plugins.</li>
          <li>Install, upgrade, re-apply manifests, and uninstall on the scoped cluster (<code>integrations:manage</code> or admin).</li>
          <li>Create a <strong>Cluster Plugin</strong> with the custom stack form and contract sample.</li>
          <li>Run multi-step wizards for complex stacks (for example observability with Prometheus sharing options).</li>
          <li>Filter by category, search by name, and sort the package table.</li>
          <li>Resolve advisories: retry failed installs, upgrade decommissioning versions, apply pending updates.</li>
          <li>Review install/uninstall history on <strong>Activity &amp; Logs</strong> for audit and troubleshooting.</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>Advisory types</h3>
        </div>

        <ul>
          <li><strong>Critical</strong> — last install failed (detail from ledger).</li>
          <li><strong>Warning</strong> — installed version is decommissioning.</li>
          <li><strong>Info</strong> — newer catalog version available.</li>
          <li>Presence reconcile may mark installs failed if workloads disappear from the cluster.</li>
        </ul>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="plugins-permissions">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>Permissions</h2>
        <p>Who can change cluster plugin state.</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Role / permission</th>
            <th>Capability</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Viewer / Member</strong> (default)</td>
            <td>View Plugins dashboard, catalog, advisories, configuration, and activity.</td>
          </tr>
          <tr>
            <td><code>integrations:manage</code></td>
            <td>Install, uninstall, create custom plugins, edit manifests, and publish version changes.</td>
          </tr>
          <tr>
            <td><strong>Owner / Admin</strong></td>
            <td>Same as integrations manage for cluster plugins; full tenant administration elsewhere.</td>
          </tr>
          <tr>
            <td><strong>Cluster registration</strong></td>
            <td>Installs require a registered, connected cluster in fleet scope (<strong>Administration → Integrations → Cluster registration</strong>).</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="cost-section" id="advisories-and-failures">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Advisories and failures</h2>
        <p>When installs degrade or versions retire.</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>Failed or missing workloads</h3>
        <p>
          A <strong>Failed</strong> status on a package means the ledger recorded a failed install or reconcile.
          Open <strong>Configure</strong> or the Catalog tab to reinstall or uninstall. If another plugin removed
          shared resources, the platform may suggest reinstalling from Plugins.
        </p>
        <p>
          <strong>Decommissioning</strong> versions surface as warnings—upgrade before the scheduled date when shown.
          The catalog supports version labels and optional decommission notifications for admins.
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended starting point</strong>
      </div>
      <p>
        Register and connect a <strong>non-production cluster</strong>, install <strong>Observability</strong> or
        <strong>Prometheus</strong> if you plan to use Monitoring, then add policy or cost plugins as your FinOps and
        Governance workflows require.
      </p>
    </div>

  </section>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/developer-portal/pipelines/' | relative_url }}">
       ← Pipelines
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/artificial-intelligence/aiops/' | relative_url }}">
       AIOps →
    </a>

</nav>
