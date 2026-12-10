---
layout: default
title: Cost Explorer
parent: Optimize
nav_order: 3
permalink: /kaptan/optimize/cost-explorer/
---


<link rel="stylesheet" href="{{ '/assets/css/stack-manual.css' | relative_url }}">

# Cost Explorer

Monitor Kubernetes **allocation**, **compute-layer segregation**, and **burn trends** for your scoped cluster—then jump to scheduling and recommendations when savings flags appear.

<div class="important-box">
  <div class="important-header">
    <img src="{{ '/assets/icons/triangle-alert.svg' | relative_url }}" alt="Warning">
    <h3>Important</h3>
  </div>

  <p>
    <strong>Cost Explorer is not a cloud CUR or Terraform pricing scanner.</strong>
    It loads FinOps data from connected cluster inventory and, when available,
    <strong>OpenCost</strong> allocation via <code>GET /api/finops/cost-explorer/dashboard</code>.
    Authoritative billing file ingestion and source health live under
    <a href="{{ '/kaptan/optimize/cost-sources/' | relative_url }}">Cost Sources</a>.
  </p>

  <p>
    Pick a <strong>workspace cluster</strong> and <strong>time window</strong> in the UI.
    Use <strong>Refresh</strong> after deploying workloads, installing OpenCost, or changing fleet scope.
  </p>
</div>

<div class="prerequisite-box">

<div class="prerequisite-header">

<img src="{{ '/assets/icons/info.svg' | relative_url }}" alt="Info">

<h3>Prerequisites</h3>

</div>

<ul>
<li>Authenticated tenant user with access to the target cluster scope.</li>
<li>A <strong>fleet cluster</strong> registered under <strong>Platform → Fleet</strong> (agent online for live inventory).</li>
<li>Optional but recommended: <strong>OpenCost</strong> (with Prometheus) installed from <strong>Developer Portal → Plugins → Marketplace</strong> for allocation-backed burn and namespace charts.</li>
<li>For remediation: <code>kube:write</code> or Admin to apply Smart Scheduling profiles and act on Recommendations.</li>
<li>For billing-source administration: Admin role on FinOps <strong>Cost Sources</strong> endpoints.</li>
</ul>

</div>

