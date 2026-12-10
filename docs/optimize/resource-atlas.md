---
layout: default
nav_order: 2
parent: Optimize
title: Resource Atlas
permalink: /kaptan/optimize/resource-atlas/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">◈</div>
      <span class="cost-eyebrow">OPTIMIZE / RESOURCE ATLAS</span>
    </div>

    <h1>Resource Atlas</h1>

    <p class="cost-hero-description">
      See every major workload on your scoped cluster with CPU and memory requests,
      estimated monthly allocation, and optimization flags—so you can prioritize
      rightsizing, scheduling, and cost follow-up before spend drifts.
    </p>

    <div class="cost-hero-tags">
      <span>Workload inventory</span>
      <span>Namespace allocation</span>
      <span>Missing requests</span>
      <span>Shutdown eligible</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Optimize → Resource Atlas</strong> (<code>/optimize/resource-atlas</code>).
      The dashboard loads from <code>/api/finops/resource-atlas/dashboard</code> with
      <code>window</code> (default <strong>30d</strong>) and optional <code>clusterId</code>
      from your workspace cluster filter. Pick a <strong>connected fleet cluster</strong>,
      choose a time window, and review KPIs, charts, and the paginated workload table.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>Read access</h3>
          <code>Signed-in user</code>
          <p>View Resource Atlas when authenticated; cluster scope respects workspace and RBAC filters.</p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Remediation</h3>
          <code>kube:write</code> / Admin
          <p>Apply rightsizing, schedules, and policy changes from Recommendations, Smart Scheduling, and Governance.</p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why Resource Atlas?</h3>
        <p>
          It answers “what is running and what does it cost to carry?” at workload granularity.
          Allocation uses FinOps inventory (and <strong>OpenCost</strong> when reachable); unlike
          <strong>Cost Explorer</strong>, Atlas focuses on workload rows and optimization flags—not cloud billing connectors or chargeback invoices.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="inventory-scope">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>What appears in the atlas</h2>
        <p>Inventory sources and cost estimates.</p>
      </div>
    </div>

    <p>
      The backend scans connected cluster inventory for <strong>Deployments</strong> and
      <strong>StatefulSets</strong>, aggregates CPU and memory <strong>requests</strong>, and attaches
      monthly allocation estimates. The API reports <code>source</code> (for example inventory-based
      estimate vs <code>opencost</code>) and <code>currency</code> (default USD).
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Cluster and window</h3>
          <p>Scope the atlas before comparing namespaces.</p>
        </div>
      </div>

      <p>
        Use the platform <strong>cluster</strong> selector so <code>clusterId</code> is sent on the dashboard request.
        Without a connected cluster, insights prompt you to register fleet capacity under
        <strong>Platform → Fleet</strong>.
      </p>

      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>Last 24 Hours</strong>
          <span><code>window=24h</code></span>
        </div>
        <div class="cost-schedule-item">
          <strong>Last 7 / 30 / 90 Days</strong>
          <span>Compare KPI trends vs the prior window.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Refresh</strong>
          <span>Reload inventory after deploys or OpenCost install.</span>
        </div>
      </div>
    </div>

    <h3 class="cost-subheading">Estimate fidelity</h3>

    <div class="cost-engine-grid">
      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">INVENTORY ESTIMATE</span>
        </div>
        <h3>Request-based allocation</h3>
        <p>Monthly figures derived from workload requests and FinOps inventory when OpenCost allocation is not yet available.</p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">WHEN INSTALLED</span>
        </div>
        <h3>OpenCost allocation</h3>
        <p>
          Install <strong>OpenCost</strong> (with Prometheus) from <strong>Developer Portal → Plugins</strong>
          for richer allocation; <strong>Cost Explorer</strong> burn charts benefit most from daily OpenCost series.
        </p>
      </article>
    </div>

  </section>

  <section class="cost-section" id="overview-panels">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Dashboard panels</h2>
        <p>KPIs and charts above the workload table.</p>
      </div>
    </div>

    <p>
      Resource Atlas is a <strong>single-page</strong> view (no result tabs). Header actions: search filter,
      time window, and refresh.
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>KPI strip</h3>
        <p>Workloads, Namespaces, Est. monthly, Missing requests, Shutdown eligible, CPU requested (+ memory subtext).</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">☁</span>
        <h3>Cost by kind</h3>
        <p>Donut of estimated spend grouped by workload kind (Deployment, StatefulSet, etc.).</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">⇄</span>
        <h3>Top namespaces</h3>
        <p>Bar list of highest-allocation namespaces for the window.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">⚑</span>
        <h3>Insights</h3>
        <p>Guidance when disconnected, empty inventory, or missing requests—with links to Fleet, Recommendations, or Plugins.</p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">▤</span>
        <h3>Workload inventory</h3>
        <p>Paginated table (10 per page) with namespace, name, kind, replicas, requests, est. monthly, and flags.</p>
      </article>

    </div>

    <div class="cost-note">
      <strong>Operations Hub link</strong>
      <p>
        Home overview KPIs can deep-link workloads to Resource Atlas—use the same cluster scope here as on the
        <strong>Kubernetes Operations Hub</strong> for consistent counts.
      </p>
    </div>

  </section>

  <section class="cost-section" id="atlas-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How it works</h2>
        <p>From cluster connection to optimization follow-up.</p>
      </div>
    </div>

    <p>
      FinOps loads workload cost inventory for the tenant cluster, builds namespace and kind rollups,
      and surfaces rows with optimization flags for downstream Optimize modules.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>Connect cluster</strong>
        <p>Register fleet cluster; agent online.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>Inventory workloads</strong>
        <p>Scan Deployments and StatefulSets.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>Allocate cost</strong>
        <p>Estimate monthly $ per workload and namespace.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Act on flags</strong>
        <p>Recommendations, scheduling, Cost Explorer drill-down.</p>
      </article>

    </div>

  </section>

  <section class="cost-section" id="workload-table">

    <div class="cost-section-heading">
      <span class="cost-section-number">04</span>
      <div>
        <h2>Workload inventory columns</h2>
        <p>How to read each row.</p>
      </div>
    </div>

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
            <td><strong>Namespace</strong></td>
            <td>Kubernetes namespace for the workload.</td>
          </tr>
          <tr>
            <td><strong>Workload</strong></td>
            <td>Resource name; links into the Resources explorer for drill-down.</td>
          </tr>
          <tr>
            <td><strong>Kind</strong></td>
            <td>Deployment, StatefulSet, or other inventoried kind.</td>
          </tr>
          <tr>
            <td><strong>Replicas</strong></td>
            <td><code>ready/total</code> replica counts from the cluster.</td>
          </tr>
          <tr>
            <td><strong>CPU req / Mem req</strong></td>
            <td>Summed container requests for the workload.</td>
          </tr>
          <tr>
            <td><strong>Est. monthly</strong></td>
            <td>Allocation estimate in the dashboard currency.</td>
          </tr>
          <tr>
            <td><strong>Flags</strong></td>
            <td><code>missing-requests</code>, <code>shutdown-eligible</code>, optional environment label.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>Search filter</h3>
      <p>
        The header search matches <strong>namespace</strong>, <strong>workload name</strong>,
        <strong>kind</strong>, or <strong>environment</strong> substring—pagination applies to filtered results.
      </p>
    </div>

  </section>

  <section class="cost-section" id="atlas-capabilities">

    <div class="cost-section-heading">
      <span class="cost-section-number">05</span>
      <div>
        <h2>What you can do</h2>
        <p>Inventory-driven FinOps workflows.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>From Resource Atlas</h3>

        <ul class="cost-check-list">
          <li>Compare namespace and kind spend mix before monthly reviews.</li>
          <li>Find workloads with <strong>missing CPU/memory requests</strong> that skew rightsizing confidence.</li>
          <li>Identify <strong>shutdown-eligible</strong> workloads for Smart Scheduling candidates.</li>
          <li>Jump to <strong>Optimize → Recommendations</strong> when insights warn about request gaps.</li>
          <li>Open <strong>Optimize → Cost Explorer</strong> for burn trends and segregation when OpenCost is live.</li>
          <li>Cross-check fleet totals on <strong>Optimize Overview</strong> and Operations Hub cost panels.</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>Flag meanings</h3>
        </div>

        <ul>
          <li><strong>missing-requests</strong> — one or more pods lack CPU or memory requests.</li>
          <li><strong>shutdown-eligible</strong> — candidate for off-hours or scale-to-zero style scheduling rules.</li>
          <li><strong>environment</strong> — optional attribution label when present on workload metadata.</li>
          <li>Empty table with connected cluster — wait for inventory scan or deploy stateful workloads.</li>
        </ul>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="atlas-permissions">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>Permissions and scope</h2>
        <p>Who can view and who can change workloads.</p>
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
            <td><strong>Authenticated tenant user</strong></td>
            <td>Call FinOps dashboard APIs including Resource Atlas (read-only analytics).</td>
          </tr>
          <tr>
            <td><code>kube:read</code></td>
            <td>Typical minimum to explore cluster-linked FinOps and Resources views.</td>
          </tr>
          <tr>
            <td><strong>Cluster scope</strong></td>
            <td>Federated access limits which <code>clusterId</code> values return data.</td>
          </tr>
          <tr>
            <td><strong>Admin</strong></td>
            <td>Configure FinOps schedules, billing sources (<strong>Cost Sources</strong>), and Plugins installs.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="cost-section" id="atlas-related">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Related Optimize surfaces</h2>
        <p>Where to go after triage.</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>Not a billing or IaC scanner</h3>
        <p>
          Resource Atlas does <strong>not</strong> run Terraform/Infracost stack scans or sync AWS CUR exports.
          Use <strong>Cost Sources</strong> for billing ingestion health and <strong>Cost Explorer</strong> for
          allocation burn and savings projections.
        </p>
        <p>
          For policy guardrails on resource requests, pair missing-request fixes with
          <strong>Optimize → Rules &amp; Policies</strong> and <strong>Security → Governance</strong>.
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended starting point</strong>
      </div>
      <p>
        Connect one non-production cluster, confirm workloads appear in the table, install OpenCost if you need
        finance-grade allocation in Cost Explorer, then chase <strong>missing-requests</strong> flags before enabling
        aggressive Smart Scheduling profiles.
      </p>
    </div>

  </section>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/optimize/overview/' | relative_url }}">
       ← Optimize Overview
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/optimize/cost-explorer/' | relative_url }}">
       Cost Explorer →
    </a>

</nav>
