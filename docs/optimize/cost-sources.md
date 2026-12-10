---
layout: default
nav_order: 4
parent: Optimize
title: Cost Sources
permalink: /kaptan/optimize/cost-sources/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">◈</div>
      <span class="cost-eyebrow">OPTIMIZE / COST INTELLIGENCE</span>
    </div>

    <h1>Cost Sources</h1>

    <p class="cost-hero-description">
      Register billing and allocation connectors, monitor ingestion health, and
      validate the Cost Intelligence data foundation before trusting numbers in
      Cost Explorer, reports, and chargeback workflows.
    </p>

    <div class="cost-hero-tags">
      <span>Billing lineage</span>
      <span>Ingestion health</span>
      <span>OpenCost &amp; imports</span>
      <span>Phase 1 foundation</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Optimize → Cost Sources</strong> (<code>/optimize/cost-intelligence</code>).
      The dashboard loads from <code>GET /api/cost/dashboard?window=</code> with KPIs, provider
      cards, registered sources, data-health rows, and insights. Use
      <strong>Cost Explorer</strong> for live Kubernetes allocation and burn; use
      <strong>Cost Sources</strong> to register connectors and confirm ingestion before finance reviews.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>Read access</h3>
          <code>cost:sources:read</code>
          <p>View the dashboard, list sources, health reports, and provider status (Viewer+).</p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Administration</h3>
          <code>cost:sources:create</code>
          <p>Register sources, validate connections, run ingestion, and manage pricing (Admin).</p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why register sources?</h3>
        <p>
          Cluster spend can appear in Cost Explorer when OpenCost is installed, even before you
          register a source here. Formal <strong>cost sources</strong> track lineage, ingestion jobs,
          and errors so FinOps teams know which numbers are authoritative for billing reconciliation
          and future CUR adapters.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="register-sources">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>Register a cost source</h2>
        <p>Phase 1 providers and how to add them.</p>
      </div>
    </div>

    <p>
      Create a source with <code>POST /api/cost/sources</code> (requires
      <code>cost:sources:create</code> or Admin). Each source has a
      <strong>name</strong>, <strong>provider type</strong>, and optional description.
      Validate connectivity with <code>POST /api/cost/sources/{id}/validate</code>.
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Phase 1 providers (active registration)</h3>
          <p>Shown on the Providers grid with official logos when available.</p>
        </div>
      </div>

      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>Generic import</strong>
          <span>CSV/JSON uploads and manual billing files. Ingest via <code>POST /api/cost/ingestion</code>.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>OpenCost</strong>
          <span>In-cluster allocation lineage—pair with Marketplace OpenCost + Prometheus install.</span>
        </div>
        <div class="cost-schedule-item">
          <strong>Kubecost</strong>
          <span>Register for enterprise export lineage; full adapter integration follows Phase 1.</span>
        </div>
      </div>
    </div>

    <h3 class="cost-subheading">Planned cloud adapters (register only)</h3>

    <div class="cost-engine-grid">
      <article class="cost-engine-card cost-engine-built-in">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">◇</span>
          <span class="cost-engine-label">COMING SOON</span>
        </div>
        <h3>AWS / Azure / GCP</h3>
        <p>CUR, Cost Management, and BigQuery billing exports—listed as <strong>Planned</strong> on the Providers grid.</p>
      </article>

      <article class="cost-engine-card cost-engine-infracost">
        <div class="cost-engine-card-top">
          <span class="cost-engine-icon" aria-hidden="true">↗</span>
          <span class="cost-engine-label">COMING SOON</span>
        </div>
        <h3>On-premises &amp; VMware</h3>
        <p>Private cloud and vSphere metering adapters—register for visibility, ingestion not active yet.</p>
      </article>
    </div>

    <p>
      The header shows the <strong>calculation engine</strong> version (for example
      <code>costintel-v1-phase1</code>, displayed as “Cost intelligence · v1 phase1”).
      Use the <strong>time window</strong> selector to align KPI trends with other Optimize dashboards.
    </p>

  </section>

  <section class="cost-section" id="overview-panels">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Dashboard panels</h2>
        <p>Single-page layout—no result tabs.</p>
      </div>
    </div>

    <p>
      Cost Sources is one scrollable dashboard. Panels appear in this order below the KPI strip.
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>KPI strip</h3>
        <p>Sources, Active, Pending, Errors, Pending jobs, and linked Accounts—with trends and sparklines.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">☁</span>
        <h3>Providers</h3>
        <p>All supported provider types, Phase 1 badge, per-type source count, and aggregate status.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">⇄</span>
        <h3>Registered sources</h3>
        <p>Name, provider, status pill, last successful sync, and last error per source.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">⚑</span>
        <h3>Insights</h3>
        <p>Guidance when no sources exist, jobs are pending, or OpenCost/Marketplace follow-up is needed.</p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">▤</span>
        <h3>Data health</h3>
        <p>Per-source status, pending ingestion job count, and last error from <code>GET /api/cost/health</code>.</p>
      </article>

    </div>

    <div class="cost-note">
      <strong>Quick links</strong>
      <p>
        From related Optimize surfaces, open <strong>Cost Explorer</strong> for allocation and burn charts, or
        <strong>Developer Portal → Plugins → Marketplace</strong> to install OpenCost and Prometheus.
      </p>
    </div>

  </section>

  <section class="cost-section" id="cost-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How it works</h2>
        <p>From registration to trusted FinOps data.</p>
      </div>
    </div>

    <p>
      Cost Intelligence stores source metadata, runs ingestion jobs, normalizes records into accounts
      and assets, and surfaces health on the dashboard. FinOps allocation views consume estimates when
      cluster plugins are connected.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>Register source</strong>
        <p>Name a provider (OpenCost, generic import, or planned CUR type).</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>Validate &amp; ingest</strong>
        <p>Validate connection; start jobs via <code>POST /api/cost/ingestion</code>.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>Monitor health</strong>
        <p>Watch pending jobs and errors on Data health and KPI tiles.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Consume in Optimize</strong>
        <p>Use Cost Explorer, Reports, and recommendations with confidence.</p>
      </article>

    </div>

  </section>

  <section class="cost-section" id="panels-detail">

    <div class="cost-section-heading">
      <span class="cost-section-number">04</span>
      <div>
        <h2>Panel reference</h2>
        <p>What each section shows and which API backs it.</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Panel</th>
            <th>What it shows</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong class="cost-table-label">KPIs</strong></td>
            <td>Aggregate counts: total sources, active, pending, errors, pending ingestion jobs, billing accounts linked to sources.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Providers</strong></td>
            <td>Catalog of provider types with hints, Phase 1 flag, logo, registered source count, and rolled-up status.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Registered sources</strong></td>
            <td>Tenant-registered connections with sync timestamps and error text when ingestion fails.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Insights</strong></td>
            <td>Actionable cards (for example “add OpenCost or generic import”) with optional deep links.</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Data health</strong></td>
            <td>Per-source ingestion job backlog and last error; complements the standalone health JSON endpoint.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>Registered sources columns</h3>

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
              <td>Name</td>
              <td>Display name chosen at registration.</td>
            </tr>
            <tr>
              <td>Provider</td>
              <td>Provider type label (OpenCost, Generic import, AWS, etc.).</td>
            </tr>
            <tr>
              <td>Status</td>
              <td><code>active</code>, <code>connected</code>, <code>healthy</code>, <code>pending</code>, <code>validating</code>, <code>error</code>, or <code>failed</code>.</td>
            </tr>
            <tr>
              <td>Last sync</td>
              <td><code>lastSuccessfulSyncAt</code> when ingestion completed successfully.</td>
            </tr>
            <tr>
              <td>Notes</td>
              <td><code>lastError</code> message when the latest job failed.</td>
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
        <h2>Cost Intelligence API</h2>
        <p>Beyond the UI—operations for automation and integrations.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>What you can do</h3>

        <ul class="cost-check-list">
          <li>List, create, update, and delete sources (<code>/api/cost/sources</code>).</li>
          <li>Validate a source connection (<code>POST .../validate</code>).</li>
          <li>Start and retry ingestion jobs (<code>/api/cost/ingestion</code>, <code>cost:ingestion:execute</code>).</li>
          <li>List billing accounts linked to sources (<code>/api/cost/accounts</code>).</li>
          <li>Manage pricing rates for the calculation engine (<code>/api/cost/pricing</code>).</li>
          <li>List normalized cost assets by cluster (<code>/api/cost/assets</code>).</li>
          <li>Read overall health and data-source status (<code>/api/cost/health</code>, <code>/api/cost/data-sources/status</code>).</li>
          <li>Export chargeback CSV from FinOps when reports are configured (<strong>Optimize → Reports</strong>).</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>Generic import ingestion</h3>
        </div>

        <ul>
          <li>Register a <strong>Generic import</strong> source.</li>
          <li>POST normalized billing records to <code>/api/cost/ingestion</code>.</li>
          <li>Monitor <strong>Pending jobs</strong> KPI until the job completes.</li>
          <li>Resolve <strong>lastError</strong> on the Registered sources table before month-end close.</li>
          <li>Pair with OpenCost in-cluster for Kubernetes allocation in Cost Explorer.</li>
        </ul>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="cost-permissions">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>Permissions</h2>
        <p>Cost Intelligence RBAC (Admin bypass applies).</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Permission</th>
            <th>Capability</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>cost:sources:read</code></td>
            <td>Dashboard, list/get sources, health, and data-sources status.</td>
          </tr>
          <tr>
            <td><code>cost:sources:create</code></td>
            <td>Register new cost sources (typically Admin).</td>
          </tr>
          <tr>
            <td><code>cost:sources:update</code></td>
            <td>Patch source metadata or status; run validate.</td>
          </tr>
          <tr>
            <td><code>cost:sources:delete</code></td>
            <td>Remove a registered source.</td>
          </tr>
          <tr>
            <td><code>cost:ingestion:read</code></td>
            <td>List and inspect ingestion jobs.</td>
          </tr>
          <tr>
            <td><code>cost:ingestion:execute</code></td>
            <td>Start ingestion and retry failed jobs.</td>
          </tr>
          <tr>
            <td><code>cost:pricing:manage</code></td>
            <td>Create and update pricing rates used by the engine.</td>
          </tr>
          <tr>
            <td><code>cost:accounts:read</code> / <code>cost:assets:read</code></td>
            <td>Read normalized accounts and assets after ingestion.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="cost-section" id="data-health">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Data health and troubleshooting</h2>
        <p>When numbers look wrong in Cost Explorer.</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>Investigate ingestion failures</h3>
        <p>
          Check the <strong>Errors</strong> and <strong>Pending jobs</strong> KPIs. Open the
          <strong>Data health</strong> table for per-source job backlog and <code>lastError</code> text.
          Retry via <code>POST /api/cost/ingestion/{jobId}/retry</code> when permitted.
        </p>
        <p>
          For OpenCost, confirm the in-cluster plugin and Prometheus are healthy in
          <strong>Marketplace</strong> before expecting <code>source=opencost</code> in Cost Explorer.
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended starting point</strong>
      </div>
      <p>
        Register one <strong>OpenCost</strong> source and one <strong>Generic import</strong> (if you have offline billing files).
        Complete a successful ingestion, confirm <strong>Active</strong> sources and zero pending jobs, then compare
        Cost Explorer namespace totals. Add planned AWS/Azure/GCP sources only for lineage until adapters ship.
      </p>
    </div>

  </section>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/optimize/cost-explorer/' | relative_url }}">
       ← Cost Explorer
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/optimize/recommendations/' | relative_url }}">
       Recommendations →
    </a>

</nav>
