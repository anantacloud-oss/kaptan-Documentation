---
layout: default
nav_order: 7
parent: Optimize
title: Autoscaling
permalink: /kaptan/optimize/autoscaling/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">◈</div>
      <span class="cost-eyebrow">OPTIMIZE / CAPACITY</span>
    </div>

    <h1>Autoscaling</h1>

    <p class="cost-hero-description">
      Review Horizontal Pod Autoscaler (HPA) inventory, readiness against desired
      replicas, and the health of supporting autoscaler integrations across
      your connected Kubernetes clusters — from one Optimize view.
    </p>

    <div class="cost-hero-tags">
      <span>HPA inventory</span>
      <span>Replica readiness</span>
      <span>Prometheus metrics</span>
      <span>VPA &amp; KEDA</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Optimize → Autoscaling</strong> for live
      <strong>HPA inventory</strong>, namespace distribution,
      <strong>integrations posture</strong> (HPA, Prometheus, VPA, KEDA),
      and actionable <strong>insights</strong>.
      Connect a cluster, pick a <strong>time window</strong> for KPI trends,
      and use <strong>Open HPA explorer</strong> to drill into individual
      <code>HorizontalPodAutoscaler</code> resources.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>View autoscaling</h3>
          <code>Signed-in tenant user</code>
          <p>
            Load the dashboard, browse tabs, and read HPA rows when a cluster
            is connected (<code>GET /api/finops/autoscaling/dashboard</code>).
          </p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Change the estate</h3>
          <code>Cluster &amp; marketplace actions</code>
          <p>
            Create or edit HPAs in the cluster, install Prometheus, VPA,
            Goldilocks, or KEDA from <strong>Marketplace</strong>, and register
            clusters under <strong>Clusters</strong>.
          </p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why autoscaling visibility?</h3>
        <p>
          HPAs only save cost and improve reliability when metrics, targets,
          and replica bounds are healthy. This page surfaces whether HPAs are
          at desired scale, which namespaces rely on autoscaling, and whether
          metrics-backed integrations (especially Prometheus) are reachable —
          without fabricating inventory when the cluster is disconnected.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="as-page-chrome">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>Page header and controls</h2>
        <p>Time window, refresh, and quick navigation.</p>
      </div>
    </div>

    <p>
      The page title is <strong>Autoscaling</strong> with the subtitle
      <em>HPA inventory and detected autoscaler integrations across the
      Kubernetes estate.</em>
      When data is live, a banner notes that trends compare the selected window
      (or that the cluster is disconnected and counts are shown honestly).
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Header actions</h3>
          <p>Filter trends and reload inventory.</p>
        </div>
      </div>

      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>Time window</strong>
          <span>Last 24 hours, 7 days, 30 days (default), or 90 days.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Refresh</strong>
          <span>Re-fetch the dashboard from the API.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Open HPA explorer</strong>
          <span>Jump to <code>/resources/HorizontalPodAutoscaler</code> for kind-aware ops.</span>
        </div>
      </div>
    </div>

    <p>
      Optional URL query parameters:
      <code>?window=7d</code> ( <code>24h</code>, <code>7d</code>,
      <code>30d</code>, <code>90d</code> ) and
      <code>?view=hpa</code> ( <code>overview</code>, <code>hpa</code>,
      <code>integrations</code>, <code>insights</code> ).
      The active cluster follows the global cluster selector when set.
    </p>

  </section>

  <section class="cost-section" id="as-overview-panels">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Overview tab</h2>
        <p>KPIs and charts above the dedicated inventory tabs.</p>
      </div>
    </div>

    <p>
      <strong>Overview</strong> is the default tab. It combines headline KPIs
      with readiness and distribution charts, a compact integrations list, and
      insights.
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>KPI row</h3>
        <p>
          HPAs, namespaces with HPA, at desired, partial, integrations on
          (<em>on</em>/<em>total</em>, typically 4), and readiness percentage.
          Each KPI includes trend text and a sparkline when the cluster is connected.
        </p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">◎</span>
        <h3>HPA readiness</h3>
        <p>
          Donut chart: at desired, partial, and unknown HPAs. Center shows total HPA count.
        </p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">▤</span>
        <h3>HPAs by namespace</h3>
        <p>Bar list of up to ten namespaces ranked by HPA count.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">☁</span>
        <h3>Integrations (preview)</h3>
        <p>Status pills and <strong>Open</strong> links for HPA, Prometheus, VPA, and KEDA.</p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">✦</span>
        <h3>Insights (preview)</h3>
        <p>
          Recommendations such as connecting a cluster, fixing partial HPAs,
          installing VPA/Goldilocks, or enabling Prometheus/KEDA — with links
          to the relevant Optimize or Marketplace pages.
        </p>
      </article>

    </div>

    <div class="cost-note">
      <strong>Optimize Overview shortcut</strong>
      <p>
        On <strong>Optimize Overview</strong>, the <strong>Autoscaling Health</strong>
        card shows HPA count (and VPA when detected) with a <strong>Details</strong>
        link to this page.
      </p>
    </div>

  </section>

  <section class="cost-section" id="as-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How it works</h2>
        <p>From cluster connection to HPA readiness insights.</p>
      </div>
    </div>

    <p>
      Kaptan lists <code>HorizontalPodAutoscaler</code> objects from the
      connected cluster (Kubernetes client or agent inventory), classifies each
      row as <strong>at desired</strong>, <strong>partial</strong>, or
      <strong>unknown</strong>, merges Prometheus install/reachability from
      FinOps/OpenCost status, and builds integration cards plus insights.
      When no cluster is reachable, the API returns disconnected state —
      zeros and guidance, never mock HPAs.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>Connect cluster</strong>
        <p>Ensure the tenant has a reachable Kubernetes API (or agent path).</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>List HPAs</strong>
        <p>Inventory all HPAs cluster-wide; capture targets, replica bounds, and status.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>Aggregate</strong>
        <p>Roll up KPIs, namespace bars, readiness slices, and integration counts.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Surface insights</strong>
        <p>Highlight partial scale, missing metrics, and optional VPA/KEDA installs.</p>
      </article>

    </div>

  </section>

  <section class="cost-section" id="as-tabs">

    <div class="cost-section-heading">
      <span class="cost-section-number">04</span>
      <div>
        <h2>Page tabs</h2>
        <p>Four views for inventory, integrations, and guidance.</p>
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
            <td>KPI tiles, HPA readiness donut, HPAs by namespace, integrations summary, and insights.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">HPA inventory</strong></td>
            <td>Sortable table of every discovered HPA with target workload, replica range, current/desired, and status pill.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Integrations</strong></td>
            <td>Full-width cards for HPA (built-in), Prometheus, Vertical Pod Autoscaler, and KEDA with install/reachability status.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Insights</strong></td>
            <td>Cluster-connected guidance only; empty state when there is nothing to report for the window.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>HPA inventory columns</h3>
      <p>
        On <strong>HPA inventory</strong>, each row reflects one
        <code>HorizontalPodAutoscaler</code> in the live snapshot.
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
              <td>Name / Namespace</td>
              <td>HPA object identity.</td>
            </tr>
            <tr>
              <td>Target</td>
              <td>Scaled resource kind and name (<code>scaleTargetRef</code>).</td>
            </tr>
            <tr>
              <td>Range</td>
              <td><code>minReplicas</code>–<code>maxReplicas</code> (minimum defaults to 1 when unset).</td>
            </tr>
            <tr>
              <td>Current / Desired</td>
              <td>Status replicas versus desired replicas from the API.</td>
            </tr>
            <tr>
              <td>Status</td>
              <td><strong>At desired</strong>, <strong>Partial</strong>, or <strong>Unknown</strong>.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </section>

  <section class="cost-section" id="as-integrations">

    <div class="cost-section-heading">
      <span class="cost-section-number">05</span>
      <div>
        <h2>Autoscaling integrations</h2>
        <p>What Kaptan tracks beyond native HPA objects.</p>
      </div>
    </div>

    <div class="cost-engine-grid">
      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">BUILT-IN</span>
        </div>
        <h3>Horizontal Pod Autoscaler</h3>
        <p>Always counted from cluster inventory; link opens the HPA resource explorer.</p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">METRICS</span>
        </div>
        <h3>Prometheus</h3>
        <p>
          Install and reachability derived from FinOps/OpenCost posture.
          Required for reliable CPU/memory utilization targets on HPAs.
          Opens <strong>Monitoring → Prometheus</strong> when configured.
        </p>
      </article>

      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">MARKETPLACE</span>
        </div>
        <h3>Vertical Pod Autoscaler</h3>
        <p>Rightsizing via VPA or Goldilocks; install from Marketplace when not present.</p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">EVENT-DRIVEN</span>
        </div>
        <h3>KEDA</h3>
        <p>
          Event-driven autoscaling with <code>ScaledObject</code>s; install from
          Marketplace for queue- and metric-driven scale outside core HPA.
        </p>
      </article>
    </div>

    <p>
      <strong>Integrations on</strong> in the KPI row counts integrations that
      are installed or reachable (HPA is always treated as on when inventory
      is available).
    </p>

  </section>

  <section class="cost-section" id="as-capabilities">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>What you can do</h2>
        <p>Operational follow-through from this dashboard.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>In the UI</h3>

        <ul class="cost-check-list">
          <li>Compare HPA and readiness trends across 24h, 7d, 30d, or 90d windows.</li>
          <li>Identify namespaces with the highest HPA density.</li>
          <li>Spot HPAs where current replicas diverge from desired.</li>
          <li>Confirm whether Prometheus metrics are reachable for scale decisions.</li>
          <li>Follow insight links to Marketplace, clusters, or the HPA explorer.</li>
          <li>Deep-link tabs with <code>?view=hpa</code> or <code>?view=integrations</code>.</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>CLI (Enterprise)</h3>
        </div>

        <ul>
          <li><code>kaptan optimize autoscaling status --namespace &lt;ns&gt;</code> — namespace discovery (HPAs/scheduling context).</li>
          <li>Without <code>--namespace</code>, the CLI prompts you to specify a namespace for HPA discovery.</li>
          <li>Dashboard JSON: <code>GET /finops/autoscaling/dashboard?window=30d</code> (same payload the UI uses).</li>
        </ul>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="as-disconnected">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Disconnected and empty states</h2>
        <p>Honest behavior when inventory is unavailable.</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>Cluster not connected</h3>
        <p>
          KPIs show em dashes, trends read <strong>Not connected</strong>, and
          charts display unavailable messaging. Insights recommend registering
          or selecting a cluster under <strong>Clusters</strong>.
        </p>
        <p>
          The HPA table explains that inventory is unavailable until connection
          succeeds — Kaptan does not invent HPAs or replica counts.
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended starting point</strong>
      </div>
      <p>
        Connect a development or production cluster, ensure
        <strong>Prometheus</strong> is reachable if HPAs use resource metrics,
        then revisit <strong>Overview</strong> and
        <strong>HPA inventory</strong>. Install <strong>VPA/Goldilocks</strong>
        or <strong>KEDA</strong> from Marketplace when insights recommend them
        for rightsizing or event-driven workloads.
      </p>
    </div>

  </section>

</div>

  <nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/optimize/smart-scheduling/' | relative_url }}">
       ← Smart Scheduling
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/optimize/remediation/' | relative_url }}">
       Remediation →
    </a>

  </nav>