<div class="axio-manual-page">

  <div class="axio-manual-hero">
    <div>
      <div class="axio-manual-eyebrow">OPTIMIZE / FINOPS</div>
      <h2>Cost Explorer <span>walkthrough</span></h2>
      <p>
        Open <strong>Optimize → Cost Explorer</strong> (<code>/optimize/cost-explorer</code>).
        This guide mirrors the live dashboard: source banner, layer cards, KPIs, charts, insights, and top workloads.
      </p>
    </div>
    <div class="axio-manual-badge">Live dashboard</div>
  </div>

  <div class="axio-manual-info">
    <span class="axio-manual-info-icon">i</span>
    <div>
      <strong>Allocation first, billing connectors second.</strong>
      <p>
        Until OpenCost is reachable, the page shows <strong>inventory-based estimates</strong>
        (cluster requests). Pair with <strong>Resource Atlas</strong> for full workload rows and request flags.
      </p>
    </div>
  </div>

  <div class="axio-manual-layout">

    <aside class="axio-manual-steps" aria-label="Cost Explorer tour steps">
      <div class="axio-manual-section-title">Steps</div>

      <button class="axio-manual-step active" data-step="1">
        <span class="axio-manual-number">1</span>
        <span>
          <strong>Scope &amp; window</strong>
          <small>Cluster filter, time range, and refresh.</small>
        </span>
      </button>

      <button class="axio-manual-step" data-step="2">
        <span class="axio-manual-number">2</span>
        <span>
          <strong>Cost source</strong>
          <small>OpenCost vs inventory estimate; integration link.</small>
        </span>
      </button>

      <button class="axio-manual-step" data-step="3">
        <span class="axio-manual-number">3</span>
        <span>
          <strong>Layer segregation</strong>
          <small>Control plane and worker (on-demand / spot) split.</small>
        </span>
      </button>

      <button class="axio-manual-step" data-step="4">
        <span class="axio-manual-number">4</span>
        <span>
          <strong>KPI strip</strong>
          <small>Monthly estimate, savings, coverage, eligible pods.</small>
        </span>
      </button>

      <button class="axio-manual-step" data-step="5">
        <span class="axio-manual-number">5</span>
        <span>
          <strong>Namespaces &amp; burn</strong>
          <small>Top namespaces and 7-day burn rate chart.</small>
        </span>
      </button>

      <button class="axio-manual-step" data-step="6">
        <span class="axio-manual-number">6</span>
        <span>
          <strong>Segregation &amp; insights</strong>
          <small>Cost layers donut and guidance cards.</small>
        </span>
      </button>

      <button class="axio-manual-step" data-step="7">
        <span class="axio-manual-number">7</span>
        <span>
          <strong>Top workloads</strong>
          <small>High-cost Deployments and StatefulSets.</small>
        </span>
      </button>

      <button class="axio-manual-step" data-step="8">
        <span class="axio-manual-number">8</span>
        <span>
          <strong>Act on savings</strong>
          <small>Schedules, recommendations, and related Optimize views.</small>
        </span>
      </button>
    </aside>

    <section class="axio-manual-card" id="manualWizard">

      <div class="axio-manual-card-header">
        <div>
          <div class="axio-manual-kicker">Optimize</div>
          <h3>Cost Explorer</h3>
        </div>
        <div class="axio-manual-progress">
          <span id="manualProgressBar"></span>
        </div>
      </div>

      <div class="axio-manual-form-step active" data-panel="1">
        <label>Route</label>
        <input type="text" value="/optimize/cost-explorer" readonly aria-label="Route">

        <div class="axio-manual-two" style="margin-top: 1rem;">
          <div>
            <label>Time window</label>
            <select aria-label="Time window">
              <option>Last 24 Hours (24h)</option>
              <option>Last 7 Days (7d)</option>
              <option selected>Last 30 Days (30d)</option>
              <option>Last 90 Days (90d)</option>
            </select>
          </div>
          <div>
            <label>Cluster scope</label>
            <select aria-label="Cluster">
              <option>Workspace cluster (clusterId query param)</option>
              <option>All clusters (subject to RBAC)</option>
            </select>
          </div>
        </div>

        <label class="axio-extra-label">API</label>
        <input type="text" value="/api/finops/cost-explorer/dashboard?window=30d&amp;clusterId=…" readonly aria-label="Dashboard API">

        <div class="axio-manual-help">
          The selected <strong>window</strong> is sent as <code>window</code>.
          The platform cluster picker adds <code>clusterId</code> when a fleet cluster is active.
          Click <strong>Refresh</strong> in the page header to reload after cluster or plugin changes.
        </div>
      </div>

      <div class="axio-manual-form-step" data-panel="2">
        <label>Reported source (<code>source</code>)</label>
        <select aria-label="Allocation source">
          <option>OpenCost allocation (opencost)</option>
          <option>Cluster inventory estimate (cluster_requests)</option>
          <option>Idle / awaiting data (idle)</option>
        </select>

        <label>UI cost source banner</label>
        <input type="text" value="OpenCost allocation · View integration → Marketplace" readonly aria-label="Source banner">

        <div class="axio-manual-help">
          When connected and OpenCost daily series exist, insights confirm
          <strong>burn and namespace charts use OpenCost allocation</strong>.
          Otherwise Kaptan shows <strong>inventory-based estimates until OpenCost allocation is reachable</strong>.
          Install or repair OpenCost from <strong>Developer Portal → Plugins</strong>; the banner links to <code>/marketplace</code>.
        </div>
      </div>

      <div class="axio-manual-form-step" data-panel="3">
        <div class="axio-config-grid">

          <div class="axio-config-box">
            <h4>Compute layers</h4>
            <label>Control plane</label>
            <input type="text" value="$1,240 / mo · 18% of estimate" readonly aria-label="Control plane">

            <label>Worker nodes (on-demand)</label>
            <input type="text" value="$4,880 / mo · 71% of estimate" readonly aria-label="Workers on-demand">

            <label>Worker nodes (spot)</label>
            <input type="text" value="$760 / mo · 11% of estimate" readonly aria-label="Workers spot">
          </div>

          <div class="axio-config-box">
            <h4>Other layers (when present)</h4>
            <label>Fargate / Autopilot</label>
            <input type="text" value="Shown when estimate includes those tiers" readonly aria-label="Other layers">

            <label>Data field</label>
            <input type="text" value="costLayers[] — label + amount" readonly aria-label="API field">

            <label>Empty state</label>
            <input type="text" value="No cost layer segregation yet." readonly aria-label="Empty state">
          </div>

        </div>

        <div class="axio-manual-help">
          Layer cards render above the KPI row when <code>costLayers</code> has amounts.
          Labels map to human-readable names (control plane, worker on-demand, worker spot, Fargate, Autopilot).
        </div>
      </div>

      <div class="axio-manual-form-step" data-panel="4">
        <div class="axio-config-grid">

          <div class="axio-config-box">
            <h4>Primary KPIs</h4>
            <div class="axio-variable-row">
              <input value="Est. monthly" readonly aria-label="KPI name">
              <span>→</span>
              <input value="monthlyTotal" readonly aria-label="KPI field">
            </div>
            <div class="axio-variable-row">
              <input value="Potential save" readonly aria-label="KPI name">
              <span>→</span>
              <input value="potentialSave" readonly aria-label="KPI field">
            </div>
            <div class="axio-variable-row">
              <input value="Projected save" readonly aria-label="KPI name">
              <span>→</span>
              <input value="projectedSave (recommendations)" readonly aria-label="KPI field">
            </motion>
          </div>

          <div class="axio-config-box">
            <h4>Scope KPIs</h4>
            <div class="axio-variable-row">
              <input value="Coverage" readonly aria-label="KPI name">
              <span>→</span>
              <input value="coveragePct %" readonly aria-label="KPI field">
            </div>
            <div class="axio-variable-row">
              <input value="Eligible pods" readonly aria-label="KPI name">
              <span>→</span>
              <input value="eligiblePods" readonly aria-label="KPI field">
            </div>
            <div class="axio-manual-help" style="margin-top: 0.75rem;">
              Each tile includes a trend vs the prior window and a sparkline when bucket data exists.
            </div>
          </div>

        </div>
      </div>

      <div class="axio-manual-form-step" data-panel="5">

        <label>Top namespaces by cost</label>
        <input type="text" value="Bar list — top 6 namespaces by allocation (namespaces[])" readonly aria-label="Namespaces">

        <label>7-day burn rate</label>
        <textarea rows="3" readonly aria-label="Burn chart">Dual-series bar chart: Current (green) vs Previous (gray) from burnBuckets[].
