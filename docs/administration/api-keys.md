---
layout: default
title: API Keys
parent: Administration
nav_order: 5
permalink: /kaptan/administration/api-keys/
---

<link rel="stylesheet" href="{{ '/assets/css/mfa.css' | relative_url }}">

<div class="admin-mfa-page">

  <div class="mfa-hero">
    <div>
      <h1>Administration — API keys</h1>
      <p class="mfa-lead">Issue <code>kop_</code> bearer tokens for the Kaptan Enterprise CLI, CI/CD pipelines, and tenant automation. Secrets are shown once at creation; the platform stores only hashes and metadata.</p>

      <div class="mfa-info-banner">
        <span class="mfa-info-icon">i</span>
        <span>Open <strong>Administration → API keys</strong> in the sidebar (<code>/administration/api-keys</code>)</span>
        <span class="mfa-dot">•</span>
        <span>Cluster agent registration tokens use the <code>kca_</code> prefix — issued per cluster, not on this page</span>
        <span class="mfa-dot">•</span>
        <span>SCIM directory bearer tokens are managed under <strong>Users</strong> / directory sync</span>
      </div>
    </div>
  </div>

  <section>
    <h2>What it does</h2>
    <p>Administrators and members with token permission can:</p>
    <ul>
      <li>Create named API keys with optional description, scopes, read-only mode, and optional cluster restrictions</li>
      <li>Attach keys to the signed-in <strong>user</strong> or to a <strong>service identity</strong> for machine automation</li>
      <li>List key metadata (prefix, scopes, last used, active/revoked) and <strong>revoke</strong> keys irreversibly</li>
      <li>Register <strong>service identities</strong> as owners for automation-owned keys</li>
    </ul>
    <p class="note">Tokens authenticate to Kaptan control-plane APIs (for example <code>GET /api/v1/…</code>). They are not Kubernetes service account tokens.</p>
  </section>

  <section>
    <h2>Permissions &amp; licensing</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Action</th>
            <th>Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Open API keys page (sidebar)</td>
            <td>Platform role <code>admin</code> or <code>owner</code> (<code>minRole: admin</code>)</td>
          </tr>
          <tr>
            <td>List, create, revoke API keys (API)</td>
            <td><code>tokens:manage</code> (member rank and above in RBAC)</td>
          </tr>
          <tr>
            <td>Create new <code>kop_</code> tokens</td>
            <td>Active plan with <strong>Enterprise CLI</strong> entitlement (<code>enterprise_cli</code>); otherwise <code>license_required</code></td>
          </tr>
          <tr>
            <td>Scope selection at creation</td>
            <td>Capped to the creator’s effective permissions (cannot grant broader access than the user holds)</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="note">If the server returns 403/401 when loading keys, the page shows: <em>You need tokens:manage permission to manage API keys.</em> Create and revoke events are written to <strong>Audit logs</strong>.</p>
  </section>

  <section class="mfa-summary-grid">

    <section class="mfa-summary-card">
      <div class="summary-icon purple">♢</div>
      <div>
        <h2>Summary KPIs</h2>
        <p>At the top of the panel:</p>
        <ul>
          <li><strong>Active</strong> — keys without a <code>revokedAt</code> timestamp</li>
          <li><strong>Revoked</strong> — keys that were revoked (metadata retained)</li>
          <li><strong>Refresh</strong> — reloads <code>GET /api/tokens</code> (proxied to <code>/api/v1/tokens</code>)</li>
        </ul>
        <p class="mfa-help">CLI hint on the page: set <code>KAPTAN_SERVER</code>, <code>KAPTAN_API_TOKEN=kop_…</code>, then run <code>kaptan whoami</code>.</p>
      </div>
    </section>

    <section class="mfa-summary-card adoption-card">
      <div class="summary-icon green">♙</div>
      <div class="adoption-copy">
        <h2>Storage model</h2>
        <p>Rows live in <code>api_tokens</code> with <code>purpose=enterprise_cli</code>. Only a SHA-256 hash and a short <strong>prefix</strong> are stored after creation.</p>
        <p>The plaintext <code>kop_</code> secret is returned once in the <strong>API key created</strong> dialog — copy or reveal, then dismiss. It cannot be recovered from the UI.</p>
      </div>
    </section>

  </section>

  <section>
    <h2>API keys table</h2>
    <p>Columns: <strong>Name</strong> (and description), <strong>Owner</strong> (<code>user</code> or <code>service_account</code> plus service identity name), <strong>Prefix</strong>, <strong>Scopes</strong>, <strong>Last used</strong>, <strong>Status</strong> (Active / Revoked), and <strong>Revoke</strong> for active keys.</p>
    <p>Empty state: <em>No API keys yet. Click Create API key to issue a token.</em></p>
    <p class="note">The default list API returns keys owned by the signed-in user. Admins may request tenant-wide listing with <code>?all=1</code> on the backend; the current UI loads the default list.</p>
  </section>

  <section>
    <h2>Create API key</h2>
    <p>Opens the <strong>Create API key</strong> modal (<code>POST /api/tokens</code>).</p>
    <ul>
      <li><strong>Name</strong> (required) and optional <strong>description</strong></li>
      <li><strong>Owner</strong> — <em>User (this account)</em> or <em>Service identity</em> (requires an active identity)</li>
      <li><strong>Read-only</strong> — limits granted scopes to <code>*:read</code> patterns when enabled</li>
      <li><strong>Restrict to specific clusters</strong> — optional allow-list of cluster UUIDs on the token</li>
      <li><strong>Scopes</strong> — checkbox grid from <code>GET /api/tokens/scopes</code> (includes <code>*</code> and all RBAC permissions); selecting <code>*</code> clears other scope picks</li>
    </ul>
    <p>On success, the secret modal must be acknowledged before the new row is highlighted in the table.</p>
  </section>

  <section class="mfa-methods">
    <h2>Service identities</h2>
    <p class="section-subtitle">Collapsible section below the keys table — optional machine owners for automation.</p>

    <div class="mfa-method-grid">

      <article class="mfa-method-card">
        <div class="method-icon google">✣</div>
        <div class="method-content">
          <h3>Create identity</h3>
          <p>Name and description → <code>POST /api/service-identities</code>.</p>
          <div class="method-status">
            <strong>Used when</strong> owner type is Service identity in the create-key modal
          </div>
        </div>
      </article>

      <article class="mfa-method-card">
        <div class="method-icon microsoft">●</div>
        <div class="method-content">
          <h3>Active identities</h3>
          <p>Listed with <code>name</code> and <code>status</code>. Only <strong>active</strong> identities appear in the key owner dropdown.</p>
          <div class="method-status">
            <strong>Revoking</strong> a service identity revokes its API tokens server-side
          </div>
        </div>
      </article>

    </div>

    <p class="note">If no service identity exists, the create modal prompts you to create one on this page first.</p>
  </section>

  <section>
    <h2>Revoke API key</h2>
    <p>
      <strong>Revoke</strong> asks for confirmation, then calls <code>DELETE /api/tokens/{id}</code>.
      Revocation is permanent; issue a new key if automation still needs access.
    </p>
  </section>

  <section>
    <h2>Operational notes</h2>
    <ul>
      <li><strong>Do not commit</strong> <code>kop_</code> values — use CI secrets or <code>kaptan login --token-env</code></li>
      <li><strong>Expired tokens</strong> — the backend honors <code>expiresAt</code> when set; the create UI does not expose expiry today (API may support it)</li>
      <li><strong>Wrong token type</strong> — <code>kca_</code> registration secrets cannot call user APIs; cluster detail issues those separately</li>
    </ul>
  </section>

  <div class="mfa-links-grid">

    <section class="mfa-link-card blue-card">
      <div class="link-icon">i</div>
      <div>
        <h2>Enterprise CLI authentication</h2>
        <p>
          See product docs for <code>kaptan login</code>, environment variables, and CI patterns.
          Tokens are always created in the UI — the CLI does not mint <code>kop_</code> secrets.
        </p>
      </div>
    </section>

    <section class="mfa-link-card purple-card">
      <div class="link-icon">♙</div>
      <div>
        <h2>Related administration</h2>
        <p>
          Platform membership roles: <strong>Access &amp; roles</strong> and <strong>Users</strong>.
          Fine-grained RBAC matrices define which scopes appear in the picker.
        </p>
      </div>
    </section>

  </div>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/administration/access/' | relative_url }}">
       ← Access &amp; roles
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/administration/users/' | relative_url }}">
       Users →
    </a>

</nav>
