---
layout: default
title: MFA
parent: Administration
nav_order: 12
permalink: /kaptan/administration/mfa/
---

<link rel="stylesheet" href="{{ '/assets/css/mfa.css' | relative_url }}">

<div class="admin-mfa-page">

  <div class="mfa-hero">
    <div>
      <h1>Administration — MFA</h1>
      <p class="mfa-lead">Tenant-wide multi-factor authentication — require TOTP authenticator apps, control which apps members may use, and monitor enrollment across your organization.</p>

      <div class="mfa-info-banner">
        <span class="mfa-info-icon">i</span>
        <span>Open <strong>Administration → MFA</strong> in the sidebar (<code>/administration/mfa</code>)</span>
        <span class="mfa-dot">•</span>
        <span>Personal enrollment: <strong>My profile</strong> (<code>/profile</code> → Security)</span>
        <span class="mfa-dot">•</span>
        <span>Per-user reset: <strong>MFA → Users</strong> tab on this page</span>
      </div>
    </div>
  </div>

  <section>
    <h2>What it does</h2>
    <p>Administrators with <code>users:manage</code> configure and monitor:</p>
    <ul>
      <li>Whether MFA is <strong>required for all organization users</strong> (tenant login settings)</li>
      <li>Which <strong>TOTP authenticator apps</strong> are enabled: Google Authenticator and Microsoft Authenticator</li>
      <li>Enrollment KPIs, trends, and per-user status for <strong>all tenant users</strong></li>
      <li><strong>Reset MFA</strong> for enrolled users who lost a device</li>
      <li>Operational alerts when policy or enrollment needs attention</li>
    </ul>
    <p class="note">This console is org policy and admin operations — users enroll and manage their own authenticator on <strong>My profile</strong>, not here.</p>
  </section>

  <section>
    <h2>Permissions</h2>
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
            <td>Open MFA page (sidebar)</td>
            <td>Platform role <code>admin</code> or <code>owner</code></td>
          </tr>
          <tr>
            <td>Dashboard, policy, apps, reset user MFA (API)</td>
            <td><code>users:manage</code></td>
          </tr>
          <tr>
            <td>Personal MFA setup / enable / disable</td>
            <td>Signed-in user — <code>POST /api/auth/mfa/setup</code>, <code>enable</code>, <code>disable</code></td>
          </tr>
          <tr>
            <td>SSO-only sign-in</td>
            <td>MFA policy applies to native password login; prefer MFA at your IdP when using SSO (<strong>Integration Hub → Auth providers</strong>)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="mfa-summary-grid">

    <section class="mfa-summary-card">
      <div class="summary-icon purple">♢</div>
      <div>
        <h2>MFA console (UI V2)</h2>
        <p>Backed by <code>GET /api/auth/mfa/admin/dashboard?window=</code> (default <strong>30 days</strong>). Tabs: <code>?view=overview|users|apps|policy|activity|settings</code>.</p>
        <ul>
          <li>KPIs: total users, enrolled, not enrolled, policy required, apps enabled</li>
          <li>Charts: enrollment status, trend, enrollment by platform role</li>
          <li><strong>Refresh</strong> and time-window selector in the toolbar</li>
          <li>Overview embeds policy summary, app toggles, alerts, user table, and recent activity</li>
        </ul>
      </div>
    </section>

    <section class="mfa-summary-card adoption-card">
      <div class="summary-icon green">♙</div>
      <div class="adoption-copy">
        <h2>MFA adoption</h2>
        <p>Metrics are computed from all users in the tenant MFA directory, not a separate “internal only” subset.</p>
        <p><strong>Enrollment required</strong> appears when policy is enforced and the user has not completed MFA.</p>
        <p><strong>Coverage</strong> on the policy panel = enrolled ÷ total users (percentage).</p>
      </div>
    </section>

  </section>

  <section>
    <h2>Require MFA for all members</h2>

    <div class="mfa-toggle-row">
      <p>Toggle: <strong>Require MFA</strong> on the <strong>Policy</strong> tab (and overview policy card). Persists immediately via <code>PATCH /api/auth/mfa/admin/policy</code> with <code>{ "enforced": true|false }</code>.</p>
    </div>

    <ul>
      <li>When <strong>enabled</strong>, users without MFA see <em>Enrollment required</em> and must enroll before using the platform (per login/MFA gate).</li>
      <li>When <strong>disabled</strong>, MFA is optional at the organization level; existing enrollments remain until users or admins change them.</li>
      <li>Default tenant login settings treat MFA as <strong>enforced</strong> unless your organization has changed policy.</li>
    </ul>

    <p class="mfa-help">
      The policy panel also shows <strong>Grace period</strong> and <strong>Recovery options</strong> as read-only status (grace is reported from settings; recovery contact comes from tenant recovery email when configured).
    </p>
  </section>

  <section class="mfa-methods">
    <h2>Authenticator apps</h2>
    <p class="section-subtitle">Two supported TOTP apps. Each can be enabled or disabled independently; <strong>at least one</strong> must stay enabled (<code>mfa_app_last_enabled</code> if you disable the last one).</p>

    <div class="mfa-method-grid">

      <article class="mfa-method-card">
        <div class="method-icon google">✣</div>
        <div class="method-content">
          <h3>Google Authenticator</h3>
          <span class="recommended">TOTP</span>
          <p>ID <code>google-authenticator</code>. Users scan the enrollment QR code from My profile.</p>
          <div class="method-status">
            <strong>Toggle</strong> on <strong>Authentication Apps</strong> — <code>PATCH /api/auth/mfa/admin/apps</code>
          </div>
        </div>
      </article>

      <article class="mfa-method-card">
        <div class="method-icon microsoft">●</div>
        <div class="method-content">
          <h3>Microsoft Authenticator</h3>
          <span class="recommended">TOTP</span>
          <p>ID <code>microsoft-authenticator</code>. Uses the same TOTP QR flow as Google Authenticator.</p>
          <div class="method-status">
            <strong>Toggle</strong> saves immediately when changed (no separate Save button).
          </div>
        </div>
      </article>

    </div>

    <div class="callout callout-info">
      <p>
        Only <strong>TOTP authenticator apps</strong> are supported for org policy and enrollment.
        SMS and email OTP are not configured on this MFA administration page.
      </p>
    </div>
  </section>

  <section>
    <h2>Users tab — reset MFA</h2>
    <p>
      The <strong>Users</strong> tab lists every user with MFA status (<em>Enrolled</em>, <em>Enrollment required</em>, <em>Not enrolled</em>).
      For enrolled users, <strong>Reset MFA</strong> calls <code>POST /api/auth/mfa/admin/users/{id}/reset</code> after confirmation.
      They must enroll again with an enabled authenticator app.
    </p>
    <p class="note">Users cannot self-disable MFA when organization policy requires it without satisfying server-side checks; disabling an enrolled user’s MFA from My profile requires a valid TOTP code.</p>
  </section>

  <section>
    <h2>Operational alerts</h2>
    <p>The overview <strong>Alerts</strong> card may show:</p>
    <ul>
      <li><strong>Warning:</strong> Users not enrolled while MFA is required</li>
      <li><strong>Info:</strong> Users not enrolled while MFA is optional</li>
      <li><strong>Danger:</strong> No authenticator apps enabled — enrollment impossible</li>
      <li><strong>OK:</strong> Healthy enrollment posture when no issues are detected</li>
    </ul>
  </section>

  <section>
    <h2>Activity tab</h2>
    <p>Recent MFA-related events (enrollments, policy posture, and synthetic policy markers) for the selected window.</p>
  </section>

  <div class="mfa-links-grid">

    <section class="mfa-link-card blue-card">
      <div class="link-icon">i</div>
      <div>
        <h2>Prefer directory / SSO MFA?</h2>
        <p>
          Enforce MFA at your identity provider and configure sign-in under
          <strong>Administration → Integration Hub → Auth providers</strong>.
          Kaptan org MFA applies to native login and the My profile enrollment flow.
        </p>
      </div>
    </section>

    <section class="mfa-link-card purple-card">
      <div class="link-icon">♙</div>
      <div>
        <h2>Personal enrollment</h2>
        <p>
          Each user chooses an enabled app on
          <strong>My profile</strong>,
          runs setup (<code>mfa/setup</code>), confirms a code (<code>mfa/enable</code>), and scans the QR code in their authenticator.
        </p>
      </div>
    </section>

  </div>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/administration/groups/' | relative_url }}">
       ← Groups
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/administration/runners/' | relative_url }}">
       Runners →
    </a>

</nav>
