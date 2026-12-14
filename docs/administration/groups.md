---
layout: default
title: Groups
parent: Administration
nav_order: 11
permalink: /kaptan/administration/groups/
---

<link rel="stylesheet" href="{{ '/assets/css/groups.css' | relative_url }}">

<div class="admin-groups-page">

  <h1>Administration — Groups</h1>
  <p class="admin-groups-lead">
    Internal Kaptan groups (stored as <strong>teams</strong>) for collaboration and RBAC, plus read-only groups synchronized from your identity provider via SCIM.
    These are <strong>not</strong> workflow <strong>Runners</strong> — runner hosts live under <strong>Administration → Runners</strong>.
  </p>

  <div class="admin-groups-info">
    <span class="info-dot">i</span>
    <span>Open <strong>Administration → Groups</strong> in the sidebar (<code>/administration/groups</code>).</span>
    <span class="info-separator">•</span>
    <span>Also linked from <strong>Access &amp; roles</strong> and <strong>Users → Settings</strong>.</span>
    <span class="info-separator">•</span>
    <span>Supplemental custom roles and break-glass: <strong>Access &amp; roles → Assignments</strong></span>
  </div>

  <section class="groups-panel about-groups">
    <h2><span class="panel-icon green-icon">✓</span> Groups console (UI V2)</h2>
    <p>Backed by <code>GET /api/teams/dashboard?window=</code> (default <strong>30 days</strong>). Tabs via <code>?view=overview|groups|members|assignments|sync|settings</code>.</p>
    <ul>
      <li>KPIs: total groups, internal, synced, total members, groups with role assignments</li>
      <li>Charts: groups by source, membership trend, groups by role assignment</li>
      <li>Toolbar: time window, <strong>Refresh</strong>, <strong>Create Group</strong>, <strong>Sync Directory</strong></li>
      <li>Quick actions: create group, manage members, assign roles, open directory sync</li>
    </ul>
  </section>

  <div class="groups-tabs">
    <button class="groups-tab active" type="button">
      <span class="tab-icon">♙</span>
      Internal groups
    </button>
    <button class="groups-tab" type="button">
      <span class="tab-icon cloud">☁</span>
      Synced groups
    </button>
  </div>

  <section class="groups-workspace">
    <div class="groups-toolbar">
      <p>API model: organization <strong>teams</strong> (<code>/api/teams</code>). Synced rows have <code>source=synced</code> and an <code>externalId</code> from directory sync.</p>
    </div>

    <h2>All Groups panel</h2>
    <p>The embedded <strong>Administration groups</strong> table uses internal vs synced source tabs and search on name, description, or external ID.</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Column</th><th>Content</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Name</strong></td><td>Group name; synced groups show external ID when present</td></tr>
          <tr><td><strong>Description</strong></td><td>Optional description</td></tr>
          <tr><td><strong>Role</strong></td><td>Platform RBAC role dropdown (built-in/custom refs) — creates <code>subjectType: team</code> assignments</td></tr>
          <tr><td><strong>Members</strong></td><td>Member count; members modal lists users with remove chips (internal groups only)</td></tr>
          <tr><td><strong>Source</strong></td><td><em>Internal</em> or <em>Synced</em> pill</td></tr>
          <tr><td><strong>Actions</strong></td><td>View members; edit/delete for internal groups only</td></tr>
        </tbody>
      </table>
    </div>

    <p class="note">Overview table (V2) adds status filters (active, synced, empty) and columns for source, role label, and status.</p>

    <h2>Synced groups</h2>
    <div class="callout callout-info">
      <div class="callout-icon">i</div>
      <p>Synced groups are provisioned from SCIM/directory sync and <strong>cannot be created, renamed, or deleted</strong> in Kaptan. Membership is managed in your IdP unless the group is internal.</p>
    </div>

    <div class="table-wrap">
      <table>
        <thead><tr><th>Behavior</th><th>Detail</th></tr></thead>
        <tbody>
          <tr><td>View members</td><td>Read-only member list in the members modal</td></tr>
          <tr><td>Role assignment</td><td>Platform role can still be assigned to the synced group via the Role dropdown (requires <code>users:manage</code> on assignments API)</td></tr>
          <tr><td>Directory sync</td><td>Configure under <code>/settings/directory-sync</code> (linked from Groups tabs)</td></tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="operation-grid">
    <div>
      <h2>Create internal group</h2>
      <ol class="steps">
        <li>Click <strong>Create group</strong> in the panel header or V2 toolbar.</li>
        <li>Enter <strong>Name</strong> (required) and optional <strong>Description</strong>.</li>
        <li>Submit — <code>POST /api/teams</code>.</li>
      </ol>
      <p class="note">Requires <code>teams:manage</code>.</p>
    </div>

    <div>
      <h2>Edit &amp; members</h2>
      <ol class="steps">
        <li>Edit name/description with the pencil action — <code>PATCH /api/teams/{id}</code>.</li>
        <li>Open <strong>View members</strong> to see chips for each user.</li>
        <li>For internal groups, <strong>Add member</strong> selects internal or synced organization users (<code>POST …/members</code>).</li>
        <li>Remove members with the chip × control — <code>DELETE …/members/{userId}</code>.</li>
      </ol>
    </div>

    <div>
      <h2>Delete internal group</h2>
      <ol class="steps">
        <li>Use the delete action on an internal group.</li>
        <li>Confirm in the dialog — <code>DELETE /api/teams/{id}</code>.</li>
      </ol>
      <p class="note">Removing a group clears team memberships; supplemental RBAC assignments should be revoked separately if needed.</p>
    </div>
  </section>

  <section>
    <h2>Permissions</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Action</th><th>Requirement</th></tr></thead>
        <tbody>
          <tr><td>Open Groups page (sidebar)</td><td>Platform role <code>admin</code> or <code>owner</code></td></tr>
          <tr><td>List teams / view dashboard</td><td><code>teams:read</code> (viewer and above)</td></tr>
          <tr><td>Create, edit, delete internal groups; add/remove members</td><td><code>teams:manage</code> (admin and above)</td></tr>
          <tr><td>Assign platform role to group (Role dropdown)</td><td><code>users:manage</code> via <code>/api/rbac/assignments</code></td></tr>
          <tr><td>Custom scoped roles &amp; break-glass for groups</td><td><strong>Access &amp; roles → Assignments</strong> (<code>users:manage</code>)</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2>Using groups for access</h2>
    <ul>
      <li>The <strong>Role</strong> column assigns a <strong>platform</strong> role to the group; members inherit effective permissions through RBAC assignment resolution.</li>
      <li>For <strong>custom roles</strong>, cluster/namespace scope, or time-limited grants, use <strong>Access &amp; roles → Assignments</strong> with principal type <strong>Group</strong>.</li>
      <li>Group membership is independent of each user’s platform membership role on the <strong>Users</strong> page.</li>
      <li>When directory sync updates group membership, effective access for users changes on the next sync.</li>
    </ul>
  </section>

  <div class="groups-bottom">
    <section class="groups-panel about-groups">
      <h2><span class="panel-icon green-icon">✓</span> About groups</h2>
      <ul>
        <li>Teams simplify RBAC: assign once to a group instead of every user.</li>
        <li><strong>Group Members</strong> tab reuses the same administration panel for membership workflows.</li>
        <li><strong>Role Assignments</strong> tab deep-links to <code>/administration/access?view=assignments</code>.</li>
        <li>Insights on the overview tab surface operational recommendations from live tenant data.</li>
      </ul>
      <div class="panel-note green-note">
        <span class="panel-note-icon">ⓘ</span>
        <p>
          Groups are tenant administration objects, not Kubernetes RBAC <code>Group</code> resources.
          Do not confuse with <strong>Runners</strong> (workflow execution hosts).
        </p>
      </div>
    </section>

    <section class="groups-panel about-tabs">
      <h2><span class="panel-icon orange-icon">i</span> Console tabs</h2>
      <div class="tab-explanation">
        <div class="explain-icon internal-icon">♧</div>
        <div><strong>All Groups / Group Members:</strong> Full team directory, membership modals, and internal group lifecycle.</div>
      </div>
      <div class="tab-explanation synced-explanation">
        <div class="explain-icon synced-icon">☁</div>
        <div><strong>Directory Sync / Settings:</strong> SCIM endpoints, IdP mapping, and links to Access &amp; roles configuration.</div>
      </div>
    </section>
  </div>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/administration/users/' | relative_url }}">
       ← Users
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/administration/mfa/' | relative_url }}">
       MFA →
    </a>

</nav>
