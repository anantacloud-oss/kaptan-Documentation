---
layout: default
nav_order: 9
parent: Optimize
title: Rules & Policies
permalink: /kaptan/optimize/rules-policies/
---

<link rel="stylesheet" href="{{ '/assets/css/drift-detection.css' | relative_url }}">

<div class="drift-detection-page" markdown="1">

# Rules & Policies

Open **Optimize → Rules & Policies** for a single FinOps governance view: **workload label conventions**, **Smart Scheduling** linkage, **approval gates** for remediation, and **policy-as-code** signals from the Governance Policy Center. The page combines a structural optimize rule catalog with **honest live data** from FinOps schedules and Governance dashboards — label coverage and trend charts stay empty until workloads are actually labeled in cluster inventory.

Viewing the dashboard requires a **signed-in tenant user**. Configuring schedules and applying remediations require **admin** FinOps permissions. Defining and enforcing OPA, Gatekeeper, or Kyverno policies is done in **Governance** (Policy Center).

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why rules &amp; policies?</strong>
    <p>
      Kubernetes optimization only scales safely when workloads declare intent
      (labels), off-hours automation is governed (schedules), mutations are
      auditable (remediation), and cluster policy blocks reckless changes
      (Governance). This page orients teams on those pillars without
      fabricating coverage metrics.
    </p>
  </div>
</div>

## Data sources

The UI loads:

| Source | Endpoint | What it contributes |
|--------|----------|---------------------|
| **Governance** | <code>GET /api/policies/dashboard?window=</code> | Enabled engines, open violations, compliance score, library policy counts |
| **FinOps schedules** | <code>GET /api/finops/schedules</code> | Count of linked Smart Scheduling profiles (when a cluster is selected) |
| **Rule catalog** | In-app structural catalog | Six active optimize rules (labels, schedules, approvals, policy-as-code) |

Optional URL parameters: <code>?window=7d</code> (<code>24h</code>, <code>7d</code>, <code>30d</code> default, <code>90d</code>) and <code>?view=labels</code> (<code>overview</code>, <code>labels</code>, <code>schedules</code>, <code>governance</code>, <code>settings</code>).

## How it fits together

Rules & Policies connects **declarative workload metadata** to **automation** and **enforcement**.

