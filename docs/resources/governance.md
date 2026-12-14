---
layout: default
nav_order: 8
parent: Resources
title: Governance
permalink: /kaptan/resources/governance/
---

<link rel="stylesheet" href="{{ '/assets/css/approvals.css' | relative_url }}">

# Governance

<div class="approval-intro">
  <p>
    Open <strong>Resources → Governance</strong> to manage namespace-level
    <strong>ResourceQuotas</strong> and <strong>LimitRanges</strong> in connected clusters.
    Quotas cap total consumption in a namespace; limit ranges apply default and maximum
    CPU, memory, and storage per Pod or container. Together they enforce fair sharing and
    prevent runaway workloads.
  </p>
</div>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why governance resources?</strong>
    <p>
      Multi-tenant clusters need guardrails before individual Deployments scale. Kubernetes
      admission evaluates Quotas and LimitRanges at create time. Kaptan lists live objects,
      shows KPIs and charts, and supports create-from-template when your role and policy allow —
      separate from Kaptan’s OPA/Gatekeeper/Kyverno policy engines, which gate applies from the UI.
    </p>
  </div>
</div>

<section class="approval-section approval-section-request-types" markdown="1">

## Governance object types

The sidebar **Governance** group includes two namespaced kinds:

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Type</th>
      <th>When to use</th>
      <th>Scope</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>ResourceQuota</strong></td>
      <td>
        Cap aggregate namespace usage — total CPU, memory, object counts, persistent volume
        claims, services, and other quota-supported resources.
      </td>
      <td>One namespace (multiple quotas allowed with different scopes)</td>
    </tr>
    <tr>
      <td><strong>LimitRange</strong></td>
      <td>
        Set default requests/limits for containers, maximum per-container resources, or
        minimums so the scheduler can place pods.
      </td>
      <td>One namespace (typically one LimitRange per namespace for defaults)</td>
    </tr>
  </tbody>
</table>

</section>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Quotas vs LimitRanges</strong>
    <p>
      <strong>LimitRanges</strong> shape individual pods (defaults and ceilings).
      <strong>ResourceQuotas</strong> sum usage across all pods and objects in the namespace.
      A pod can satisfy LimitRange yet still be rejected if the namespace quota is exhausted.
      HPAs and new replicas count toward quota when admitted.
    </p>
  </div>
</div>

