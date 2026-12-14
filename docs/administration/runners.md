---
layout: default
title: Runners
parent: Administration
nav_order: 9
permalink: /kaptan/administration/runners/
---

<link rel="stylesheet" href="{{ '/assets/css/labels.css' | relative_url }}">

<div class="labels-doc">

  <h1>Runners</h1>

  <p class="lead">
    Runners are tenant-registered agents that execute workflow steps on your
    infrastructure. In the console, open <strong>Administration → Runners</strong>
    (<code>/administration/runners</code>). Workflow steps target runners with
    a <code>runsOn</code> list in the step configuration — similar in spirit to
    GitHub Actions <code>runs-on</code>, but matching rules differ (see
    <strong>Matching</strong> below).
  </p>

  <section class="flow-banner">

    <div class="flow-card">
      <div class="flow-icon blue">▤</div>
      <div>
        <h2>Workflow step</h2>
        <pre><code>runsOn:
  - linux
  - env:production</code></pre>
      </div>
    </div>

    <div class="flow-arrow">→</div>

    <div class="scheduler">
      <div class="scheduler-icon">⚙</div>
      <strong>Resolver</strong>
      <span>Walks <code>runsOn</code><br>selectors in order;<br>picks first match</span>
    </div>

    <div class="flow-arrow">→</div>

    <div class="flow-card">
      <div class="flow-icon purple">▤</div>
      <div>
        <h2>Runner</h2>
        <div class="chips">
          <span class="chip blue">platform: linux</span>
          <span class="chip green">env:production</span>
          <span class="chip purple">pool:ci</span>
        </div>
        <div class="eligible"><span></span> Active agent</div>
      </div>
    </div>

  </section>

  <div class="two-column">

    <section class="panel">
      <div class="panel-heading">
        <span class="panel-icon blue">●●</span>
        <h2>Labels (key → value)</h2>
      </div>

      <p>
        Each runner stores optional <strong>labels</strong> as a map of string keys
        to string values. The inventory table shows them as <code>key:value</code> chips.
      </p>

      <div class="examples-box">
        <strong>Examples:</strong>
        <div class="chips">
          <span class="chip blue">env:production</span>
          <span class="chip green">region:eu-west</span>
          <span class="chip purple">pool:terraform</span>
          <span class="chip blue">owner:platform</span>
        </div>
      </div>

      <h3>Rules:</h3>

      <ul>
        <li>Labels are optional; runners without labels can still be targeted by <strong>name</strong> or <strong>platform</strong>.</li>
        <li>Set labels when you <strong>create</strong> a runner or with <strong>PATCH</strong> on <code>/api/v1/runners/{id}</code>. The registration drawer currently collects name and description only; use the API if you need labels at create time.</li>
        <li>Search in the inventory matches name, host, description, and serialized label text.</li>
      </ul>

      <div class="callout info">
        <span class="callout-icon">i</span>
        <p>
          Kaptan does not use a reserved <code>axio-*</code> label prefix. Use clear
          namespacing in your own keys (for example <code>env</code>, <code>pool</code>).
        </p>
      </div>
    </section>

    <section class="panel">
      <div class="panel-heading">
        <span class="panel-icon purple">♛</span>
        <h2>Platforms &amp; categories</h2>
      </div>

      <p>
        Every runner has a <strong>platform</strong>. The hub groups inventory by
        category for registration and fleet stats.
      </p>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Platform</th>
              <th>Typical deployment</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><code>linux</code></td><td>Linux host (agent scripts / packages)</td></tr>
            <tr><td><code>windows</code></td><td>Windows host</td></tr>
            <tr><td><code>docker</code></td><td>Docker host executor</td></tr>
            <tr><td><code>kubernetes</code></td><td>In-cluster executor</td></tr>
          </tbody>
        </table>
      </div>

      <div class="callout warning">
        <span class="callout-icon">!</span>
        <p>
          A <code>runsOn</code> entry that equals a platform name (for example
          <code>linux</code>) matches any runner on that platform — not only a label
          named <code>linux</code>.
        </p>
      </div>
    </section>

  </div>

  <div class="two-column">

    <section class="panel">
      <div class="panel-heading">
        <span class="panel-icon blue">⚙</span>
        <h2>Where runners are configured</h2>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Place</th>
              <th>What you can do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Category hub → Register runner</strong></td>
              <td>Create a runner record, receive a one-time registration token and setup script (token expires in about one hour)</td>
            </tr>
            <tr>
              <td><strong>Row menu → Copy setup commands</strong></td>
              <td>Re-open install instructions for an existing runner</td>
            </tr>
            <tr>
              <td><strong>Row menu → Rotate registration token</strong></td>
              <td>Issue a new token and command without deleting the runner</td>
            </tr>
            <tr>
              <td><strong>Agent <code>POST /api/v1/runners/register</code></strong></td>
              <td>Completes registration with token + hostname; marks runner <strong>active</strong></td>
            </tr>
            <tr>
              <td><strong>Agent heartbeat</strong></td>
              <td><code>POST /api/v1/runners/heartbeat</code> (Bearer token) keeps liveness</td>
            </tr>
            <tr>
              <td><strong>Workflow step config</strong></td>
              <td><code>runsOn</code> — selects a runner at dispatch time; not stored on the runner</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="panel">
      <div class="panel-heading">
        <span class="panel-icon green">☷</span>
        <h2>Matching (<code>runsOn</code>)</h2>
      </div>

      <p>
        When a workflow step defines <code>runsOn</code>, the backend resolves a single
        runner for the tenant. Selectors are processed <strong>in array order</strong>;
        the resolver returns the <strong>first</strong> runner that satisfies a
        selector — it is <strong>not</strong> an “all labels must match” AND across the
        whole list (unlike GitHub Actions multi-label <code>runs-on</code>).
      </p>

      <p>For each selector string, matching is attempted in this order:</p>

      <ol class="numbered-list">
        <li><strong>Runner name</strong> (case-insensitive), preferring <strong>active</strong> status.</li>
        <li><strong>Platform</strong> (<code>linux</code>, <code>windows</code>, …), preferring active.</li>
        <li><strong>Label</strong> — if the selector contains <code>:</code>, exact <code>key:value</code>; otherwise match label key or value (case-insensitive), preferring active.</li>
      </ol>

      <div class="callout info">
        <span class="callout-icon">i</span>
        <p>
          If no selector matches, dispatch fails with a runner resolution error.
          Use explicit runner names or <code>key:value</code> selectors when you need
          predictable placement.
        </p>
      </div>
    </section>

  </div>

  <div class="two-column bottom-row">

    <section class="panel">
      <div class="panel-heading">
        <span class="panel-icon pink">⌕</span>
        <h2>Status &amp; inventory</h2>
      </div>

      <p>
        Fleet cards summarize <strong>registered</strong>, <strong>active</strong>, and
        <strong>offline</strong> runners. Filter by platform tabs; search for
        <code>terraform</code> to find runners whose labels or text mention it.
      </p>

      <div class="table-wrap">
        <table class="inventory-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Platform</th>
              <th>Labels</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>prod-linux-1</td>
              <td>linux</td>
              <td>
                <span class="chip blue">env:production</span>
                <span class="chip green">pool:terraform</span>
              </td>
              <td><span class="online"><span></span> Active</span></td>
            </tr>
            <tr>
              <td>ci-docker-2</td>
              <td>docker</td>
              <td>
                <span class="chip green">pool:terraform</span>
              </td>
              <td><span class="online"><span></span> Active</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Row actions: copy setup, rotate token, send stop, unregister, remove. Use
        <strong>Remove offline runners</strong> to bulk-delete stale records.
      </p>
    </section>

    <section class="panel">
      <div class="panel-heading">
        <span class="panel-icon shield">♜</span>
        <h2>Access &amp; APIs</h2>
      </div>

      <p>
        Viewing the Runners page requires an admin-equivalent role or
        <code>integrations:manage</code>. Creating, updating, or deleting runners
        through the API requires an <strong>admin</strong> (or owner) role.
        Agent register and heartbeat endpoints use the registration token, not session cookies.
      </p>

      <div class="validation-error">
        <span class="error-icon">!</span>
        <div>
          <strong>Common errors</strong>
          <p>
            Expired or invalid registration token; no runner matches
            <code>runsOn</code>; dispatch when the runner resolver is unavailable.
          </p>
        </div>
      </div>
    </section>

  </div>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

  <a class="nav-button previous"
     href="{{ '/kaptan/administration/mfa/' | relative_url }}">
     ← MFA
  </a>

  <a class="nav-button next"
     href="{{ '/kaptan/administration/audit/' | relative_url }}">
     Audit logs →
  </a>

</nav>