<div class="drift-flow">
  <div class="drift-flow-step drift-flow-blue">
    <div class="drift-flow-icon">&lt;/&gt;</div>
    <strong>1. Label workloads</strong>
    <span><code>finops.kaptan.dev/*</code><br>on Deployments</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-flow-step drift-flow-green">
    <div class="drift-flow-icon">☁</div>
    <strong>2. Schedule savings</strong>
    <span>Smart Scheduling<br>profiles &amp; worker</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-flow-step drift-flow-purple">
    <div class="drift-flow-icon">⌕</div>
    <strong>3. Gate mutations</strong>
    <span>Admin remediation<br>+ Governance PAC</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-result">
    <div class="drift-result-row drift-result-ok">
      <span class="drift-result-icon">✓</span>
      <span><strong>Optimized &amp; governed</strong><small>Labels, schedules, and policies aligned</small></span>
    </div>
    <div class="drift-result-row drift-result-alert">
      <span class="drift-result-icon">!</span>
      <span><strong>Gaps to close</strong><small>Missing labels, violations, or no schedules</small></span>
    </div>
  </div>
</div>

## Rules & Policies dashboard

The page has **five** tabs:

| Tab | Purpose |
|-----|---------|
| **Overview** | KPIs, label coverage trend, policy posture donut, optimize rules, categories, quick links, engines, activity |
| **Workload Labels** | Workload label rules from the optimize catalog |
| **Schedules** | Entry point to **Smart Scheduling** configuration |
| **Governance** | Policy engines from Governance dashboard + link to Policy Center |
| **Settings** | Pointers to Governance and AIOps autonomy for tenant policy packs |

Header actions: **time window**, **Refresh**, **Smart Scheduling**, and **Open Governance**.

---

## Overview

**Overview** shows six KPI tiles (each with trend vs. the prior window and a sparkline where data exists):

| KPI | Meaning |
|-----|---------|
| **Active Rules** | Count from the structural optimize catalog (six rules in live mode) |
| **Label Coverage** | Percent of labeled vs. unlabeled workloads — **0% until inventory labeling is wired** |
| **Schedules Linked** | Number of FinOps schedule profiles for the selected cluster |
| **Governance Gates** | Enabled policy engines (or library policies when engines are off) |
| **Open Violations** | Open Governance violations from the policies dashboard |
| **Compliance** | Compliance score % from Governance |

Charts on Overview:

- **Label coverage** — Labeled vs. unlabeled trend (unavailable when buckets are empty in live mode).
- **Policy posture** — Enforce / Warn / Advisory donut (live mode defaults to advisory-only catalog posture until enforcement data exists).
- **Insights** — Contextual links (labels, schedules, Governance violations or enabled engines).
- **Optimize rules** — Rule cards with status, category, and **Open** links.
- **By category** — Workload labels, Smart schedules, Approvals, Policy-as-code counts.
- **Quick links** — Workload labels, Smart Scheduling, Governance, Remediation.
- **Governance engines** — OPA, Gatekeeper, Kyverno cards with enabled state and policy counts.
- **Recent activity** — Policy-related activity when Governance feeds events (empty in default live compose).

---

## Optimize rule catalog

These **six** rules are always shown as **active** structural guidance (coverage percentages are **0** in live compose unless preview fixtures):

| Rule | Category | Purpose |
|------|----------|---------|
| **Shutdown-eligible label** | Workload labels | <code>finops.kaptan.dev/shutdown-eligible</code> on Deployments eligible for off-hours scale-to-zero |
| **Environment label** | Workload labels | <code>finops.kaptan.dev/environment</code> (<code>prod</code> / <code>staging</code> / <code>nonprod</code>) |
| **Compute-type label** | Workload labels | <code>finops.kaptan.dev/compute-type</code> (<code>on-demand</code> / <code>spot</code> / <code>fargate</code> / <code>autopilot</code>) |
| **Off-hours schedules** | Smart schedules | Smart Scheduling profiles executed by the FinOps worker |
| **Scale approval gate** | Approvals | Admin permissions for remediation scale/apply; pair with Governance |
| **Requests &amp; limits policy** | Policy-as-code | Enforce requests/limits via OPA, Gatekeeper, or Kyverno in Governance |

Scheduling and FinOps inventory also honor shorthand keys <code>shutdown-eligible</code>, <code>environment</code>, and <code>compute-type</code> where documented in the scheduler.

---

<div class="drift-two-column">

<div class="drift-section">

<h2>Workload labels</h2>

<p>Use the <strong>Workload Labels</strong> tab (or <strong>Quick links → Workload labels</strong>) to review label rules.</p>

<ol>
  <li>Apply <code>finops.kaptan.dev/shutdown-eligible: "true"</code> on Deployments that may scale to zero off-hours.</li>
  <li>Set <code>finops.kaptan.dev/environment</code> so production workloads are distinguishable for scheduling and cost attribution.</li>
  <li>Set <code>finops.kaptan.dev/compute-type</code> so recommendations respect spot, Fargate, Autopilot, or on-demand economics.</li>
  <li>Open <strong>Smart Scheduling</strong> to see which namespaces and workloads discovery marks as shutdown-eligible.</li>
</ol>

<div class="drift-info-card">

<strong>Honest metrics</strong>

<p>Live label coverage KPIs and trend charts remain at zero until cluster inventory reporting includes labeled vs. unlabeled counts. The UI does not invent coverage percentages.</p>

</div>

</div>

<div class="drift-section">

<h2>Schedules &amp; remediation</h2>

<p><strong>Schedules</strong> tab and header button route to <strong>Optimize → Smart Scheduling</strong>, where off-hours policies run via the FinOps worker.</p>

<div class="drift-status-card drift-success">

<strong>✓ Schedules linked</strong>

<p>When <code>GET /finops/schedules</code> returns profiles, KPI <strong>Schedules Linked</strong> and insights reflect the count.</p>

</div>

<div class="drift-status-card drift-failed">

<strong>! Approval-gated changes</strong>

<p>Scale and apply paths require <strong>admin</strong> role. Review outcomes on <strong>Optimize → Remediation</strong>.</p>

</div>

</div>

</div>

---

<div class="drift-two-column">

<div class="drift-section">

<h2>Governance tab</h2>

<p>Lists **policy engines** reported by the Governance dashboard:</p>

<ul>
  <li><strong>OPA</strong>, <strong>Gatekeeper</strong>, <strong>Kyverno</strong> — enabled state, scope, and library policy count</li>
  <li><strong>Open Governance</strong> — full Policy Center for definitions, violations, and imports</li>
</ul>

<p>Example enforceable pattern: **Requests &amp; limits policy** — require CPU and memory requests on workloads via policy-as-code engines.</p>

<p>When no engines are reported, the UI prompts you to enable OPA, Gatekeeper, or Kyverno under <strong>Governance</strong>.</p>

</div>

<div class="drift-section">

<h2>Settings tab</h2>

<p>Settings does not duplicate tenant configuration inline. It links to:</p>

<ul>
  <li><strong>Governance</strong> — policy packs, engines, and violation workflow</li>
  <li><strong>AIOps autonomy</strong> (referenced in copy) — remediation autonomy alongside Governance</li>
</ul>

<p>Use **Overview → Insights** for actionable links when open violations or enabled engines are detected.</p>

</div>

</div>

<div class="drift-note">

<strong>Note:</strong> Rules & Policies is an **Optimize** orientation layer. Creating schedules, applying recommendations, and importing Rego or Kyverno YAML still happen on **Smart Scheduling**, **Remediation**, and **Governance** respectively.

</div>

---

<h2>Permissions</h2>

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Access</th>
      <th>Capability</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Tenant user</code></td>
      <td>View Rules &amp; Policies, read Governance dashboard API, and list FinOps schedules when a cluster is in scope</td>
    </tr>
    <tr>
      <td><code>Admin</code></td>
      <td>Create/update/run FinOps schedules, apply scale remediation, and other FinOps mutations recorded in the remediation ledger</td>
    </tr>
    <tr>
      <td><code>Governance admins</code></td>
      <td>Manage OPA / Gatekeeper / Kyverno policies, imports, and violation lifecycle in the Policy Center (separate from this overview page)</td>
    </tr>
  </tbody>
</table>

---

<h2>Related Optimize pages</h2>

<ul>
  <li><strong>Smart Scheduling</strong> — off-hours profiles and namespace discovery driven by FinOps labels</li>
  <li><strong>Remediation</strong> — ledger of applied scales, schedules, and dry-runs</li>
  <li><strong>Recommendations</strong> — savings opportunities that feed remediation when approved</li>
  <li><strong>Reports</strong> — chargeback and savings exports using the same allocation model</li>
</ul>

<div class="drift-warning">

<strong>Important</strong>

<p>Low label coverage or zero trend data means inventory is not yet labeled — not that the product is misconfigured. Configure labels and schedules, enable Governance engines, then revisit KPIs and insights for real signals.</p>

</div>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/optimize/remediation/' | relative_url }}">
        ← Remediation
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/optimize/reports/' | relative_url }}">
        Reports →
    </a>

</div>
