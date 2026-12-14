---
layout: default
title: Notifications & Alerts
parent: Administration
nav_order: 11
permalink: /kaptan/administration/notifications/
---

<link rel="stylesheet" href="{{ '/assets/css/iac-engines.css' | relative_url }}">

<div class="iac-engines-page">

 <main class="iac-main">

 <header class="iac-hero">
 <h1>Administration — Notifications &amp; Alerts</h1>
 <p>In-app alerts, approval-related messages, and platform updates for your organization — plus approvals for time-limited operator troubleshooting access.</p>
 </header>

 <div class="iac-info">
 <span class="info-icon">i</span>
 <span>
 Open <strong>Administration → Notifications</strong> in the sidebar (<code>/administration/notifications</code>)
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
 <tr><td>View Notifications &amp; Alerts dashboard and inbox</td><td>Role <code>admin</code> or <code>owner</code>, or permission <code>tenant:manage</code> or <code>users:manage</code></td></tr>
 <tr><td>Approve or decline operator troubleshooting access</td><td>Same (tenant administrators)</td></tr>
 <tr><td>Mark notifications read</td><td>Authenticated admin viewers on the tenant</td></tr>
 </tbody>
 </table>
 </div>
 <p class="note">Others see <em>Admin access is required to view notifications and approve troubleshooting access.</em></p>
 <p class="note"><strong>Cluster alerting</strong> (Prometheus rules, firing alerts) lives under <strong>Monitoring → Alerts</strong>, not this page. Outbound ChatOps and email delivery are configured under <strong>Integration Hub → ChatOps / Communication</strong>.</p>
 </section>

 <section class="iac-shell">

 <h2>Overview dashboard</h2>
 <p>Data from <code>GET /api/notifications/dashboard?window=</code> (default window <strong>7 days</strong>). The page banner describes live in-app alerts and compares trends with the previous window of equal length.</p>

 <p><strong>Toolbar:</strong> time window (<code>24h</code>, <code>7d</code>, <code>30d</code>, <code>90d</code>), <strong>Refresh</strong>, <strong>Create Rule</strong> (opens the <strong>Rules &amp; Preferences</strong> tab), <strong>Test Notification</strong> (opens <strong>Inbox</strong>), and <strong>Notification Settings</strong> (opens <strong>Rules</strong>). URL query: <code>?view=</code> for tabs, <code>?window=</code> for range.</p>

 <div class="iac-stats">
 <div class="stat-card">
 <div class="stat-icon purple">◇</div>
 <div><span>Total</span><small>Notifications in the selected window</small></div>
 </div>
 <div class="stat-card">
 <div class="stat-icon green">✓</div>
 <div><span>Unread</span><small>Requires attention; share of total on KPI</small></div>
 </div>
 <div class="stat-card">
 <div class="stat-icon blue">▱</div>
 <div><span>Read</span><small>Acknowledged in-app messages</small></div>
 </div>
 <div class="stat-card">
 <div class="stat-icon orange">!</div>
 <div><span>Pending approvals</span><small>Approval-type events in the dashboard aggregate</small></div>
 </div>
 </div>

 <p class="note">Additional KPIs: <strong>Failures &amp; Alerts</strong> and <strong>Updates</strong>. Each KPI includes a sparkline and trend vs the previous window when data is available.</p>

 <h2>Tabs</h2>
 <div class="table-wrap">
 <table>
 <thead>
 <tr><th>Tab</th><th>Purpose</th></tr>
 </thead>
 <tbody>
 <tr><td><strong>Overview</strong></td><td>KPIs, by-type donut, volume trend, category bars, quick actions, and notifications table</td></tr>
 <tr><td><strong>Inbox</strong></td><td>Full administration notifications panel — live inbox and troubleshooting access queue</td></tr>
 <tr><td><strong>Approvals</strong></td><td>Same panel for approval and access workflows (shared implementation)</td></tr>
 <tr><td><strong>Rules &amp; Preferences</strong></td><td>Alert rules and digests — <code>?view=rules</code> (also accepts <code>rules-preferences</code> / <code>preferences</code>)</td></tr>
 <tr><td><strong>Channels</strong></td><td>Email, Slack, Teams, webhooks — <code>?view=channels</code></td></tr>
 <tr><td><strong>Templates</strong></td><td>Titles and bodies for workflow, approval, and system events — <code>?view=templates</code></td></tr>
 </tbody>
 </table>
 </div>

 <div class="iac-section-heading">
 <div>
 <h2>Overview analytics</h2>
 <p>Charts on the <strong>Overview</strong> tab use dashboard API data.</p>
 </div>
 </div>
 <ul>
 <li><strong>By type</strong> — Donut: Update, Approval, Failure, Access, System, and related buckets</li>
 <li><strong>Trend</strong> — Daily notification volume for the selected window</li>
 <li><strong>Categories</strong> — Horizontal bars by category name from the server</li>
 <li><strong>Quick actions</strong> — Shortcuts to Approvals, Rules, Channels, and Settings tabs</li>
 </ul>

 <h2>Notifications table (Overview &amp; Inbox)</h2>
 <p>Filter chips: <strong>All</strong>, <strong>Unread</strong>, <strong>Approvals</strong>, <strong>Failures</strong>, <strong>Updates</strong> — each with a count. Search filters title and message. Pagination: 8 rows per page.</p>

 <div class="table-wrap">
 <table>
 <thead>
 <tr>
 <th>Column</th><th>Description</th>
 </tr>
 </thead>
 <tbody>
 <tr><td>Status</td><td>Unread or Read</td></tr>
 <tr><td>Type</td><td>Update, Approval, Failure, Access, System, etc.</td></tr>
 <tr><td>Title</td><td>Notification headline</td></tr>
 <tr><td>Message</td><td>Body preview</td></tr>
 <tr><td>Received</td><td>Timestamp (UTC in overview table)</td></tr>
 <tr><td>Open</td><td>Deep link when <code>href</code> is set; marks read when opened from inbox flows</td></tr>
 </tbody>
 </table>
 </div>

 <h2>Inbox panel (live API)</h2>
 <p>The embedded administration panel loads:</p>
 <ul>
 <li><code>GET /api/notifications</code> — tenant in-app notification list</li>
 <li><code>POST /api/notifications/{id}/read</code> — mark one read</li>
 <li><code>POST /api/notifications/read-all</code> — mark all read</li>
 </ul>
 <p>Inbox types are labeled heuristically: <strong>Catalog</strong> (marketplace/catalog), <strong>Alert</strong>, <strong>Access</strong>, <strong>Billing</strong> (license/trial), or <strong>Update</strong>.</p>

 <h3>Troubleshooting access requests</h3>
 <p>When platform operators request workspace access, administrators see a pending queue from <code>GET /api/tenants/current/operator-workspace-requests</code>:</p>
 <ul>
 <li><strong>Approve</strong> — <code>POST …/operator-workspace-requests/{id}/approve</code> with <code>ttlHours</code> (presets 2–168 h within server min/max)</li>
 <li><strong>Decline</strong> — <code>POST …/operator-workspace-requests/{id}/decline</code></li>
 <li>Deep link <code>?request={id}</code> highlights the matching row</li>
 </ul>
 <p>Summary chips at the top of the panel: <strong>Unread</strong> count and <strong>Pending access</strong> when requests are queued. Actions: <strong>Refresh</strong>, <strong>Mark all read</strong>.</p>

 <h2>Rules, channels, and templates</h2>
 <p>These tabs are the control-plane entry points for alerting policy and delivery. On the current build they show <strong>manage</strong> cards describing configuration intent (event rules, Slack/Teams/webhooks, message templates). Connect delivery providers in <strong>Integration Hub</strong> before expecting external notifications.</p>

 <div class="iac-bottom-grid">
 <div class="lifecycle-card">
 <div class="bottom-icon">♢</div>
 <div>
 <h3>Workflow</h3>
 <ul>
 <li><b>Event occurs</b> — Deploy gate, policy, catalog, license, or operator access</li>
 <li><b>In-app notification</b> — Stored for tenant admins; appears in dashboard aggregate and inbox</li>
 <li><b>Optional channels</b> — ChatOps/SMTP when integrated and rules enabled</li>
 <li><b>Administrator acts</b> — Open linked resource, approve access, or mark read</li>
 </ul>
 </div>
 </div>

 <div class="runtime-card">
 <div class="bottom-icon">◇</div>
 <div>
 <h3>Errors and empty states</h3>
 <ul>
 <li><strong>Notifications unavailable</strong> — Dashboard API failure; use <strong>Retry</strong></li>
 <li><strong>No notifications yet</strong> — Empty inbox; not mock data</li>
 <li><strong>No matching filters</strong> — Table search or filter excludes all rows</li>
 </ul>
 </div>
 </div>
 </div>

 </section>

 </main>
</div>


<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/administration/subscription/' | relative_url }}">
       ← Subscription &amp; licenses
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/administration/audit-logs/' | relative_url }}">
       Audit Logs →
    </a>

</nav>