<div class="approvals-page">

  <section class="approval-section" id="using-governance">

    <div class="approval-section-heading">
      <span class="approval-section-number">01</span>
      <div>
        <h2>Using Governance workspaces</h2>
        <p>Navigate, scope, and inspect quota inventory.</p>
      </div>
    </div>

    <p>
      Each kind has a dedicated route under <code>/resources/{kind}</code> with the standard
      managed layout: header, <strong>scope bar</strong> (cluster + namespace), KPI grid,
      charts, directory, and resource drawer.
    </p>

    <div class="approval-feature-grid">

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-purple">
          <span aria-hidden="true">▤</span>
        </div>
        <h3>Resource Quotas</h3>
        <p>
          <code>/resources/resourcequotas</code> — template <code>resourcequota-team</code>.
          Review hard and used values from list status when the API exposes them.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-blue">
          <span aria-hidden="true">◷</span>
        </div>
        <h3>Limit Ranges</h3>
        <p>
          <code>/resources/limitranges</code> — template <code>limitrange-defaults</code>.
          Inspect limits per type (Container, Pod, PersistentVolumeClaim).
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-green">
          <span aria-hidden="true">⌕</span>
        </div>
        <h3>Charts</h3>
        <p>
          Quota-style charts summarize footprint for quotas and limit ranges from inventory rows
          (shared chart panel with other governance kinds).
        </p>
      </article>

    </div>

    <h3 class="approval-subheading">Directory fields</h3>

    <div class="approval-field-grid">
      <div><strong>Name</strong><span>Object name in the namespace.</span></div>
      <div><strong>Cluster</strong><span>Registered cluster when listing fleet-wide.</span></div>
      <div><strong>Namespace</strong><span>Where the quota or limit range applies.</span></div>
      <div><strong>Status / usage</strong><span>Quota hard vs used; limit types defined in spec.</span></div>
      <div><strong>Refresh</strong><span>List cache ~120s; force refresh after cluster changes.</span></div>
      <div><strong>Explorer</strong><span>Full YAML edit, events, and delete with audit correlation.</span></div>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Live data only</strong>
        <p>
          Disconnected clusters show empty or not-connected states. Kaptan does not simulate
          quota usage.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="kind-reference">

    <div class="approval-section-heading">
      <span class="approval-section-number">02</span>
      <div>
        <h2>Kind reference</h2>
        <p>Routes, templates, and typical use cases.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table">
        <thead>
          <tr>
            <th scope="col">Kind</th>
            <th scope="col">Route</th>
            <th scope="col">Template</th>
            <th scope="col">Typical use</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-platform" aria-hidden="true">▤</span>
                ResourceQuota
              </span>
            </td>
            <td><code>/resources/resourcequotas</code></td>
            <td><code>resourcequota-team</code></td>
            <td>Team or env namespace budget: CPU, memory, max pods, max PVCs.</td>
          </tr>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-workflow" aria-hidden="true">⚙</span>
                LimitRange
              </span>
            </td>
            <td><code>/resources/limitranges</code></td>
            <td><code>limitrange-defaults</code></td>
            <td>Default <code>requests</code>/<code>limits</code> so developers omit them in every manifest.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="approval-section" id="governance-flow">

    <div class="approval-section-heading">
      <span class="approval-section-number">03</span>
      <div>
        <h2>How admission uses governance</h2>
        <p>What happens when workloads are created or scaled.</p>
      </div>
    </div>

    <div class="approval-flow" aria-label="Governance admission flow">

      <div class="approval-flow-step">
        <span class="approval-flow-index">01</span>
        <strong>Define guardrails</strong>
        <span class="approval-flow-caption">Quota and/or LimitRange in namespace</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-yellow">
        <span class="approval-flow-index">02</span>
        <strong>User applies workload</strong>
        <span class="approval-flow-caption">Create pod, Deployment, PVC, …</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-purple">
        <span class="approval-flow-index">03</span>
        <strong>LimitRange mutates/validates</strong>
        <span class="approval-flow-caption">Defaults injected; max/min checked</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-green">
        <span class="approval-flow-index">04</span>
        <strong>ResourceQuota validates</strong>
        <span class="approval-flow-caption">Namespace totals within hard limits</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-blue">
        <span class="approval-flow-index">05</span>
        <strong>Admitted or denied</strong>
        <span class="approval-flow-caption">API returns success or forbidden</span>
      </div>

    </div>

    <div class="approval-outcome-grid">
      <div class="approval-outcome-card approval-outcome-success">
        <strong>✓ Admitted</strong>
        <p>Object created; quota <code>used</code> increments.</p>
      </div>
      <div class="approval-outcome-card approval-outcome-danger">
        <strong>✕ Denied</strong>
        <p>Exceeded quota or violates limit range — fix spec or raise caps.</p>
      </div>
    </div>

    <div class="approval-callout approval-callout-warning">
      <span class="approval-callout-symbol" aria-hidden="true">!</span>
      <div>
        <strong>Existing workloads</strong>
        <p>
          Lowering quotas does not evict running pods; new creates may fail until usage drops.
          Plan quota tightening with rollouts or pod churn.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="resource-quotas">

    <div class="approval-section-heading">
      <span class="approval-section-number">04</span>
      <div>
        <h2>Resource Quotas</h2>
        <p>Cap namespace-wide consumption.</p>
      </div>
    </div>

    <div class="approval-pac-panel">
      <div class="approval-pac-panel-header">
        <span class="approval-pac-icon" aria-hidden="true">◎</span>
        <div>
          <h3>Quota keys</h3>
          <span class="approval-mini-label">SPEC.HARD</span>
        </div>
      </div>

      <p>
        Common <code>spec.hard</code> keys include <code>requests.cpu</code>,
        <code>requests.memory</code>, <code>limits.cpu</code>, <code>limits.memory</code>,
        <code>pods</code>, <code>persistentvolumeclaims</code>, <code>services</code>, and
        <code>count/&lt;resource&gt;.&lt;group&gt;</code> for object counts. Use
        <code>scopeSelector</code> when you need quotas that apply only to pods matching labels.
      </p>

      <div class="approval-outcome-grid">
        <div class="approval-outcome-card approval-outcome-success">
          <strong>✓ Headroom</strong>
          <p><code>used</code> well below <code>hard</code> — new workloads can schedule.</p>
        </div>
        <div class="approval-outcome-card approval-outcome-danger">
          <strong>✕ Exhausted</strong>
          <p>Creates fail with quota exceeded — inspect used breakdown in drawer or Explorer.</p>
        </div>
      </div>
    </div>

    <p>
      Create from <strong>Resources → Governance → Resource Quotas</strong> or pair with
      <a href="{{ '/kaptan/resources/cluster/' | relative_url }}">Namespaces</a> when onboarding
      a new team namespace.
    </p>

    <motion class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <motion>
        <strong>Reliability interaction</strong>
        <p>
          HPAs that increase replicas consume additional quota. See
          <a class="approval-inline-link" href="{{ '/kaptan/resources/reliability/' | relative_url }}">
            Reliability →
          </a>
          when scaling appears blocked despite healthy metrics.
        </p>
      </motion>
    </motion>

  </section>

  <section class="approval-section" id="limit-ranges">

    <div class="approval-section-heading">
      <span class="approval-section-number">05</span>
      <div>
        <h2>Limit Ranges</h2>
        <p>Defaults and per-object ceilings in a namespace.</p>
      </div>
    </div>

    <p>
      A LimitRange <code>spec.limits</code> entry has a <code>type</code> — commonly
      <strong>Container</strong>, <strong>Pod</strong>, or <strong>PersistentVolumeClaim</strong>.
      For containers, set <code>default</code>, <code>defaultRequest</code>, <code>max</code>,
      and <code>min</code> for CPU and memory so unspecified pod specs still run safely.
    </p>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table approval-status-table">
        <thead>
          <tr>
            <th scope="col">Limit type</th>
            <th scope="col">Effect</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="approval-status approval-status-pending">Container</span></td>
            <td>Default and max CPU/memory on each container in a pod.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-approved">Pod</span></td>
            <td>Min/max totals across all containers in a pod.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-rejected">PersistentVolumeClaim</span></td>
            <td>Min/max storage on PVC requests in the namespace.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      Template <code>limitrange-defaults</code> is a starting point — tune defaults to match your
      node sizes and cost policies.
    </p>

  </section>

  <section class="approval-section" id="lifecycle">

    <div class="approval-section-heading">
      <span class="approval-section-number">06</span>
      <div>
        <h2>Operations from Kaptan</h2>
        <p>Create, inspect, and troubleshoot.</p>
      </div>
    </div>

    <div class="approval-permission-section">
      <h3>Create and delete</h3>
      <ul class="approval-detail-list">
        <li>Use <strong>Create</strong> on empty directories or header actions when deploy RBAC allows.</li>
        <li>Applies go through Kaptan <strong>policy enforcement</strong>; blocked manifests show in deploy results.</li>
        <li>Delete quotas or limit ranges only when you understand impact on in-flight admissions.</li>
      </ul>
    </div>

    <div class="approval-permission-section">
      <h3>Troubleshooting denied pods</h3>
      <ul class="approval-detail-list">
        <li>Check namespace <strong>Events</strong> in Explorer for <code>Forbidden: exceeded quota</code> or limit range messages.</li>
        <li>Compare pod <code>resources</code> requests/limits against LimitRange max and Quota used.</li>
        <li>Verify scope: both kinds require the correct <strong>namespace</strong> in the scope bar.</li>
      </ul>
    </div>

    <aside class="approval-tip-card">
      <div class="approval-tip-heading">
        <div>
          <span class="approval-tip-eyebrow">EXAMPLE MANIFESTS</span>
          <h3>Quota + LimitRange</h3>
        </div>
      </div>

      <pre><code>apiVersion: v1
