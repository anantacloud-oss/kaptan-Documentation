---
layout: default
title: Integration Hub
parent: Administration
nav_order: 1
permalink: /kaptan/administration/integration-hub/
---

<link rel="stylesheet" href="{{ '/assets/css/audit-logs.css' | relative_url }}">

<div class="audit-page">

  <header class="audit-hero">
    <h1>Administration — Integration Hub</h1>
    <p>
      Connect and manage external systems, cloud credentials, identity, secrets, ChatOps, email,
      and AI providers across your Kubernetes platform — with live health, activity, and catalog views.
    </p>
  </header>

  <div class="audit-info">
    <span class="audit-info-icon">i</span>
    <span>Open <strong>Administration → Integration Hub</strong> (<code>/administration/integrations</code>)</span>
    <b>•</b>
    <span>Category configure flows live under <code>/administration/integrations/&lt;area&gt;</code></span>
  </div>

  <section>
    <h2>Permissions</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Action</th><th>Permission</th></tr>
        </thead>
        <tbody>
          <tr><td>View Integration Hub dashboard, catalog, and provider status</td><td>Signed-in user with Administration access (tenant membership)</td></tr>
          <tr><td>Configure providers, credentials, webhooks, and integration records</td><td><code>integrations:manage</code> or admin role</td></tr>
          <tr><td>Install marketplace plugins tied to integrations</td><td><code>integrations:manage</code> (same gate as cluster plugins)</td></tr>
          <tr><td>Manage runners used by automation</td><td><code>integrations:manage</code> on <code>/administration/runners</code></td></tr>
        </tbody>
      </table>
    </div>
    <p class="note">Individual category pages show <em>Admin access required to manage integrations</em> when <code>integrations:manage</code> is missing.</p>
  </section>

  <section class="audit-toolbar-actions">
    <h2>Page actions</h2>
    <ul>
      <li><strong>Time window</strong> — compare KPIs and health trends for the selected window vs the previous window (default <em>30 days</em>); persisted in the URL query <code>?window=</code></li>
      <li><strong>Refresh</strong> — reload <code>GET /api/integrations/dashboard</code> data</li>
      <li><strong>Manage Providers</strong> — switches to the <strong>Providers</strong> tab</li>
      <li><strong>Add Integration</strong> — opens the <strong>Providers</strong> tab to pick a category</li>
      <li><strong>Tab navigation</strong> — <code>?view=</code> query for Overview, Providers, Access &amp; Roles, Runners, Audit Logs, Settings (<strong>Workflows</strong> tab appears when Pipelines UI is enabled)</li>
    </ul>
  </section>

  <section class="audit-kpis">
    <h2>Overview KPIs</h2>
    <p>Trend tiles compare the current window with the immediately preceding window (live tenant data):</p>

    <div class="audit-kpi">
      <div class="audit-kpi-icon blue">▣</div>
      <div><span>Total integrations</span><small>Configured integration records</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon green">□</div>
      <div><span>Enabled</span><small>Active / enabled connections</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon purple">◇</div>
      <div><span>Providers</span><small>Distinct provider types in use</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon orange">♙</div>
      <div><span>Categories</span><small>Integration categories represented</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon blue">⚙</div>
      <div><span>Active workflows</span><small>Workflows consuming integrations</small></div>
    </div>
    <div class="audit-kpi">
      <div class="audit-kpi-icon green">!</div>
      <div><span>Health %</span><small>Healthy vs degraded vs failed configured integrations</small></div>
    </div>

    <p class="note">Empty or errored dashboard loads show <strong>Integration Hub unavailable</strong> with a <strong>Retry</strong> action — no fabricated KPIs.</p>
  </section>

  <section class="audit-analytics">
    <h2>Overview analytics</h2>
    <p>Charts on the <strong>Overview</strong> tab use the selected time window.</p>

    <div class="audit-chart-grid">

      <div class="audit-chart">
        <h3>Integrations by category</h3>
        <p>Donut of category counts (delivery, identity, operations, and related groupings).</p>
      </div>

      <div class="audit-chart">
        <h3>Health trend</h3>
        <p>Line chart of health percentage over time buckets from the dashboard API.</p>
      </div>

      <div class="audit-chart">
        <h3>Provider status</h3>
        <p>Connected vs available vs coming-soon catalog providers.</p>
      </div>

      <div class="audit-chart">
        <h3>Health status</h3>
        <p>Bar breakdown: healthy, degraded, and failed configured integrations.</p>
      </div>

      <div class="audit-chart">
        <h3>Recent activity</h3>
        <p>Latest create/update events; <strong>View All →</strong> jumps to the <strong>Audit Logs</strong> tab.</p>
      </div>

      <div class="audit-chart">
        <h3>AI insights</h3>
        <p>Recommendations derived from hub state; <strong>View Details →</strong> opens <strong>Providers</strong>.</p>
      </div>

      <div class="audit-chart">
        <h3>Integration catalog</h3>
        <p>Featured provider cards with links into configure areas; <strong>Browse All →</strong> opens provider categories.</p>
      </div>

    </div>
  </section>

  <section class="audit-workspace">

    <h2>Hub tabs</h2>

    <div class="audit-toolbar">
      <p><strong>Overview</strong> — KPIs, charts, activity, insights, and catalog grid.</p>
      <p><strong>Providers</strong> — shortcuts to top integration categories (delivery, source control, cloud, cluster registration, auth, secrets, and more).</p>
      <p><strong>Workflows</strong> — link to <code>/workflows</code> when pipelines UI is enabled.</p>
      <p><strong>Access &amp; Roles</strong> — link to <code>/administration/access</code> for credential governance.</p>
      <p><strong>Runners</strong> — link to <code>/administration/runners</code>.</p>
      <p><strong>Audit Logs</strong> — link to <code>/administration/audit</code> for integration-related control-plane events.</p>
      <p><strong>Settings</strong> — quick links to source control, cloud providers, secret management, auth, and ChatOps areas.</p>
    </div>

    <h3>Top-level hub categories</h3>
    <p>Nine primary cards (aligned with the product catalog); each opens a dedicated administration area:</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Category</th><th>Route</th><th>Purpose</th></tr>
        </thead>
        <tbody>
          <tr><td>Delivery &amp; GitOps</td><td><code>/administration/integrations/delivery</code></td><td>Registries, blueprints, delivery extensions</td></tr>
          <tr><td>Source Control</td><td><code>/administration/integrations/source-control</code></td><td>GitHub, GitLab, Bitbucket — repos, webhooks, GitOps</td></tr>
          <tr><td>Cloud Providers</td><td><code>/administration/integrations/cloud-providers</code></td><td>AWS, Google Cloud, Azure credentials</td></tr>
          <tr><td>Cluster Registration</td><td><code>/administration/integrations/cluster-registration</code></td><td>EKS, GKE, AKS, custom Kubernetes registration</td></tr>
          <tr><td>Auth Providers</td><td><code>/administration/integrations/auth</code></td><td>OIDC, SAML, Entra ID, Okta, Google SSO</td></tr>
          <tr><td>Secret Management</td><td><code>/administration/integrations/secret-management</code></td><td>Platform vault, cloud secret managers, HashiCorp Vault</td></tr>
          <tr><td>ChatOps</td><td><code>/administration/integrations/chatops</code></td><td>Slack, Google Chat, Microsoft Teams notifications</td></tr>
          <tr><td>Communication</td><td><code>/administration/integrations/communication</code></td><td>SMTP and outbound email (e.g. SMTP configuration sub-route)</td></tr>
          <tr><td>AI Providers</td><td><code>/administration/integrations/ai-providers</code></td><td>OpenAI, Gemini, Claude, Ollama for assistant and AI gateway</td></tr>
        </tbody>
      </table>
    </div>

    <h3>Category workspace pattern</h3>
    <p>Inside each area, the <strong>Integration Hub console</strong> layout typically includes:</p>
    <ul>
      <li><strong>KPI strip</strong> — Providers, Configured, Needs setup, Completion % (or a category-specific fourth KPI)</li>
      <li><strong>Overview chart</strong> — Donut and per-provider bars with tones <em>ready</em>, <em>partial</em>, <em>idle</em></li>
      <li><strong>Provider list</strong> — Cards with status, configure actions, and validation before save</li>
    </ul>

    <div class="audit-table-wrap">
      <p>Configure flows use shared hub components:</p>
      <ul>
        <li><strong>Provider detail</strong> — Connection status, metadata, and links to configure</li>
        <li><strong>Configure modal / page</strong> — Credential fields per provider; validation dialog on errors</li>
        <li><strong>Test connection</strong> — Where supported, verifies credentials before marking ready</li>
      </ul>
    </div>

    <h3>Logical groups (sidebar taxonomy)</h3>
    <p>Finer-grained cards also roll up into three groups:</p>
    <ul>
      <li><strong>Delivery &amp; GitOps</strong> — Source control, platform blueprints, container registries</li>
      <li><strong>Identity &amp; cluster access</strong> — Auth, cloud providers, secret stores, cluster registration, Kubernetes authentication</li>
      <li><strong>Operations &amp; alerts</strong> — ChatOps, SMTP, AI providers</li>
    </ul>

    <p class="note">Legacy <code>/settings/auth</code> redirects to <code>/administration/integrations/auth</code>.</p>

  </section>

  <section>
    <h2>API and data sources</h2>
    <ul>
      <li><strong>Dashboard</strong> — <code>GET /api/v1/integrations/dashboard?window=</code> (proxied at <code>/api/integrations/dashboard</code>)</li>
      <li><strong>CRUD</strong> — <code>/api/v1/integrations</code> for integration records (browser uses Next.js proxy)</li>
      <li><strong>Catalog</strong> — Static hub categories (nine top-level areas) merged with tenant connection state on the server</li>
    </ul>
    <p class="note">Trend labels describe comparison with the <em>previous</em> window of equal length — not calendar month boundaries unless that window is selected.</p>
  </section>

  <section>
    <h2>Related administration</h2>
    <ul>
      <li><strong>Access</strong> — <code>/administration/access</code> — who can rotate and revoke integration credentials</li>
      <li><strong>Runners</strong> — <code>/administration/runners</code> — execution environments for automation that consumes providers</li>
      <li><strong>Audit logs</strong> — <code>/administration/audit</code> — search integration create, update, and credential events</li>
      <li><strong>Clusters</strong> — <code>/clusters</code> — operational fleet after clusters are registered via the hub</li>
    </ul>
  </section>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/monitoring/dashboards/' | relative_url }}">
       ← Dashboards
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/administration/subscription/' | relative_url }}">
       Subscription & licenses →
    </a>

</nav>
