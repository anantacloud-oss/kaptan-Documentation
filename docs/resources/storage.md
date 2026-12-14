---
layout: default
nav_order: 5
parent: Resources
title: Storage
permalink: /kaptan/resources/storage/
---

<link rel="stylesheet" href="{{ '/assets/css/cost-explorer.css' | relative_url }}">

<div class="cost-page">

  <header class="cost-hero">
    <div class="cost-hero-top">
      <div class="cost-hero-icon" aria-hidden="true">▤</div>
      <span class="cost-eyebrow">RESOURCES / STORAGE</span>
    </div>

    <h1>Storage</h1>

    <p class="cost-hero-description">
      Manage persistent data for Kubernetes workloads — volume claims, cluster volumes,
      and storage classes — with live inventory, KPIs, charts, and create-from-template flows
      across registered clusters.
    </p>

    <div class="cost-hero-tags">
      <span>PersistentVolumeClaims</span>
      <span>PersistentVolumes</span>
      <span>StorageClasses</span>
      <span>CSI provisioning</span>
    </div>
  </header>

  <section class="cost-intro-section">
    <div class="cost-section-kicker">GETTING STARTED</div>

    <p class="cost-intro">
      Open <strong>Resources → Storage</strong> for
      <strong>Volume Claims (PVCs)</strong>,
      <strong>Volumes (PVs)</strong>, and
      <strong>Storage Classes</strong>.
      Select a <strong>cluster</strong> (and <strong>namespace</strong> for PVCs), browse
      binding health and capacity signals, and create objects from starter templates.
      Pair PVCs with <a href="{{ '/kaptan/resources/workloads/' | relative_url }}">StatefulSets</a>
      and other workloads that mount volumes.
    </p>

    <div class="cost-access-grid">
      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-blue" aria-hidden="true">◉</div>
        <div>
          <h3>View access</h3>
          <p>Explorer and kube read permissions for your role — list PVCs, PVs, and StorageClasses via the managed workspaces.</p>
        </div>
      </article>

      <article class="cost-access-card">
        <div class="cost-access-icon cost-access-icon-purple" aria-hidden="true">⚙</div>
        <div>
          <h3>Create &amp; delete</h3>
          <p>Deploy permissions allow create/delete from the UI; applies pass through Kaptan policy enforcement before reaching the cluster.</p>
        </div>
      </article>
    </div>

    <div class="cost-info-box">
      <div class="cost-info-icon" aria-hidden="true">ⓘ</div>
      <div>
        <h3>Why a dedicated Storage group?</h3>
        <p>
          Storage objects have different scope rules than workloads: PVCs are namespaced,
          while PVs and StorageClasses are cluster-scoped. Kaptan surfaces binding status,
          storage class usage, reclaim policies, and provisioner metadata so you can debug
          <code>Pending</code> claims and capacity issues without switching kubectl contexts.
        </p>
      </div>
    </div>
  </section>

  <section class="cost-section" id="pvc-analysis">

    <div class="cost-section-heading">
      <span class="cost-section-number">01</span>
      <div>
        <h2>Volume claims (PVCs)</h2>
        <p>Request storage for applications in a namespace.</p>
      </div>
    </div>

    <p>
      Open <strong>Volume Claims</strong> at <code>/resources/persistentvolumeclaims</code>.
      PVCs declare desired size, <strong>access modes</strong> (<code>ReadWriteOnce</code>,
      <code>ReadWriteMany</code>, <code>ReadOnlyMany</code>), and a <strong>storage class</strong>.
      The cluster dynamic provisioner or a pre-created PV satisfies the claim when status is
      <code>Bound</code>.
    </p>

    <div class="cost-action-panel">
      <div class="cost-action-panel-heading">
        <span class="cost-action-icon" aria-hidden="true">↻</span>
        <div>
          <h3>Create a PVC</h3>
          <p>Use the default template <code>pvc-app-data</code> or customize before apply.</p>
        </div>
      </div>

      <p>
        Click <strong>Create PVC</strong> in the header or empty state. Ensure the
        <strong>namespace</strong> in the scope bar matches where your workload runs.
      </p>

      <h3 class="cost-subheading">Typical PVC fields</h3>
      <div class="cost-schedule-grid">
        <div class="cost-schedule-item">
          <strong>storageClassName</strong>
          <span>Which StorageClass provisions the volume (or empty for default class).</span>
        </div>
        <div class="cost-schedule-item">
          <strong>resources.requests.storage</strong>
          <span>Requested capacity (for example <code>10Gi</code>).</span>
        </div>
        <div class="cost-schedule-item">
          <strong>accessModes</strong>
          <span>Must be compatible with the StorageClass and workload (RWO vs RWX).</span>
        </div>
      </div>
    </div>

    <p>
      With <strong>UI v2</strong>, the PVC workspace shows inline KPIs, filters for
      <strong>namespace</strong> and <strong>storage class</strong>, related StorageClasses,
      optional auto-refresh, and a 7-day default range where utilization metrics are available.
    </p>

  </section>

  <section class="cost-section" id="overview-panels">

    <div class="cost-section-heading">
      <span class="cost-section-number">02</span>
      <div>
        <h2>Dashboard panels</h2>
        <p>What each storage workspace shows above the inventory table.</p>
      </div>
    </div>

    <p>
      All three kinds use the managed resource layout: header, scope bar, KPI grid,
      charts, then the directory. Storage kinds share the UI v2 <strong>spec</strong> dashboard
      when enabled.
    </p>

    <div class="cost-overview-grid">

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">◈</span>
        <h3>PVC KPIs</h3>
        <p>Bound vs pending claims, capacity requests, storage class mix, and binding health from live list data.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-orange" aria-hidden="true">⚑</span>
        <h3>PV lifecycle</h3>
        <p>Available, Bound, Released, and Failed phases; reclaim policy and claim references.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-blue" aria-hidden="true">☁</span>
        <h3>StorageClasses</h3>
        <p>Provisioner (CSI driver), volume binding mode, expansion support, and topology hints.</p>
      </article>

      <article class="cost-overview-card">
        <span class="cost-overview-icon cost-overview-green" aria-hidden="true">⇄</span>
        <h3>Related resources</h3>
        <p>PVCs cross-reference StorageClasses; PVs link to claims; use the drawer or Explorer for full relationships.</p>
      </article>

      <article class="cost-overview-card cost-overview-card-wide">
        <span class="cost-overview-icon cost-overview-purple" aria-hidden="true">▤</span>
        <h3>Inventory directory</h3>
        <p>Search, filter, export (where enabled), row actions, and open-in-drawer for YAML and metadata.</p>
      </article>

    </div>

    <div class="cost-note">
      <strong>Utilization and growth</strong>
      <p>
        Some utilization or growth KPIs depend on metrics integrations (for example Prometheus/cAdvisor).
        When telemetry is unavailable, Kaptan shows inventory-based signals and explicit unavailable states —
        not fabricated usage numbers.
      </p>
    </div>

  </section>

  <section class="cost-section" id="storage-workflow">

    <div class="cost-section-heading">
      <span class="cost-section-number">03</span>
      <div>
        <h2>How provisioning works</h2>
        <p>From StorageClass to mounted volume in a pod.</p>
      </div>
    </div>

    <p>
      Most clusters use <strong>dynamic provisioning</strong>: a PVC names a StorageClass,
      the provisioner creates a PV, and the API binds them. Static provisioning binds a
      pre-created PV to a PVC when selectors and capacity match.
    </p>

    <div class="cost-flow">

      <article class="cost-flow-card cost-flow-blue">
        <div class="cost-flow-icon" aria-hidden="true">▱</div>
        <span class="cost-flow-step">STEP 01</span>
        <strong>StorageClass</strong>
        <p>Cluster admin defines provisioner, parameters, and default class.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-green">
        <div class="cost-flow-icon" aria-hidden="true">◉</div>
        <span class="cost-flow-step">STEP 02</span>
        <strong>PVC</strong>
        <p>Application namespace requests size and access mode.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-purple">
        <div class="cost-flow-icon" aria-hidden="true">▥</div>
        <span class="cost-flow-step">STEP 03</span>
        <strong>PV bind</strong>
        <p>Provisioner creates PV (dynamic) or admin binds static PV.</p>
      </article>

      <div class="cost-flow-arrow" aria-hidden="true">→</div>

      <article class="cost-flow-card cost-flow-orange">
        <div class="cost-flow-icon" aria-hidden="true">♧</div>
        <span class="cost-flow-step">STEP 04</span>
        <strong>Mount</strong>
        <p>Pod <code>volumeMounts</code> reference the claim in a Deployment or StatefulSet.</p>
      </article>

    </div>

  </section>

  <section class="cost-section" id="storage-kinds">

    <div class="cost-section-heading">
      <span class="cost-section-number">04</span>
      <div>
        <h2>Storage kinds</h2>
        <p>Routes, scope, and starter templates in Kaptan.</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Kind</th>
            <th>Route</th>
            <th>Scope</th>
            <th>Template</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong class="cost-table-label">Volume Claims (PVCs)</strong></td>
            <td><code>/resources/persistentvolumeclaims</code></td>
            <td>Cluster + <strong>namespace</strong></td>
            <td><code>pvc-app-data</code></td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Volumes (PVs)</strong></td>
            <td><code>/resources/persistentvolumes</code></td>
            <td>Cluster only (cluster-scoped)</td>
            <td><code>pv-hostpath</code> (dev/small clusters; production usually uses dynamic PVs)</td>
          </tr>
          <tr>
            <td><strong class="cost-table-label">Storage Classes</strong></td>
            <td><code>/resources/storageclasses</code></td>
            <td>Cluster only</td>
            <td><code>storageclass-standard</code></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cost-subsection">
      <h3>Common directory columns</h3>
      <p>
        Columns vary by kind; representative fields include status phase, capacity,
        storage class, access modes, reclaim policy (PV), provisioner (StorageClass),
        bound claim reference (PV), and cluster name when listing fleet-wide.
      </p>

      <div class="cost-table-wrapper">
        <table class="cost-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>PVC Pending</strong></td>
              <td>No matching PV yet, provisioner error, or quota/storage class mismatch — inspect events in the drawer or Explorer.</td>
            </tr>
            <tr>
              <td><strong>PVC Bound</strong></td>
              <td>Claim satisfied; safe to mount in pods if access mode matches the workload.</td>
            </tr>
            <tr>
              <td><strong>PV Available</strong></td>
              <td>Static volume ready for a matching PVC.</td>
            </tr>
            <tr>
              <td><strong>PV Released</strong></td>
              <td>Claim deleted; behavior depends on reclaim policy (<code>Retain</code>, <code>Delete</code>, <code>Recycle</code>).</td>
            </tr>
            <tr>
              <td><strong>PVC Lost</strong></td>
              <td>Underlying volume missing — data may be at risk; investigate with your storage provider.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </section>

  <section class="cost-section" id="storage-capabilities">

    <div class="cost-section-heading">
      <span class="cost-section-number">05</span>
      <div>
        <h2>What you can do</h2>
        <p>Operate storage from Kaptan Resources and Explorer.</p>
      </div>
    </div>

    <div class="cost-two-column">

      <div class="cost-capabilities-panel">
        <h3>Capabilities</h3>

        <ul class="cost-check-list">
          <li>List PVCs, PVs, and StorageClasses across registered clusters with search and filters.</li>
          <li>Create and delete all three kinds from templates when RBAC and policy allow.</li>
          <li>View KPIs, charts, and recommendations on UI v2 storage dashboards (live inventory; metrics when integrated).</li>
          <li>Open the resource drawer for YAML and metadata; Secrets in volume references follow redaction rules elsewhere.</li>
          <li>Cross-link related StorageClasses from PVC and PV workspaces.</li>
          <li>Use <strong>Resource Explorer</strong> for advanced edit/apply, related resources, and troubleshooting events.</li>
          <li>Refresh on demand or use auto-refresh on PVC/SC dashboards (7d / 30d ranges per kind).</li>
        </ul>
      </div>

      <aside class="cost-report-box">
        <div class="cost-report-heading">
          <span class="cost-report-icon" aria-hidden="true">▤</span>
          <h3>Example PVC manifest</h3>
        </div>

        <pre><code>apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: app-data
  namespace: team-platform