kind: ResourceQuota
metadata:
  name: team-platform
  namespace: team-platform
spec:
  hard:
    requests.cpu: "20"
    requests.memory: 40Gi
    limits.cpu: "40"
    limits.memory: 80Gi
    pods: "50"
---
apiVersion: v1
kind: LimitRange
metadata:
  name: defaults
  namespace: team-platform
spec:
  limits:
    - type: Container
      default:
        cpu: 500m
        memory: 512Mi
      defaultRequest:
        cpu: 100m
        memory: 128Mi
      max:
        cpu: "4"
        memory: 8Gi</code></pre>

      <p>
        Combine with <strong>Access</strong> RBAC so only platform teams can edit governance
        objects in shared clusters.
      </p>
    </aside>

  </section>

  <section class="approval-section approval-section-last"
           id="permissions-policy">

    <div class="approval-section-heading">
      <span class="approval-section-number">07</span>
      <div>
        <h2>Permissions and policy layers</h2>
        <p>Kubernetes governance vs Kaptan governance.</p>
      </div>
    </div>

    <div class="approval-permission-grid">

      <article class="approval-permission-card">
        <code>Connected cluster</code>
        <p>
          Register under <strong>Clusters</strong>; private clusters use the cluster agent for
          list and apply.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>Kube / deploy RBAC</code>
        <p>
          Your Kaptan role must allow mutating <code>ResourceQuota</code> and <code>LimitRange</code>
          in the target namespace.
        </p>
      </article>

    </div>

    <p>
      <strong>Kaptan policy engines</strong> (OPA, Gatekeeper, Kyverno) may additionally deny
      workloads or governance objects that violate organization rules — for example requiring
      labels, forbidding privileged pods, or mandating resource requests. Those checks are
      separate from Kubernetes quota admission but appear in the same deploy path from Resources
      and Explorer.
    </p>

    <div class="approval-notification-grid">
      <div class="approval-notification-item">
        <span class="approval-notification-icon">◉</span>
        <motion>
          <strong>Kubernetes quotas</strong>
          <p>Enforced by kube-apiserver admission; configured in these workspaces.</p>
        </motion>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">✉</span>
        <div>
          <strong>Policy as Code</strong>
          <p>Defined under Kaptan governance; blocks non-compliant applies.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">↗</span>
        <motion>
          <strong>Resource Explorer</strong>
          <p>Broader kinds and YAML workflows at <code>/explorer</code>.</p>
        </motion>
      </div>
    </motion>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>End of Resources sidebar groups</strong>
        <p>
          After Governance, explore other console areas (Applications, Workflows, Monitoring)
          documented in the Kaptan repository. All managed resource kinds are listed in
          <code>docs/resource-inventory-matrix.md</code>.
        </p>
      </div>
    </div>

  </section>

  <footer class="approval-page-footer">
    <span class="approval-footer-mark" aria-hidden="true">✓</span>
    <div>
      <strong>Namespace guardrails first</strong>
      <p>
        Set LimitRanges for sane defaults, ResourceQuotas for capacity budgets, then onboard
        workloads under Resources → Workloads.
      </p>
    </motion>
  </footer>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/resources/reliability/' | relative_url }}">
        ← Reliability
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/explorer/' | relative_url }}">
        Resource Explorer →
    </a>

</div>
