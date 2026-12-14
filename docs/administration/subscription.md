---
layout: default
title: Subscription & licenses
parent: Administration
nav_order: 10
permalink: /kaptan/administration/subscription/
---

<link rel="stylesheet" href="{{ '/assets/css/iac-engines.css' | relative_url }}">

<div class="iac-engines-page">

 <main class="iac-main">

 <header class="iac-hero">
 <h1>Administration — Subscription &amp; licenses</h1>
 <p>View your organization plan, trial window, licensed seats, feature entitlements, and license health — with usage trends from live tenant data.</p>
 </header>

 <div class="iac-info">
 <span class="info-icon">i</span>
 <span>
 Open <strong>Administration → Subscription &amp; licenses</strong> (<code>/administration/subscription</code>)
 </span>
 </div>

 <section>
 <h2>Permissions</h2>
 <div class="table-wrap">
 <table>
 <thead>
 <tr><th>Action</th><th>Requirement</th></tr>
 </thead>
 <tbody>
 <tr><td>View subscription dashboard, KPIs, entitlements, and charts</td><td>Role <code>admin</code> or <code>owner</code>, or permission <code>tenant:manage</code> or <code>users:manage</code></td></tr>
 <tr><td>Assign or revoke per-user licenses (seat consumption)</td><td>Typically <code>users:manage</code> / tenant administrators (via user license APIs)</td></tr>
 <tr><td>Submit additional-seat license requests</td><td>Authenticated tenant members; approval flows depend on deployment configuration</td></tr>
 <tr><td>Platform-wide license request queue (all tenants)</td><td>Platform operator workspace only</td></tr>
 </tbody>
 </table>
 </div>
 <p class="note">Users without access see <em>Admin access is required to view subscription and license details.</em></p>
 </section>

 <section class="iac-shell">

 <h2>Subscription overview</h2>
 <p>The page loads <code>GET /api/tenants/current/subscription-dashboard?window=</code> (proxied at <code>/api/tenants/current/subscription-dashboard</code>). Metrics reflect the selected time window; the banner notes live plan, seats, trial, and entitlements.</p>

 <p><strong>Toolbar:</strong> time window selector (same presets as other administration dashboards, default <em>30 days</em>), <strong>Refresh</strong>, and <strong>Upgrade Plan</strong> (sets <code>?upgrade=1</code> for upgrade-oriented flows). URL query <code>?window=</code> persists the range.</p>

 <div class="iac-stats">
 <div class="stat-card">
 <div class="stat-icon purple">◇</div>
 <div><span>Current plan</span><small>Name and status badge (trial vs paid; ended states)</small></div>
 </div>
 <div class="stat-card">
 <div class="stat-icon green">✓</div>
 <div><span>Licensed seats</span><small>Used vs limit; unlimited when seat limit ≤ 0</small></div>
 </div>
 <div class="stat-card">
 <div class="stat-icon blue">▱</div>
 <div><span>Trial duration</span><small>Total trial days when on a trial plan</small></div>
 </div>
 <div class="stat-card">
 <div class="stat-icon orange">!</div>
 <div><span>Days remaining</span><small>Trial countdown; ending-soon trends when ≤ 3 days</small></div>
 </div>
 </div>

 <p class="note">A fifth KPI shows <strong>Trial ends on</strong> / <strong>Renews on</strong> / <strong>Trial ended on</strong> depending on license state. Seat KPI includes a utilization bar when seats are capped.</p>

 <div class="iac-section-heading">
 <div>
 <h2>Dashboard panels</h2>
 <p>Single-page layout (no separate tabs) — all sections below the KPI strip.</p>
 </div>
 </div>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th>Panel</th><th>Description</th>
 </tr>
 </thead>
 <tbody>
 <tr><td>License timeline</td><td>Progress bar from license/trial start to end; expired state when past end</td></tr>
 <tr><td>Seat utilization</td><td>Donut of assigned vs available seats</td></tr>
 <tr><td>License health</td><td>Banner: healthy, trial ending, all seats assigned, or expired; <strong>Upgrade Plan</strong> when applicable</td></tr>
 <tr><td>Organization details</td><td>Name, organization ID, workspace slug, tenant status, created timestamp</td></tr>
 <tr><td>License details</td><td>License name, plan code, status, trial policy fields, or paid-plan billing label</td></tr>
 <tr><td>Plan entitlements</td><td>Feature checklist with enabled/disabled per plan tier</td></tr>
 <tr><td>Usage trend</td><td>Line chart of seats assigned over time buckets in the window</td></tr>
 <tr><td>Trial &amp; license request queue</td><td>Count of pending requests; <strong>View Queue →</strong> uses upgrade action</td></tr>
 <tr><td>AI recommendations</td><td>Contextual suggestions (for example upgrade before trial expiry)</td></tr>
 </tbody>
 </table>
 </div>

 <h3>Plan entitlements (catalog)</h3>
 <p>Entitlements are derived from plan code on the server. Representative features:</p>

 <div class="engine-grid">

 <article class="engine-card">
 <div class="engine-head">
 <div class="engine-logo terraform">◆</div>
 <div><h3>Kubernetes Control Plane</h3></div>
 </div>
 <p>Fleet and cluster operations (enabled on standard tiers).</p>
 </article>

 <article class="engine-card">
 <div class="engine-head">
 <div class="engine-logo opentofu">◆</div>
 <div><h3>Developer Portal</h3></div>
 </div>
 <p>Catalog and applications experiences.</p>
 </article>

 <article class="engine-card">
 <div class="engine-head">
 <div class="engine-logo pulumi">●</div>
 <div><h3>GitOps &amp; Pipelines</h3></div>
 </div>
 <p>Automation and delivery integrations.</p>
 </article>

 <article class="engine-card">
 <div class="engine-head">
 <div class="engine-logo crossplane">☁</div>
 <div><h3>Integration Hub (Standard)</h3></div>
 </div>
 <p>Administration integration hub capabilities.</p>
 </article>

 <article class="engine-card">
 <div class="engine-head">
 <div class="engine-logo cloudformation">▣</div>
 <div><h3>Advanced AI</h3></div>
 </div>
 <p>Enabled on Business and Enterprise plan codes.</p>
 </article>

 <article class="engine-card">
 <div class="engine-head">
 <div class="engine-logo bicep">&lt;&gt;</div>
 <div><h3>Multi-tenant &amp; SSO</h3></div>
 </div>
 <p>Enterprise-tier entitlements for multi-tenant management and SSO.</p>
 </article>

 </motion>

 <h2>License health states</h2>
 <p>The health card reacts to real tenant state — not static copy:</p>
 <ul>
 <li><strong>License healthy</strong> — Active trial or paid plan with headroom on seats</li>
 <li><strong>Trial ending soon</strong> — ≤ 3 days remaining; upgrade encouraged</li>
 <li><strong>All licensed seats assigned</strong> — At seat cap; revoke a seat or upgrade before adding users</li>
 <li><strong>Trial ended / License expired</strong> — Upgrade required to restore full licensed access</li>
 </ul>

 <h2>Seats and license requests</h2>
 <p>Seat consumption ties platform users to licensed seats:</p>
 <ul>
 <li><strong>Assign license</strong> — <code>POST /api/users/{userId}/license</code> marks a user as consuming a seat</li>
 <li><strong>Revoke license</strong> — corresponding revoke API on the user license endpoint</li>
 <li><strong>Request more seats</strong> — <code>GET/POST /api/tenants/current/license-requests</code> for tenant-scoped requests</li>
 <li><strong>Platform queue</strong> — operators on the platform tenant can approve or decline requests across organizations via <code>/api/tenants/platform/license-requests</code></li>
 </ul>
 <p class="note">Trial plans often default to a small seat cap (for example one licensed seat). Paid plans use configured <code>seatLimit</code>; zero or negative limit is treated as unlimited in the UI.</p>

 <h2>Trial and billing (related UI)</h2>
 <p>Trial extension, Stripe checkout, and customer portal flows are exposed elsewhere in the product (trial panel and billing settings) when billing integrations are configured:</p>
 <ul>
 <li><code>POST /api/tenants/current/trial/extend</code></li>
 <li><code>POST /api/tenants/current/plan/checkout</code> and <code>plan/confirm</code></li>
 <li><code>POST /api/tenants/current/plan/portal</code> for billing portal links</li>
 </ul>
 <p>Sidebar and top-bar trial chips read <code>/api/tenants/current/trial</code> for countdown visibility outside this page.</p>

 <div class="iac-bottom-grid">
 <div class="lifecycle-card">
 <div class="bottom-icon">♢</div>
 <div>
 <h3>Trial lifecycle</h3>
 <ul>
 <li><b>Active trial:</b> <code>plan.isTrial</code> with <code>daysRemaining</code> and timeline end date</li>
 <li><b>Extended trial:</b> <code>daysExtended</code> / extended days tracked on license view</li>
 <li><b>Expired:</b> Health banner and KPIs switch to ended state; entitlements may be limited by deployment policy</li>
 </ul>
 <p class="note">Changing plan tier updates entitlements on the dashboard on next refresh — existing user seat assignments are not automatically removed when downgrading.</p>
 </div>
 </div>

 <div class="runtime-card">
 <div class="bottom-icon">◇</div>
 <div>
 <h3>Data and errors</h3>
 <ul>
 <li><strong>Live data</strong> — No mock KPIs on the production subscription route</li>
 <li><strong>Unavailable</strong> — <em>Subscription unavailable</em> with <strong>Retry</strong> if the dashboard API fails</li>
 <li><strong>Organization ID</strong> — Shown for support correlation; also documented under organization-id product docs in the repo</li>
 </ul>
 </div>
 </div>
 </div>

 </section>

 </main>
</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/administration/integration-hub/' | relative_url }}">
       ← Integration Hub
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/administration/api-keys/' | relative_url }}">
       API Keys →
    </a>

</nav>