spec:
  accessModes:
    - ReadWriteOnce
  storageClassName: gp3
  resources:
    requests:
      storage: 20Gi</code></pre>
      </aside>

    </div>

  </section>

  <section class="cost-section" id="storage-scope">

    <div class="cost-section-heading">
      <span class="cost-section-number">06</span>
      <div>
        <h2>Scope and connectivity</h2>
        <p>When lists are empty or incomplete.</p>
      </div>
    </div>

    <div class="cost-table-wrapper">
      <table class="cost-table">
        <thead>
          <tr>
            <th>Condition</th>
            <th>What you see</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>No cluster registered</td>
            <td>Prompt to register a cluster under <strong>Clusters</strong> (<code>/clusters</code>).</td>
          </tr>
          <tr>
            <td>Cluster disconnected</td>
            <td>Not-connected empty state; reconnect kubeconfig or cluster agent.</td>
          </tr>
          <tr>
            <td>PVC without namespace selected</td>
            <td>Select a namespace in the scope bar to scope creates and filtered lists.</td>
          </tr>
          <tr>
            <td>Private cluster</td>
            <td>Operations run via <strong>cluster agent</strong> jobs; list cache TTL ~120s unless forced refresh.</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="cost-section" id="storage-troubleshooting">

    <div class="cost-section-heading">
      <span class="cost-section-number">07</span>
      <div>
        <h2>Troubleshooting</h2>
        <p>Resolve common binding and mount issues.</p>
      </div>
    </div>

    <div class="cost-anomaly-panel">
      <div class="cost-anomaly-icon" aria-hidden="true">⌁</div>
      <div class="cost-anomaly-content">
        <h3>PVC stuck in Pending</h3>
        <p>
          Confirm the StorageClass exists, the provisioner pods are healthy, requested size
          meets class limits, and access mode is valid. Check namespace ResourceQuotas.
          Open events on the PVC in Explorer.
        </p>
        <p>
          For StatefulSets, ensure <code>volumeClaimTemplates</code> use a class available
          on the cluster and that pod scheduling can reach nodes with the right topology.
        </p>
      </div>
    </div>

    <div class="cost-note">
      <div class="cost-note-heading">
        <span aria-hidden="true">✦</span>
        <strong>Recommended order</strong>
      </div>
      <p>
        Define or verify <strong>StorageClasses</strong> → create <strong>PVCs</strong> in the
        application namespace → deploy workloads that mount them → monitor bound status and
        reclaim behavior before deleting PVs or classes in production.
      </p>
    </div>

  </section>

</div>

  <nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/resources/configuration/' | relative_url }}">
       ← Configuration
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/resources/access/' | relative_url }}">
       Access →
    </a>

  </nav>
