---
layout: default
title: Optimize Overview
parent: Optimize
nav_order: 1
permalink: /kaptan/optimize/overview/
---

<link rel="stylesheet" href="{{ '/assets/css/stack-axio.css' | relative_url }}">

# Optimize Overview

Open the **Kubernetes Optimization Center** to see estimated Kubernetes spend, savings opportunities, waste, and remediation—scoped to your organization and optional cluster filter.

<div class="important-box">
  <div class="important-header">
    <img src="{{ '/assets/icons/triangle-alert.svg' | relative_url }}" alt="Warning">
    <h3>Important</h3>
  </div>

  <p>
    <strong>Optimize (FinOps) is not platform billing.</strong> Subscription and Stripe billing live under
    <strong>Administration → Settings → Billing</strong>. Optimize reads workload allocation via
    <strong>OpenCost</strong> (and related FinOps APIs)—it does not invent dollar amounts when data is missing.
  </p>

  <p>
    <strong>Optimize Overview is different from Cost Sources.</strong> Overview is the executive dashboard at
    <code>/optimize</code>. <strong>Cost Sources</strong> (<code>/optimize/cost-intelligence</code>) is where you
    configure cloud billing ingestion, accounts, and data health (Phase 1). Start on Overview for fleet K8s waste;
    use Cost Sources when you need vendor billing pipelines.
  </p>
</div>

<div class="prerequisite-box">

<div class="prerequisite-header">

<img src="{{ '/assets/icons/info.svg' | relative_url }}" alt="Info">

<h3>Prerequisites</h3>

</div>

<ul>
<li>Sign in with your <strong>Organization ID</strong> and a role that can read FinOps data (typically <strong>Member</strong> or higher with cost read permissions).</li>
<li>At least one <strong>connected</strong> cluster in Fleet for workload scans and allocation (cluster agent or live API).</li>
<li>For non-zero cost estimates: install <strong>OpenCost</strong> (with Prometheus) from <strong>Marketplace / Plugins</strong>, or follow the banner links on the overview when allocation is unavailable.</li>
<li>Optional: select a single cluster in the global cluster scope (or Overview filters) to narrow KPIs and charts.</li>
<li>Enterprise operators may also use <code>kaptan optimize</code> CLI commands against the same control-plane APIs.</li>
</ul>

</div>

