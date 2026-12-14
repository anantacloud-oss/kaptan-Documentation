---
layout: default
title: Access & Roles
parent: Administration
nav_order: 8
permalink: /kaptan/administration/access/
---

<link rel="stylesheet" href="{{ '/assets/css/integration.css' | relative_url }}">

<div class="integrations-page">

  <header class="integrations-hero">
    <h1>Administration — Access &amp; Roles</h1>
    <p class="page-subtitle">
      Define platform and Kubernetes permissions, create scoped custom roles, assign access to users and groups, and grant time-limited break-glass elevation with audit context.
    </p>
  </header>

  <div class="info-banner">
    <span class="info-icon">ⓘ</span>
    <span>Open <strong>Administration → Access &amp; roles</strong> in the sidebar (<code>/administration/access</code>) <span class="separator">•</span> User invitations and directory membership are managed under <strong>Users</strong> and <strong>Groups</strong> <span class="separator">•</span> Policy engines that gate changes live under <strong>Governance</strong></span>
  </div>

  <section>
    <h2>Permissions</h2>
    <p>Viewing the Access &amp; Roles dashboard and the RBAC catalog requires a signed-in user. <strong>Creating or changing</strong> roles and assignments requires admin-level access.</p>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Scope</th><th>Requirement</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Open Access &amp; Roles UI (sidebar requires admin membership)</td>
            <td>Platform role <code>admin</code> or <code>owner</code> (sidebar <code>minRole: admin</code>)</td>
          </tr>
          <tr>
            <td>Read RBAC catalog (built-in matrix + tenant custom roles)</td>
            <td><code>GET /api/rbac/catalog</code> — authenticated session</td>
          </tr>
          <tr>
            <td>Dashboard, list/create/edit/delete custom roles, assign or revoke supplemental roles, break-glass grants</td>
            <td><code>users:manage</code> (API message: <em>access administration requires an admin role</em>)</td>
          </tr>
          <tr>
            <td>Assign the <code>owner</code> platform role to another user</td>
            <td><code>owner</code> only (enforced when saving user role)</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="note">Supplemental role assignments stack on a user’s platform role (owner, admin, member, viewer). Custom roles use refs like <code>custom:&lt;id&gt;</code>. Changes are reflected in <strong>Audit logs</strong> where applicable.</p>
  </section>

  <section class="integration-hub">
    <div class="hub-intro">
      <div class="hub-icon">♧</div>
      <div>
        <h2>Access &amp; roles hub</h2>
        <p>UI V2 operations console backed by live tenant data — KPIs, charts, and tables are not fixed counts. Default analytics window is <strong>30 days</strong> (<code>?window=24h|7d|30d|90d</code>). Tab selection uses <code>?view=overview|roles|users|groups|assignments|breakglass|policies</code> (aliases <code>break-glass</code>, <code>break_glass</code>).</p>
      </div>
    </div>

    <div class="hub-actions">
      <h3>Toolbar actions</h3>
      <ul>
        <li><strong>Create Role</strong> — opens the custom-role wizard and switches to the <strong>Roles</strong> tab</li>
        <li><strong>Assign Access</strong> — opens the assignment modal and switches to <strong>Assignments</strong></li>
        <li><strong>Refresh</strong> — reloads <code>/api/rbac/dashboard</code> and <code>/api/rbac/assignments</code></li>
        <li><strong>More menu</strong> — shortcuts to Users, Groups, Policies, and role management</li>
      </ul>
      <p class="note">Live banner compares the selected window with the previous period of equal length.</p>
    </div>
  </section>

  <section>
    <h2 class="section-title">Console tabs</h2>
    <p class="section-description">Seven tabs mirror the in-product <strong>Access &amp; Roles</strong> navigation. Users and Groups deep-link to dedicated administration pages; break-glass embeds the full legacy RBAC panel for grants and revocations.</p>

    <div class="integration-grid">

      <div class="integration-card">
        <div class="card-icon purple">▣</div>
        <div class="card-content">
          <h3>Overview <span>›</span></h3>
          <p>KPIs, users-by-role donut, access-activity trend, permission coverage, governance checklist, break-glass summary, alerts, and a roles snapshot table.</p>
          <small><code>?view=overview</code> (default)</small>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon green">♙</div>
        <div class="card-content">
          <h3>Roles <span>›</span></h3>
          <p>System and custom roles — search, filters (type, scope, status), RBAC overview charts, governance cards, and role directory with actions menu.</p>
          <small><code>?view=roles</code></small>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon blue">☺</div>
        <div class="card-content">
          <h3>Users <span>›</span></h3>
          <p>Link card to <strong>Administration → Users</strong> for invites, activation, and platform membership roles.</p>
          <small><code>/administration/users</code></small>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon orange">▦</div>
        <div class="card-content">
          <h3>Groups <span>›</span></h3>
          <p>Link card to <strong>Administration → Groups</strong> for internal teams and SCIM-synced groups.</p>
          <small><code>/administration/groups</code></small>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon cyan">⇄</div>
        <div class="card-content">
          <h3>Assignments <span>›</span></h3>
          <p>Users and groups with supplemental roles — filters by type and status, assignment activity charts, <strong>Assign role</strong> (export/import marked coming soon).</p>
          <small><code>?view=assignments</code></small>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon pink">⚡</div>
        <div class="card-content">
          <h3>Break-Glass Access <span>›</span></h3>
          <p>Time-limited elevated assignments with reason and TTL presets; grant, revoke, and paginated active/historical rows.</p>
          <small><code>?view=breakglass</code></small>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon purple">◈</div>
        <div class="card-content">
          <h3>Policies <span>›</span></h3>
          <p>Jump to <strong>Governance</strong> — OPA, Gatekeeper, and Kyverno policies that enforce privileged changes.</p>
          <small><code>/governance</code></small>
        </div>
      </div>

    </div>
  </section>

  <section class="audit-analytics">
    <h2>Overview analytics</h2>
    <p>Overview KPIs (each with sparkline/trend vs prior window where applicable):</p>

    <div class="audit-kpis">
      <div class="audit-kpi">
        <div class="audit-kpi-icon green">▣</div>
        <div><span>Users</span><small>Members in the tenant</small></div>
      </div>
      <div class="audit-kpi">
        <div class="audit-kpi-icon blue">▣</div>
        <div><span>Groups</span><small>Teams / groups</small></div>
      </div>
      <div class="audit-kpi">
        <div class="audit-kpi-icon purple">⌘</div>
        <div><span>Roles</span><small>System + custom role definitions</small></div>
      </div>
      <div class="audit-kpi">
        <div class="audit-kpi-icon green">✓</div>
        <div><span>Assignments</span><small>Active supplemental grants</small></div>
      </div>
      <div class="audit-kpi">
        <div class="audit-kpi-icon orange">!</div>
        <div><span>JIT active</span><small>Break-glass sessions currently active</small></div>
      </div>
    </div>

    <div class="audit-chart-grid">
      <div class="audit-chart">
        <h3>Users by role</h3>
        <p>Distribution across owner, admin, member, viewer, and custom roles.</p>
      </div>
      <div class="audit-chart">
        <h3>Access activity</h3>
        <p>Grant events bucketed over the selected window.</p>
      </div>
      <div class="audit-chart">
        <h3>Permission coverage</h3>
        <p>Total permissions and counts grouped by system, namespace-scoped, and custom roles.</p>
      </div>
    </div>

  </section>

  <section>
    <h2>Built-in platform roles</h2>
    <p>Four system roles ship with every tenant. Permissions combine platform capabilities, Kubernetes namespace matrices, cluster matrices, and per-kind rules from the catalog.</p>

    <div class="integration-grid">

      <div class="integration-card">
        <div class="card-icon blue">◎</div>
        <div class="card-content">
          <h3>Viewer <code>viewer</code></h3>
          <p>Read-only — inspect cluster and namespace resources; cannot create, modify, or delete.</p>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon green">◈</div>
        <div class="card-content">
          <h3>Member <code>member</code></h3>
          <p>Namespace operator — create and modify workloads, config, network, and storage; cannot delete resources, Secrets, or change namespace RBAC.</p>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon orange">♙</div>
        <div class="card-content">
          <h3>Admin <code>admin</code></h3>
          <p>Cluster operator — full namespace CRUD (including Secrets and RBAC), cluster-scoped changes, and user administration.</p>
        </div>
      </div>

      <div class="integration-card">
        <div class="card-icon purple">★</div>
        <div class="card-content">
          <h3>Owner <code>owner</code></h3>
          <p>Tenant owner — same platform permissions as admin, plus <code>billing:manage</code>. Only owners can assign the owner role.</p>
        </div>
      </div>

    </div>
  </section>

  <section>
    <h2>Custom roles &amp; permission model</h2>
    <div class="scim-banner">
      <span class="info-icon">ⓘ</span>
      <span>
        Custom roles extend a <strong>base role</strong> (<code>viewer</code>–<code>owner</code>), choose <strong>cluster</strong> or <strong>namespace</strong> scope, and attach explicit permission strings. Cluster scope uses <code>clusterIds</code>; namespace scope uses <code>namespaceBindings</code> (cluster + namespace list). APIs: <code>POST/PATCH/DELETE /api/rbac/roles</code>.
      </span>
    </div>

    <p><strong>Operation areas</strong> in the catalog:</p>
    <ul>
      <li><strong>Cluster operations</strong> — registration, overview, cluster-scoped Kubernetes changes</li>
      <li><strong>Namespace operations</strong> — per-namespace workloads, config, network, storage, RBAC (view/create/modify/delete matrix)</li>
      <li><strong>Platform operations</strong> — workflows, deployments, policies, secrets vault, integrations, cost, AI, and administration</li>
    </ul>
    <p class="note">Representative platform permissions include <code>kube:read</code>, fine-grained <code>kube:ns:&lt;group&gt;:&lt;verb&gt;</code>, <code>kube:cluster:write</code>, <code>workflows:*</code>, <code>policies:*</code>, <code>integrations:manage</code>, <code>users:manage</code>, <code>tenant:manage</code>, <code>secrets:*</code>, and cost intelligence scopes. The catalog returns matrices for UI pickers and role previews.</p>
  </section>

  <section>
    <h2>Role assignment &amp; break-glass</h2>
    <p><strong>Supplemental assignments</strong> bind a user or group to a role ref (built-in or custom). List via <code>GET /api/rbac/assignments</code>; create with <code>POST /api/rbac/assignments</code>; revoke with <code>DELETE /api/rbac/assignments/{id}</code>. Assignments may include <code>expiresAt</code> and <code>reason</code> for just-in-time access.</p>
    <p><strong>Break-glass</strong> uses the same assignment store with TTL presets from the catalog (hours). Administrators grant through the embedded panel: pick subject, role, duration, and justification; revoke early when the incident ends. Overview shows <em>Active sessions</em> and <em>Requests (30d)</em>.</p>
  </section>

  <section>
    <h2>Errors and empty states</h2>
    <ul>
      <li><strong>Access dashboard unavailable</strong> — dashboard API failed; use <strong>Retry</strong></li>
      <li><strong>No roles / No assignments</strong> — empty tenant state; not fabricated preview data on live paths</li>
      <li><strong>No match filters</strong> — search or filter chips exclude all rows</li>
      <li><strong>Forbidden</strong> — caller lacks <code>users:manage</code> for mutating APIs</li>
    </ul>
  </section>

</div>


<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/administration/subscription/' | relative_url }}">
       ← Subscription &amp; licenses
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/administration/users/' | relative_url }}">
       Users →
    </a>

</nav>
