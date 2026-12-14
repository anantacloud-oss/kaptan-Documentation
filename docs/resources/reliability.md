---
layout: default
nav_order: 7
parent: Resources
title: Reliability
permalink: /kaptan/resources/reliability/
---

<link rel="stylesheet" href="{{ '/assets/css/drift-detection.css' | relative_url }}">

<div class="drift-detection-page" markdown="1">

# Reliability

Open **Resources → Reliability** to manage **Horizontal Pod Autoscalers (HPAs)** and **Pod Disruption Budgets (PDBs)** in connected clusters. HPAs scale workloads on metrics; PDBs limit voluntary disruptions so maintenance and rollouts do not take too many pods down at once.

You need a **registered cluster**, **namespace** scope for both kinds, and Kaptan permissions that allow listing and deploying these resources. Changes apply through the Kubernetes API proxy (or **cluster agent**) and pass **policy enforcement** before they land in the cluster.

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why Reliability resources?</strong>
    <p>
      Replica counts and rollouts alone do not cover demand spikes or safe node drains. HPAs react to load;
      PDBs gate evictions during cluster upgrades, node cordons, and voluntary disruptions. Kaptan surfaces
      both in dedicated workspaces with KPIs, charts, and directories — live data only, no mock inventory.
    </p>
  </div>
</div>

## Supported kinds

Reliability in the sidebar includes two namespaced Kubernetes kinds:

| Kind | Route | Starter template |
|------|--------|------------------|
| **HorizontalPodAutoscaler (HPA)** | <code>/resources/horizontalpodautoscalers</code> | <code>hpa-web</code> |
| **PodDisruptionBudget (PDB)** | <code>/resources/poddisruptionbudgets</code> | <code>pdb-web</code> |

**Vertical Pod Autoscalers (VPAs)** and other autoscaling CRDs are not in this group — use **Resource Explorer** (<code>/explorer</code>) if installed on the cluster.

**Metrics:** CPU-based HPAs need **metrics-server** (or equivalent metrics API) on the cluster. Custom and external metrics require the corresponding metrics adapters; without them, HPAs may show unable-to-scale conditions in status.

## How it works

Kaptan lists objects from the Kubernetes API and shows status from each object's <code>status</code> field.

<div class="drift-flow">
  <div class="drift-flow-step drift-flow-blue">
    <div class="drift-flow-icon">&lt;/&gt;</div>
    <strong>1. Declare</strong>
    <span>HPA or PDB manifest<br>in namespace</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-flow-step drift-flow-green">
    <div class="drift-flow-icon">☁</div>
    <strong>2. Target workload</strong>
    <span>Deployment, StatefulSet,<br>or ReplicaSet scale ref</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-flow-step drift-flow-purple">
    <div class="drift-flow-icon">⌕</div>
    <strong>3. Controller acts</strong>
    <span>HPA scales replicas;<br>PDB blocks excess evictions</span>
  </div>

  <span class="drift-flow-arrow">→</span>

  <div class="drift-result">
    <div class="drift-result-row drift-result-ok">
      <span class="drift-result-icon">✓</span>
      <span><strong>Healthy</strong><small>Within min/max and budget</small></span>
    </div>
    <div class="drift-result-row drift-result-alert">
      <span class="drift-result-icon">!</span>
      <span><strong>Attention</strong><small>Scaling limited or disruptions blocked</small></span>
    </div>
  </div>
</div>

## Reliability workspaces

Each kind uses the **managed resource** layout shared across Resources:

| Panel | Purpose |
|-------|---------|
| **Header** | Title, description, last updated, **Refresh**, **Create** |
| **Scope bar** | **Cluster** + **namespace** (both kinds are namespaced) |
| **KPI grid** | Kind-specific aggregates from live list rows |
| **Charts** | Footprint and health visuals (inventory-driven) |
| **Directory** | Search, filters, table, pagination |
| **Drawer** | Inspect row: summary and YAML; deeper edits via Explorer |

List cache TTL is about **120 seconds** unless you force refresh. Disconnected clusters show a not-connected empty state.

---

## Horizontal Pod Autoscalers

Open **Autoscalers** at <code>/resources/horizontalpodautoscalers</code>.