Stats row: 7-day total · Daily avg · 30-day est. (sevenDayTotal, dailyAverage, thirtyDayBurn).</textarea>

        <div class="axio-manual-help">
          If buckets are missing, the chart shows <strong>No burn rate data yet.</strong>
          OpenCost daily allocation improves burn fidelity; inventory-only mode may still populate monthly estimates.
        </div>

      </div>

      <div class="axio-manual-form-step" data-panel="6">

        <div class="axio-config-box axio-policy">
          <h4>Cost segregation</h4>
          <select aria-label="Segregation">
            <option>Donut — layer mix with center total</option>
          </select>
        </div>

        <label>Insights</label>
        <textarea rows="4" readonly aria-label="Insights">• Connect a cluster → link to /clusters
• OpenCost active → link to /marketplace
• Inventory fallback → install OpenCost for allocation-backed charts</textarea>

        <div class="axio-manual-help">
          Insights are server-generated <code>OptimizeInsight</code> rows with tone, title, and optional <code>href</code>.
        </div>

      </div>

      <div class="axio-manual-form-step" data-panel="7">

        <div class="axio-manual-review">
          <div><span>Table</span><strong>Top workloads (paginated, 10 per page)</strong></div>
          <div><span>Columns</span><strong>Namespace · Workload · Kind · Replicas · Est. monthly · Flags</strong></div>
          <div><span>Flags</span><strong>missing-requests · shutdown-eligible</strong></div>
          <div><span>Kinds</span><strong>Deployments and StatefulSets from FinOps inventory</strong></div>
          <div><span>Limit</span><strong>Up to 50 rows from dashboard API</strong></div>
          <div><span>Empty</span><strong>No workload cost rows yet.</strong></div>
        </div>

        <div class="axio-manual-help">
          For the full workload inventory table (search, CPU/memory requests), use
          <a href="{{ '/kaptan/optimize/resource-atlas/' | relative_url }}">Resource Atlas</a>.
        </div>

      </div>

      <div class="axio-manual-form-step" data-panel="8">

        <div class="axio-manual-review">
          <div><span>Header action</span><strong>New schedule → /optimize/smart-scheduling</strong></div>
          <div><span>Rightsizing</span><strong>Optimize → Recommendations</strong></div>
          <div><span>Overview</span><strong>Optimize Overview — fleet savings summary</strong></div>
          <div><span>Billing health</span><strong>Cost Sources — register OpenCost, imports, adapters</strong></div>
          <div><span>Reports</span><strong>Optimize → Reports — exports and chargeback (when configured)</strong></div>
          <div><span>Policies</span><strong>Rules &amp; Policies — FinOps schedules and labels</strong></div>
        </div>

        <div class="axio-manual-help">
          Use Cost Explorer to prioritize namespaces and workloads; apply changes through scheduling,
          recommendations, and cluster operations—not from this page directly.
        </div>

      </div>

      <div class="axio-manual-actions">
        <button class="axio-manual-btn secondary" id="manualPrev">Back</button>
        <button class="axio-manual-btn primary" id="manualNext">Continue</button>
      </div>

    </section>
  </div>

  <div class="axio-manual-complete" id="manualComplete">
    <span class="axio-manual-check">✓</span>
    <div>
      <strong>You're ready to explore spend.</strong>
      <span>Open Cost Explorer with a connected cluster and confirm the cost source banner matches your integration goal.</span>
    </div>
  </div>

  <div class="axio-manual-note">
    <div class="axio-manual-note-icon">!</div>
    <div>
      <strong>Trust the data before executive reviews</strong>
      <p>
        Validate <strong>OpenCost</strong> reachability (Prometheus + in-cluster service) before sharing burn charts externally.
        Cross-check top namespaces against <strong>Resource Atlas</strong> and savings math on <strong>Recommendations</strong>.
        Register external billing in <strong>Cost Sources</strong> when you need invoice reconciliation—not from Cost Explorer alone.
      </p>
    </div>
  </div>

  <div class="axio-manual-best">
    <h3>Best practices</h3>
    <ul>
      <li>Scope one production-like cluster first; expand fleet filter only after baselines match kubectl inventory.</li>
      <li>Install OpenCost early so <code>source=opencost</code> backs namespace and burn panels.</li>
      <li>Watch <strong>Potential save</strong> and <strong>Projected save</strong> together—projected values incorporate recommendation summaries when present.</li>
      <li>Triage <strong>shutdown-eligible</strong> workloads with Smart Scheduling before chasing spot layer mix alone.</li>
      <li>Fix <strong>missing-requests</strong> flags to improve coverage percentage and rightsizing confidence.</li>
      <li>Use <strong>30d</strong> window for monthly reviews; <strong>7d</strong> for burn investigations after deploys or incidents.</li>
    </ul>
  </div>