<div class="axio-page">

  <div class="axio-hero">
    <div>
      <div class="axio-eyebrow">FINOPS / OPTIMIZE</div>
      <h2>Kubernetes <span>Optimization Center</span></h2>
      <p>
        Go to <strong>Optimize → Optimize Overview</strong> (<code>/optimize</code>).
        Set the time window, refresh live FinOps data, then act on recommendations and remediation.
      </p>
    </div>

  </div>

  <div class="axio-info">
    <span class="axio-info-icon">i</span>
    <div>
      <strong>Live data comes from the FinOps dashboard API.</strong>
      <p>
        The UI loads <code>/api/finops/dashboard</code> with your selected window (for example <code>30d</code>).
        KPIs include estimated K8s cost, potential savings, realized savings, resource waste %, and optimization
        opportunity counts—with trends compared to the prior period. Empty or zero states mean connectivity or
        OpenCost is not ready yet, not placeholder production metrics.
      </p>
    </div>
  </div>

  <div class="axio-layout">

    <aside class="axio-steps" aria-label="Optimize overview steps">
      <div class="axio-section-title">Steps</div>

      <button class="axio-step active" data-step="1">
        <span class="axio-step-number">1</span>
        <span>
          <strong>Scope &amp; connect data</strong>
          <small>Choose time window, confirm Fleet connection, install OpenCost if prompted.</small>
        </span>
      </button>

      <button class="axio-step" data-step="2">
        <span class="axio-step-number">2</span>
        <span>
          <strong>Review &amp; act</strong>
          <small>Read KPIs and charts—then open Recommendations, Scheduling, or Remediation.</small>
        </span>
      </button>
    </aside>

    <section class="axio-card" id="stackWizard">

      <div class="axio-card-header">
        <div>
          <div class="axio-card-kicker">Optimize Overview</div>
          <h3>Kubernetes Optimization Center</h3>
        </div>
        <div class="axio-progress"><span id="progressBar"></span></div>
      </div>

      <div class="axio-form-step active" data-panel="1">
        <label>Time window <em>*</em></label>
        <div class="axio-input-with-icon">
          <input type="text" value="Last 30 days (30d)" aria-label="Time window" readonly>
        </div>

        <div class="axio-step-help">
          Use the header control to switch between <strong>7d</strong>, <strong>30d</strong>, and calendar-aligned
          windows. Click <strong>Refresh</strong> to reload FinOps estimate, burn, savings, and recommendations.
          If a warning banner appears, follow <strong>Install OpenCost</strong> or <strong>Fleet connection</strong>.
        </div>

        <motion label="Cluster scope" style="display:block;margin-top:12px;">
        <label>Cluster scope</label>
        <div class="axio-input-with-icon">
          <input type="text" value="All clusters (or select one connected cluster)" aria-label="Cluster scope" readonly>
        </div>

        <div class="axio-found">
          <span>✓</span>
          <div>
            <strong>Scope ready</strong>
            <small>Overview uses tenant-scoped FinOps APIs; cluster filter passes <code>clusterId</code> when set.</small>
          </div>
        </div>

      </div>

      <div class="axio-form-step" data-panel="2">
        <div class="axio-review">
          <div><span>Estimated K8s cost</span><strong>$12,430 / period</strong></div>
          <div><span>Potential savings</span><strong>$1,840 / mo</strong></div>
          <div><span>Realized savings</span><strong>$420 / mo (ledger)</strong></div>
          <div><span>Resource waste</span><strong>18%</strong></div>
          <div><span>Opportunities</span><strong>24 (6 High · 11 Med · 7 Low)</strong></div>
          <div><span>Cost trend</span><strong>Current vs previous period bars</strong></div>
          <div><span>Top panels</span><strong>Namespace donut · Utilization · Savings realization · Workload efficiency</strong></div>
          <div><span>Quick links</span><strong>Recommendations · Smart Scheduling · Autoscaling · Remediation</strong></div>
        </div>

        <div class="axio-auto">
          <span>✓</span>
          <div>
            <strong>Kaptan ties overview to deeper Optimize routes</strong>
            <small>
              Each KPI links to a child page: Cost Explorer, Recommendations, Reports, Resource Atlas, and more under
              the <strong>Optimize</strong> sidebar.
            </small>
          </div>
        </div>

        <div class="axio-step-help">
          Potential savings are <em>projected</em> from open recommendations (deduped per workload)—not realized until
          you apply and verify actions in <strong>Remediation</strong>. Utilization gauges require Prometheus when
          OpenCost/prometheus paths are healthy.
        </div>
      </div>

      <div class="axio-actions">
        <button class="axio-btn secondary" id="prevStep">Back</button>
        <button class="axio-btn primary" id="nextStep">Continue</button>
      </div>

    </section>
  </div>

  <div class="axio-complete" id="completeMessage">
    <span class="axio-check">✓</span>
    <div>
      <strong>You're oriented on Optimize.</strong>
      <span>Drill into Recommendations or Cost Explorer to execute your FinOps workflow.</span>
    </div>
  </div>

  <div class="axio-reference">
    <div class="axio-reference-icon">&lt;/&gt;</div>
    <div>
      <strong>Optimize navigation map</strong>
      <p>
        From the sidebar under <strong>Optimize</strong>: <strong>Resource Atlas</strong> (inventory),
        <strong>Cost Explorer</strong> (allocation and burn),
        <strong>Cost Sources</strong> (billing ingestion),
        <strong>Recommendations</strong> (rightsizing),
        <strong>Smart Scheduling</strong> (off-hours),
        <strong>Autoscaling</strong> (HPA/VPA health),
        <strong>Remediation</strong> (applied actions),
        <strong>Rules &amp; Policies</strong> (FinOps governance),
        and <strong>Reports</strong> (exports). The Operations Hub cost card also links here when FinOps is configured.
      </p>
    </div>
  </div>

  <div class="axio-best-practices">
    <h3>Best Practices</h3>
    <ul>
      <li>Register and connect clusters in <strong>Platform → Fleet</strong> before expecting workload inventory.</li>
      <li>Install OpenCost from Marketplace and confirm Prometheus reachability—overview banners call out gaps explicitly.</li>
      <li>Use <strong>7d</strong> for tactical burn reviews and <strong>30d</strong> for steering-committee views.</li>
      <li>Triage <strong>High</strong> recommendations first; track realized savings in <strong>Reports</strong> after remediation.</li>
      <li>Pair rightsizing with <strong>Smart Scheduling</strong> for non-production environments.</li>
      <li>Keep sensitive production changes behind your normal change-management and policy gates—Optimize proposes; humans (or approved workflows) apply.</li>
    </ul>
  </div>

</div>

<script>
document.addEventListener("DOMContentLoaded", function () {
  const steps = Array.from(document.querySelectorAll(".axio-step"));
  const panels = Array.from(document.querySelectorAll(".axio-form-step"));
  const next = document.getElementById("nextStep");
  const prev = document.getElementById("prevStep");
  const progress = document.getElementById("progressBar");
  const complete = document.getElementById("completeMessage");

  const TOTAL_STEPS = 2;
  let current = 1;

  function render(step) {
    current = step;

    steps.forEach((item) => {
      item.classList.toggle("active", Number(item.dataset.step) === current);
      item.classList.toggle("done", Number(item.dataset.step) < current);
    });

    panels.forEach((panel) => {
      panel.classList.toggle("active", Number(panel.dataset.panel) === current);
    });

    progress.style.width = ((current - 1) / (TOTAL_STEPS - 1)) * 100 + "%";
    prev.style.visibility = current === 1 ? "hidden" : "visible";
    next.textContent = current === TOTAL_STEPS ? "Open recommendations" : "Continue";

    if (current < TOTAL_STEPS) {
      complete.classList.remove("show");
    }
  }

  steps.forEach((step) => {
    step.addEventListener("click", function () {
      render(Number(this.dataset.step));
    });
  });

  next.addEventListener("click", function () {
    if (current < TOTAL_STEPS) {
      render(current + 1);
    } else {
      complete.classList.add("show");
      complete.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  prev.addEventListener("click", function () {
    if (current > 1) render(current - 1);
  });

  render(1);
});
</script>

<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/platform/fleet/' | relative_url }}">

← Fleet from the UI

</a>

<a
class="nav-button next"
href="{{ '/kaptan/optimize/cost-explorer/' | relative_url }}">

Cost Explorer →

</a>

</div>