| Field / concept | Description |
|-----------------|-------------|
| **Scale target** | Usually a Deployment (via <code>scaleTargetRef</code>) |
| **Min / max replicas** | Bounds the HPA applies |
| **Metrics** | CPU utilization, memory, or custom metrics per <code>spec.metrics</code> |
| **Current / desired** | Shown in status when the metrics pipeline is healthy |
| **Conditions** | e.g. AbleToScale, ScalingActive, ScalingLimited |

Charts include scope and namespace footprint for HPAs where implemented in the workspace.

### Typical HPA statuses (Kubernetes)

| Status / condition | Meaning |
|--------------------|---------|
| **Scaling active** | HPA is evaluating metrics and adjusting replicas |
| **Scaling limited** | At min/max, missing metrics, or conflicting constraints |
| **Unable to scale** | Target missing, wrong API version, or metrics API unavailable |
| **No HPAs** | Empty directory — create from <code>hpa-web</code> or Explorer |

---

## Pod Disruption Budgets

Open **Disruption budgets** at <code>/resources/poddisruptionbudgets</code>.

| Field / concept | Description |
|-----------------|-------------|
| **Selector** | Labels matching pods to protect (often same as Deployment) |
| **minAvailable** or **maxUnavailable** | How many pods must stay up during voluntary disruption |
| **Disruptions allowed** | From <code>status.disruptionsAllowed</code> — zero means drains may stall |
| **Current healthy** | Pods counted toward the budget |

PDBs do **not** stop involuntary failures (node loss, forced deletes); they affect evictions during graceful maintenance and some controller-driven disruptions.

### PDB outcomes during maintenance

| Observation | Meaning |
|-------------|---------|
| **Disruptions allowed &gt; 0** | Safe to proceed with next voluntary eviction (subject to other constraints) |
| **Disruptions allowed = 0** | Budget exhausted; node drain or rollout may wait |
| **No matching pods** | Selector mismatch — budget is ineffective until pods match labels |

---

<div class="drift-two-column">

<div class="drift-section">

<h2>Create an HPA</h2>

<p>Use <strong>Create autoscaler</strong> on <code>/resources/horizontalpodautoscalers</code> (<code>hpa-web</code> template) or apply YAML in Explorer.</p>

<ol>
  <li>Select <strong>cluster</strong> and <strong>namespace</strong> where the Deployment already runs.</li>
  <li>Point <code>scaleTargetRef</code> at the correct Deployment (name and API version <code>apps/v1</code>).</li>
  <li>Set <strong>minReplicas</strong> and <strong>maxReplicas</strong> and at least one metric (often CPU average utilization).</li>
  <li>Ensure the Deployment <code>spec.replicas</code> is defined and metrics-server (or custom metrics) is available.</li>
  <li>Refresh the directory and confirm status conditions move to healthy scaling.</li>
</ol>

<p>HPAs work with **Deployments** and **StatefulSets** (and other scalable targets supported by your cluster version). They do not replace **Cluster Autoscaler** — nodes must exist to schedule new pods.</p>

<div class="drift-info-card">

<strong>Prerequisites</strong>

<p>Target workload exists in the same namespace. Metrics API reachable from the control plane. For custom metrics, install and configure the appropriate adapter.</p>

</div>

</div>

<div class="drift-section">

<h2>Create a PDB</h2>

<p>Use <strong>Create disruption budget</strong> on <code>/resources/poddisruptionbudgets</code> (<code>pdb-web</code> template).</p>

<ol>
  <li>Match <code>spec.selector</code> labels to the pods you need to protect.</li>
  <li>Choose <strong>minAvailable</strong> (absolute or percentage) **or** <strong>maxUnavailable</strong> — not ambiguous combinations.</li>
  <li>For small replica counts, prefer <code>minAvailable: 1</code> or thoughtful <code>maxUnavailable</code> so rollouts can still progress.</li>
  <li>During node drains, watch <code>disruptionsAllowed</code> in the drawer or <code>kubectl describe pdb</code> via Explorer.</li>
</ol>

<div class="drift-status-card drift-success">

<strong>✓ Budget healthy</strong>

<p><code>currentHealthy</code> meets the budget and voluntary disruptions can proceed within limits.</p>

</div>

<div class="drift-status-card drift-failed">