</div>

<script>
document.addEventListener("DOMContentLoaded", function () {
  const steps = Array.from(document.querySelectorAll(".axio-manual-step"));
  const panels = Array.from(document.querySelectorAll(".axio-manual-form-step"));
  const next = document.getElementById("manualNext");
  const prev = document.getElementById("manualPrev");
  const progress = document.getElementById("manualProgressBar");
  const complete = document.getElementById("manualComplete");

  const TOTAL_STEPS = 8;
  let current = 1;

  function render(step) {
    current = step;

    steps.forEach((item) => {
      const number = Number(item.dataset.step);
      item.classList.toggle("active", number === current);
      item.classList.toggle("done", number < current);
    });

    panels.forEach((panel) => {
      panel.classList.toggle("active", Number(panel.dataset.panel) === current);
    });

    progress.style.width = ((current - 1) / (TOTAL_STEPS - 1)) * 100 + "%";
    prev.style.visibility = current === 1 ? "hidden" : "visible";
    next.textContent = current === TOTAL_STEPS ? "Open Cost Explorer" : "Continue";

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
href="{{ '/kaptan/optimize/resource-atlas/' | relative_url }}">

← Resource Atlas

</a>

<a
class="nav-button next"
href="{{ '/kaptan/optimize/cost-sources/' | relative_url }}">

Cost Sources →

</a>

</div>
