---
layout: default
title: Audit logs
parent: Administration
nav_order: 10
permalink: /kaptan/administration/audit/
---

<link rel="stylesheet" href="{{ '/assets/css/audit-logs.css' | relative_url }}">

<div class="audit-page">

  <header class="audit-hero">
    <h1>Administration — Audit logs</h1>
    <p>
      Immutable, tenant-scoped control-plane history: sign-in and tokens, users and RBAC,
      teams, secrets, policy, GitOps, marketplace, registries, FinOps, Kubernetes
      authorization, diagnostics, and Enterprise CLI mutations. Data is stored in
      <code>audit_logs</code> (with optional cold archive per retention policy).
    </p>
  </header>

  <div class="audit-info">
    <span class="audit-info-icon">i</span>
    <span>Open <strong>Administration → Audit logs</strong> (<code>/administration/audit</code>)</span>
    <b>•</b>
    <span>Your own sign-in sessions are under <strong>My profile → Session details</strong> (not the full tenant audit trail)</span>
  </div>

  <section>
    <h2>Permissions</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Action</th><th>Permission / role</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>View dashboard, list events, summary, single entry, read retention policy</td>
            <td><code>audit:read</code> (owners and admins have this by default; custom roles can be granted via Access &amp; roles)</td>
          </tr>
          <tr>
            <td>Update retention days and archive toggle</td>
            <td><code>users:manage</code> (<code>PUT /api/v1/audit/policy</code>)</td>
          </tr>
          <tr>
            <td>Ingest Enterprise CLI mutation reports</td>
            <td>Authenticated session (<code>POST /api/v1/audit/cli-operations</code>)</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="note">Users without <code>audit:read</code> see an owners-and-admins empty state on the audit page.</p>
  </section>

  <section class="audit-toolbar-actions">
    <h2>Page actions</h2>
    <ul>
      <li><strong>Time window</strong> — <em>Last 24 hours</em> (default), <em>7</em>, <em>30</em>, or <em>90</em> days; drives KPIs, charts, and the loaded event sample</li>
      <li><strong>Refresh</strong> — reload <code>GET /api/audit/dashboard?window=</code></li>
      <li><strong>Advanced search</strong> — switches to the <strong>Events</strong> tab (category + text search on the loaded window)</li>
      <li><strong>Export</strong> — opens <strong>Export &amp; Retention</strong> (CSV/compliance-oriented entry points and retention links)</li>
    </ul>
    <p class="note">Query parameters: <code>?view=</code> (<code>overview</code>, <code>events</code>, <code>insights</code>, <code>export</code>, <code>settings</code>) and <code>?window=</code> (<code>24h</code>, <code>7d</code>, <code>30d</code>, <code>90d</code>).</p>
  </section>

  <section class="audit-kpis">
    <h2>Dashboard KPIs</h2>
    <p>
      Five KPI tiles on <strong>Overview</strong> compare the selected window with the previous
      window (or prior day for <em>Last 24 hours</em>). Each includes a trend line and sparkline
      when volume data exists.
    </p>

    <div class="audit-kpi">
      <div class="audit-kpi-icon blue">▣</div>
      <div><span>Total events</span><small>Events in the selected window</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon green">□</div>
      <div><span>Last 24 hours</span><small>Count in the rolling 24h window (with prior-day comparison)</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon orange">◇</div>
      <div><span>Action types</span><small>Distinct <code>action</code> values in the window</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon purple">♙</div>
      <div><span>Unique actors</span><small>Distinct actor emails</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon blue">⚙</div>
      <div><span>Categories</span><small>Distinct action prefixes (e.g. <code>auth</code>, <code>policy</code>)</small></div>
    </div>

    <p class="note">KPI tiles are informational; they do not apply table filters when clicked.</p>
  </section>

  <section class="audit-analytics">
    <h2>Analytics <small>(selected window)</small></h2>
    <p>Charts on <strong>Overview</strong> summarize audit activity for the time window in the header.</p>

    <div class="audit-chart-grid">

      <div class="audit-chart">
        <h3>Event volume</h3>
        <p>Time-series of event counts (bucket size depends on window length).</p>
      </div>

      <div class="audit-chart">
        <h3>Events by category</h3>
        <p>
          Distribution by category slug — for example <code>auth</code>, <code>policy</code>,
          <code>gitops</code>, <code>secrets</code>, <code>tokens</code>, <code>teams</code>,
          <code>tenant</code>, <code>marketplace</code>, <code>cluster_agent</code>, <code>scim</code>.
        </p>
      </div>

      <div class="audit-chart">
        <h3>Top actions</h3>
        <p>Most frequent dotted action names (e.g. <code>auth.login</code>, <code>policy.import</code>).</p>
      </div>

    </div>

    <p class="note">
      <strong>Activity insights</strong> tab surfaces backend-generated recommendations (volume spikes,
      actor concentration, category mix) for the same window.
    </p>
  </section>

  <section class="audit-workspace">

    <h2>Audit event log</h2>

    <div class="audit-toolbar">
      <p><strong>Events tab (UI):</strong> category dropdown (from loaded events) and search across actor, action, category, target, IP, and correlation ID — client-side on the dashboard payload (up to the recent sample returned with the dashboard).</p>
      <p><strong>Server-side query (API):</strong> use <code>GET /api/v1/audit</code> with <code>limit</code>, <code>offset</code>, <code>action</code>, <code>prefix</code> (e.g. <code>policy.</code>), <code>actor</code>, <code>ip</code>, <code>from</code>, <code>to</code> (RFC3339). Tenant scope is enforced from the session.</p>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Filter</th><th>Values</th></tr>
        </thead>
        <tbody>
          <tr><td>Search (UI)</td><td>Substring match on actor, action, category, target, IP, correlation ID</td></tr>
          <tr><td>Category (UI)</td><td>Category slugs present in the loaded event list</td></tr>
          <tr><td>Action prefix (API <code>prefix</code>)</td><td>e.g. <code>auth.</code>, <code>users.</code>, <code>tokens.</code>, <code>teams.</code>, <code>tenant.</code>, <code>secrets.</code>, <code>policy.</code>, <code>gitops.</code>, <code>finops.</code>, <code>marketplace.</code>, <code>registry.</code></td></tr>
          <tr><td>Exact action (API <code>action</code>)</td><td>Full action string (e.g. <code>auth.login_failed</code>)</td></tr>
          <tr><td>Date range (API)</td><td><code>from</code> / <code>to</code> as RFC3339 timestamps</td></tr>
          <tr><td>Actor / IP (API)</td><td>Actor email or client IP substring</td></tr>
        </tbody>
      </table>
    </div>

    <h3>Table columns (UI)</h3>
    <p>Default columns on Overview and Events:</p>
    <ul>
      <li>Time, Actor, Action, Category, Target, IP address, Correlation ID</li>
    </ul>
    <p>Client-side pagination (10 rows per page on Events; compact preview on Overview). Newest events first in the dashboard sample.</p>

    <div class="audit-table-wrap">
      <p>Single-event detail is available via API, not an in-page drawer today:</p>
      <ul>
        <li><code>GET /api/v1/audit/{id}</code> — <code>id</code>, <code>createdAt</code>, <code>actorEmail</code>, <code>userId</code>, <code>action</code>, <code>target</code>, <code>ip</code>, <code>metadata</code> (includes <code>correlationId</code> when present)</li>
        <li><code>GET /api/v1/audit/summary</code> — total count, <code>last24Hours</code>, <code>byAction</code> histogram</li>
      </ul>
    </div>

    <p class="note">
      Audit entries are append-only records of what happened; they are not split into
      Success / Failure / Severity dimensions like some legacy Axio docs describe.
      Failed sign-in attempts appear as actions such as <code>auth.login_failed</code>.
    </p>

  </section>

  <section>
    <h2>Export, retention &amp; archive</h2>
    <p>From the <strong>Export &amp; Retention</strong> and <strong>Settings</strong> tabs:</p>
    <ul>
      <li><strong>CSV export</strong> — compliance-oriented export entry (use API-backed queries or integrations for full tenant exports)</li>
      <li><strong>Retention policy</strong> — <code>GET /api/v1/audit/policy</code> returns <code>retentionDays</code> (default 90), <code>archiveEnabled</code>, and <code>archivedTotal</code></li>
      <li><strong>Apply policy</strong> — <code>PUT /api/v1/audit/policy</code> with <code>retentionDays</code> (30–3650) and <code>archiveEnabled</code>; enforces archive and purge for hot storage</li>
      <li><strong>SIEM</strong> — Settings links to <strong>Administration → Integration Hub</strong> for streaming connectors when configured</li>
      <li><strong>Access</strong> — Settings links to <strong>Access &amp; roles</strong> for who may hold <code>audit:read</code></li>
    </ul>
    <p class="note">Updating retention requires <code>users:manage</code>, not a separate org-wide permission.</p>
  </section>

  <section>
    <h2>Related surfaces</h2>
    <ul>
      <li><strong>Operations Center</strong> — links into audit for cross-domain investigation</li>
      <li><strong>Policy</strong> — <code>GET /api/v1/policies/audit</code> lists policy-scoped audit slices</li>
      <li><strong>Fleet intelligence</strong> — separate <code>GET /api/v1/fleet/audit</code> for cluster-agent activity</li>
      <li><strong>Enterprise CLI</strong> — completed <code>apply</code> / <code>create</code> / <code>delete</code> / <code>update</code> operations report to <code>POST /api/v1/audit/cli-operations</code> (resource refs only, no manifest bodies)</li>
    </ul>
  </section>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

  <a class="nav-button previous"
     href="{{ '/kaptan/administration/runners/' | relative_url }}">
     ← Runners
  </a>

  <a class="nav-button next"
     href="{{ '/kaptan/administration/integrations/' | relative_url }}">
     Integration Hub →
  </a>

</nav>
