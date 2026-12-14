---
layout: default
title: Users
parent: Administration
nav_order: 10
permalink: /kaptan/administration/users/
---

<link rel="stylesheet" href="{{ '/assets/css/users.css' | relative_url }}">

<div class="ura-page">

  <header class="ura-title-block">
    <h1>Administration — Users</h1>
    <p>Manage internal and directory-synced members, platform roles, and organization access. Supplemental RBAC assignments and break-glass grants live under <strong>Access &amp; roles</strong>.</p>
  </header>

  <div class="ura-info-box">
    <span class="ura-info-icon">i</span>
    <p>
      Open <strong>Administration → Users</strong> in the sidebar (<code>/administration/users</code>).<br>
      Each user has a <strong>platform role</strong> (owner, admin, member, viewer, or unassigned) that applies tenant-wide.
      <strong>Scope</strong> for custom roles and cluster/namespace grants is configured on <strong>Access &amp; roles</strong>.
    </p>
  </div>

  <!-- 1. USERS & MEMBERSHIP -->
  <section class="ura-section">
    <h2><span class="ura-number">1</span> Users &amp; membership</h2>
    <p class="ura-intro">
      People join the tenant as <strong>internal</strong> accounts (password) or <strong>synced</strong> identities from SCIM/directory sync.
    </p>

    <div class="ura-card-grid four">

      <article class="ura-card">
        <div class="ura-icon">♟+</div>
        <h3>Create internal user</h3>
        <p>Email, name, password, and initial platform role — <code>POST /api/users</code>. Subject to available license seats.</p>
      </article>

      <article class="ura-card">
        <div class="ura-icon">✉</div>
        <h3>Invite / Create</h3>
        <p>The UI V2 toolbar offers <strong>Invite</strong> and <strong>Create Internal</strong>; both open the internal-user flow on the <strong>All Users</strong> tab.</p>
      </article>

      <article class="ura-card">
        <div class="ura-icon">♟♟</div>
        <h3>Directory sync</h3>
        <p>Synced users are provisioned from your IdP via SCIM — managed as <em>IdP managed</em> in the actions column (no local delete).</p>
      </article>

      <article class="ura-card">
        <div class="ura-icon">♟✓</div>
        <h3>User status</h3>
        <p><strong>Active</strong> or <strong>Disabled</strong> for internal users (<code>PATCH …/active</code>). Disabled users cannot sign in.</p>
      </article>

    </div>
  </section>

  <!-- 2. CONSOLE TABS -->
  <section class="ura-section">
    <h2><span class="ura-number">2</span> Users console</h2>
    <p class="ura-intro">
      UI V2 dashboard backed by <code>GET /api/users/dashboard?window=</code> (default <strong>30 days</strong>). Tabs: <code>?view=overview|users|invitations|directory|authentication|settings</code>.
    </p>

    <div class="ura-assignment-flow">

      <article class="ura-flow-card">
        <div class="ura-flow-icon">▦</div>
        <h3>Overview</h3>
        <p>KPIs, status donut, user trend, roles breakdown, AI insights, alerts, and user table snapshot.</p>
      </article>

      <div class="ura-flow-arrow">→</div>

      <article class="ura-flow-card">
        <div class="ura-flow-icon">♟</div>
        <h3>All Users</h3>
        <p>Embedded administration panel — live list, search, role editors, and internal-user lifecycle.</p>
      </article>

      <div class="ura-flow-arrow">→</div>

      <article class="ura-flow-card">
        <div class="ura-flow-icon">✉</div>
        <h3>Invitations</h3>
        <p>Shortcuts to create internal users or open directory sync.</p>
      </article>

      <div class="ura-flow-arrow">→</div>

      <article class="ura-flow-card">
        <div class="ura-flow-icon">✓</div>
        <h3>Directory / Auth / Settings</h3>
        <p>Links to Directory Sync, MFA, auth providers, Access &amp; roles, and Groups.</p>
      </article>

    </div>
  </section>

  <!-- 3. PLATFORM ROLES -->
  <section class="ura-section">
    <h2><span class="ura-number">3</span> Platform role assignment</h2>
    <p class="ura-intro">Change a user’s tenant-wide role from the <strong>Role</strong> dropdown on the All Users table (<code>PATCH /api/users/{id}/role</code>).</p>

    <table class="ura-table ura-role-table">
      <thead>
        <tr>
          <th>Role</th>
          <th>Description</th>
          <th>Typical use</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><span class="ura-table-icon">♛</span><strong>Owner</strong></td>
          <td>Same platform permissions as admin, plus <code>billing:manage</code>. Only owners can assign owner.</td>
          <td>Tenant owners and billing administrators.</td>
        </tr>
        <tr>
          <td><span class="ura-table-icon">♜</span><strong>Admin</strong></td>
          <td>Full namespace/cluster CRUD, user administration, integrations, and tenant settings.</td>
          <td>Platform and cluster administrators.</td>
        </tr>
        <tr>
          <td><span class="ura-table-icon">♟♟</span><strong>Member</strong></td>
          <td>Namespace operator — create/modify workloads and config; limited deletes and no namespace RBAC changes.</td>
          <td>Developers and SREs running workloads.</td>
        </tr>
        <tr>
          <td><span class="ura-table-icon">●</span><strong>Viewer</strong></td>
          <td>Read-only across cluster and namespace resources.</td>
          <td>Auditors and read-only stakeholders.</td>
        </tr>
        <tr>
          <td><span class="ura-table-icon ura-muted-icon">●</span><strong>Unassigned</strong></td>
          <td>No effective platform privileges until a role is selected.</td>
          <td>New or deprovisioned accounts pending assignment.</td>
        </tr>
      </tbody>
    </table>

    <p class="note">Synced users: the role dropdown notes that directory sync may overwrite the role on the next sync. For custom roles, cluster scope, and group assignments, use <strong>Access &amp; roles</strong>.</p>
  </section>

  <!-- 4. ALL USERS PANEL -->
  <section class="ura-section">
    <h2><span class="ura-number">4</span> All Users panel</h2>
    <p class="ura-intro">Loaded from <code>GET /api/users</code> with filters for internal vs synced and search on name, email, or external ID.</p>

    <div class="ura-groups-layout">

      <article class="ura-group-card">
        <div class="ura-group-icon">♟♟♟</div>
        <div>
          <h3>Columns</h3>
          <p>Name, email, status, platform role, <strong>Ally role</strong> (AI assistant access: admin / member / viewer), last login, actions.</p>
        </div>
      </article>

      <article class="ura-group-card">
        <div class="ura-group-icon">✓</div>
        <div>
          <h3>Internal user actions</h3>
          <p>Disable/enable, edit profile and password, remove user (permanent). Synced users show <em>IdP managed</em>.</p>
        </div>
      </article>

      <div class="ura-benefits">
        <div class="ura-benefits-title">
          <span class="ura-check-icon">✓</span>
          Overview KPIs
        </div>
        <ul>
          <li>Total, internal, synced, active, and inactive counts (trends vs prior window).</li>
          <li>Status donut: active, inactive, pending invite where applicable.</li>
          <li>Operational alerts (for example no users yet, seat pressure).</li>
        </ul>
      </div>

    </div>
  </section>

  <!-- 5. RELATED -->
  <section class="ura-section">
    <h2><span class="ura-number">5</span> Important notes</h2>

    <div class="ura-notes">
      <div class="ura-note">
        <span>◎</span>
        <p><strong>users:manage</strong> is required for user administration APIs (admin rank and above).</p>
      </div>

      <div class="ura-note">
        <span>⬟</span>
        <p>Sidebar access requires platform role <code>admin</code> or <code>owner</code>.</p>
      </div>

      <div class="ura-note">
        <span>♟♟</span>
        <p><strong>Groups</strong> (<code>/administration/groups</code>) assign shared roles to teams; members inherit group supplemental grants from Access &amp; roles.</p>
      </div>

      <div class="ura-note">
        <span>🔒</span>
        <p>License seats: creating users may fail with <code>no_license_seats</code> — free a seat under <strong>Subscription &amp; licenses</strong> first.</p>
      </div>
    </div>
  </section>

  <div class="ura-reminder">
    <span class="ura-info-icon">i</span>
    <p>
      <strong>Remember:</strong>
      Use the least-privilege platform role, separate human identities from service identities/API keys, and review synced vs internal users regularly.
    </p>
  </div>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/administration/api-keys/' | relative_url }}">
       ← API keys
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/administration/groups/' | relative_url }}">
       Groups →
    </a>

</nav>