<strong>! Drain blocked</strong>

<p><code>disruptionsAllowed</code> is 0 — check replica count, selector, and overlapping PDBs before forcing eviction.</p>

</div>

</div>

</div>

<div class="drift-note">

<strong>Note:</strong> A Deployment **rolling update** and an HPA both change replica counts — ensure max surge/unavailable on the Deployment remains compatible with your PDB. Test upgrades in non-production namespaces first.

</div>

---

<div class="drift-two-column">

<div class="drift-section">

<h2>HPA and metrics</h2>

<p>Kaptan does not install metrics-server. Typical cluster setup:</p>

<div class="drift-schedule-grid">

<div class="drift-schedule-card">

<strong>CPU / memory</strong>

<span>metrics-server (or built-in metrics on some distributions)</span>

</div>

<div class="drift-schedule-card">

<strong>Custom metrics</strong>

<span>Prometheus adapter or cloud-specific metrics APIs</span>

</div>

<div class="drift-schedule-card">

<strong>External metrics</strong>

<span>Adapter registers external metric names for HPAs</span>

</div>

<div class="drift-schedule-card">

<strong>Refresh</strong>

<span>Use directory Refresh after fixing metrics — status updates from the API</span>

</div>

</div>

<p>When metrics are missing, HPAs may report **ScalingLimited**; the directory still lists the object so you can fix configuration.</p>

</div>

<div class="drift-section">

<h2>Operate from the directory</h2>

<p>From each Reliability workspace you can:</p>

<ul>
  <li><strong>Refresh</strong> — Reload inventory (bypass cache when forced)</li>
  <li><strong>Create</strong> — Deploy from template when RBAC and policy allow</li>
  <li><strong>Inspect</strong> — Open the resource drawer for YAML and status</li>
  <li><strong>Delete</strong> — Where permitted; PDB removal allows unrestricted voluntary disruptions for matching pods</li>
</ul>

<p>Use **Resource Explorer** for related ReplicaSets, events, scale edits on the target Deployment, and pod logs if scaling behavior is unexpected.</p>

<p>Pair with **Workloads → Deployments** for rolling restart and replica edits; HPAs will reconcile desired replicas from metrics within min/max bounds.</p>

</div>

</div>

<h2>Permissions and policy</h2>

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Layer</th>
      <th>Capability</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Kaptan</strong></td>
      <td>Your role must allow kube list/get and deploy operations on HPAs and PDBs for the target cluster.</td>
    </tr>
    <tr>
      <td><strong>Kubernetes RBAC</strong></td>
      <td>The credentials or cluster agent service account must access <code>autoscaling</code> and <code>policy</code> API resources in scope.</td>
    </tr>
    <tr>
      <td><strong>Policy engines</strong></td>
      <td>OPA, Gatekeeper, and Kyverno may deny risky HPAs (extreme max replicas) or weak PDBs; blocked applies surface in deploy results.</td>
    </tr>
  </tbody>
</table>

<h2>Example manifests</h2>

<p>Abbreviated samples — full fields ship with templates <code>hpa-web</code> and <code>pdb-web</code>:</p>

<pre><code>apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: web
  namespace: team-platform
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: web
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: web
  namespace: team-platform
spec:
  minAvailable: 1
  selector:
    matchLabels:
      app: web</code></pre>

<h2>Relationship to other Resources groups</h2>

<ul>
  <li><strong>Workloads</strong> — HPAs scale Deployments/StatefulSets; PDBs protect their pods.</li>
  <li><strong>Governance</strong> — ResourceQuotas and LimitRanges cap namespace consumption; HPAs respect max replicas but not quota unless combined with admission checks.</li>
  <li><strong>Cluster</strong> — Node drains and readiness affect whether scaled pods can schedule.</li>
</ul>

<div class="drift-warning">

<strong>Important</strong>

<p>PDBs with <code>minAvailable: 100%</code> or mismatched selectors can block **all** voluntary evictions and stall node upgrades. HPAs without working metrics appear healthy in the directory but will not scale — always validate metrics and conditions, not only object existence.</p>

</div>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/resources/access/' | relative_url }}">
        ← Access
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/resources/governance/' | relative_url }}">
        Governance →
    </a>

</div>
