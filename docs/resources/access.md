---
layout: default
nav_order: 6
parent: Resources
title: Access
permalink: /kaptan/resources/access/
---

<link rel="stylesheet" href="{{ '/assets/css/approvals.css' | relative_url }}">

# Access

<div class="approval-intro">
  <p>
    Open <strong>Resources → Access</strong> to manage Kubernetes
    <strong>RBAC</strong> and <strong>workload identity</strong> —
    ServiceAccounts, Roles, RoleBindings, ClusterRoles, and ClusterRoleBindings —
    across registered clusters. Each kind has its own managed workspace with KPIs,
    charts, inventory, and create-from-template flows when your role allows.
  </p>
</div>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Why a dedicated Access group?</strong>
    <p>
      RBAC objects control who and what can call the Kubernetes API. Separating them from
      workloads helps you audit permissions, bind least-privilege roles to ServiceAccounts,
      and troubleshoot <code>Forbidden</code> errors without mixing them into pod directories.
    </p>
  </div>
</div>

<section class="approval-section approval-section-request-types" markdown="1">

## RBAC object types

Access resources fall into namespace-scoped and cluster-scoped kinds:

<table class="approval-lifecycle-table">
  <thead>
    <tr>
      <th>Kind</th>
      <th>Scope</th>
      <th>Purpose</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>ServiceAccounts</strong></td>
      <td>Namespace</td>
      <td>Identity for pods; referenced in RoleBindings and ClusterRoleBindings.</td>
    </tr>
    <tr>
      <td><strong>Roles</strong></td>
      <td>Namespace</td>
      <td>Permission rules (<code>rules</code>) for resources inside one namespace.</td>
    </tr>
    <tr>
      <td><strong>RoleBindings</strong></td>
      <td>Namespace</td>
      <td>Bind a Role (or ClusterRole) to users, groups, or ServiceAccounts in a namespace.</td>
    </tr>
    <tr>
      <td><strong>ClusterRoles</strong></td>
      <td>Cluster</td>
      <td>Cluster-wide permission rules; can also be referenced from RoleBindings.</td>
    </tr>
    <tr>
      <td><strong>ClusterRoleBindings</strong></td>
      <td>Cluster</td>
      <td>Bind a ClusterRole to subjects across the entire cluster.</td>
    </tr>
  </tbody>
</table>

</section>

<div class="operations-callout operations-callout-info">
  <div class="operations-callout-icon">ⓘ</div>
  <div>
    <strong>Kaptan vs Kubernetes RBAC</strong>
    <p>
      These pages manage <strong>objects in the cluster</strong>. Whether <em>you</em> can create
      or delete them is controlled by Kaptan’s own authentication and permissions, and by Kubernetes
      RBAC on the target cluster. Applies from the UI pass through
      <strong>policy enforcement</strong> (OPA, Gatekeeper, Kyverno) before reaching the API.
    </p>
  </div>
</div>

<div class="approvals-page">

  <section class="approval-section" id="using-access">

    <div class="approval-section-heading">
      <span class="approval-section-number">01</span>
      <div>
        <h2>Using Access workspaces</h2>
        <p>Navigate, scope, and inspect RBAC inventory.</p>
      </div>
    </div>

    <p>
      Each Access kind lives at <code>/resources/{kind}</code> (for example
      <code>/resources/serviceaccounts</code>). With <strong>UI v2</strong>, ServiceAccounts,
      Roles, RoleBindings, ClusterRoles, and ClusterRoleBindings use the enterprise
      <strong>spec</strong> dashboard (filters, related kinds, export where enabled).
    </p>

    <div class="approval-feature-grid">

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-purple">
          <span aria-hidden="true">▤</span>
        </div>
        <h3>Scope bar</h3>
        <p>
          <strong>Namespace-scoped</strong> kinds (ServiceAccounts, Roles, RoleBindings) require
          <strong>cluster + namespace</strong>. <strong>Cluster-scoped</strong> kinds (ClusterRoles,
          ClusterRoleBindings) use <strong>cluster</strong> only.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-blue">
          <span aria-hidden="true">◷</span>
        </div>
        <h3>Inventory</h3>
        <p>
          Search, filter by namespace, subject, resource, or verb (per kind), and open rows in the
          <strong>resource drawer</strong> for YAML and metadata.
        </p>
      </article>

      <article class="approval-feature-card">
        <div class="approval-feature-icon approval-icon-green">
          <span aria-hidden="true">⌕</span>
        </div>
        <h3>Related resources</h3>
        <p>
          Dashboards cross-link bindings ↔ roles, ServiceAccounts ↔ bindings, and pods for
          workload identity context. Use <strong>Resource Explorer</strong> for deeper graph navigation.
        </p>
      </article>

    </div>

    <h3 class="approval-subheading">Routes and starter templates</h3>

    <motion class="approval-field-grid">
      <div><strong>ServiceAccounts</strong><span><code>/resources/serviceaccounts</code> · <code>serviceaccount-app</code></span></div>
      <div><strong>Roles</strong><span><code>/resources/roles</code> · <code>role-pod-reader</code></span></div>
      <div><strong>RoleBindings</strong><span><code>/resources/rolebindings</code> · <code>rolebinding-pod-reader</code></span></div>
      <div><strong>ClusterRoles</strong><span><code>/resources/clusterroles</code> · <code>clusterrole-view-nodes</code></span></div>
      <div><strong>ClusterRoleBindings</strong><span><code>/resources/clusterrolebindings</code> · <code>clusterrolebinding-view-nodes</code></span></div>
    </motion>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Create and refresh</strong>
        <p>
          Click <strong>Create</strong> on an empty directory or from the header. List data is cached (~120s);
          use <strong>Refresh</strong> after changes outside Kaptan. Namespace kinds support auto-refresh on
          a 7d or 30d range depending on the kind.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="kind-reference">

    <div class="approval-section-heading">
      <span class="approval-section-number">02</span>
      <div>
        <h2>Kind reference</h2>
        <p>When to use each Access resource.</p>
      </div>
    </div>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table">
        <thead>
          <tr>
            <th scope="col">Kind</th>
            <th scope="col">Use when</th>
            <th scope="col">Typical filters (UI v2)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-platform" aria-hidden="true">▤</span>
                ServiceAccount
              </span>
            </td>
            <td>
              A Deployment or StatefulSet needs an identity for in-cluster API access or for
              cloud IAM via workload identity (provider-dependent).
            </td>
            <td>Namespace, workload</td>
          </tr>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-workflow" aria-hidden="true">⚙</span>
                Role
              </span>
            </td>
            <td>
              You need custom permissions <strong>inside one namespace</strong> (read pods, manage configmaps, etc.).
            </td>
            <td>Namespace, resource</td>
          </tr>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-policy" aria-hidden="true">▤</span>
                RoleBinding
              </span>
            </td>
            <td>
              You grant a Role or ClusterRole to a ServiceAccount, user, or group <strong>in a namespace</strong>.
            </td>
            <td>Namespace, subject</td>
          </tr>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-platform" aria-hidden="true">◎</span>
                ClusterRole
              </span>
            </td>
            <td>
              Permissions span the cluster (nodes, cluster-scoped CRDs, read-all-namespaces patterns).
            </td>
            <td>— (cluster inventory search)</td>
          </tr>
          <tr>
            <td>
              <span class="approval-type-label">
                <span class="approval-type-icon approval-type-policy" aria-hidden="true">◈</span>
                ClusterRoleBinding
              </span>
            </td>
            <td>
              You grant a ClusterRole to subjects <strong>cluster-wide</strong> (platform operators, CNI, agents).
            </td>
            <td>— (cluster inventory search)</td>
          </tr>
        </tbody>
      </table>
    </div>

  </section>

  <section class="approval-section" id="rbac-flow">

    <div class="approval-section-heading">
      <span class="approval-section-number">03</span>
      <div>
        <h2>How RBAC fits together</h2>
        <p>From permission rules to a running pod.</p>
      </div>
    </div>

    <div class="approval-flow" aria-label="RBAC binding flow">

      <div class="approval-flow-step">
        <span class="approval-flow-index">01</span>
        <strong>Define rules</strong>
        <span class="approval-flow-caption">Role or ClusterRole</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-yellow">
        <span class="approval-flow-index">02</span>
        <strong>Bind to subject</strong>
        <span class="approval-flow-caption">RoleBinding or ClusterRoleBinding</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-purple">
        <span class="approval-flow-index">03</span>
        <strong>Assign ServiceAccount</strong>
        <span class="approval-flow-caption"><code>serviceAccountName</code> on pod</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-green">
        <span class="approval-flow-index">04</span>
        <strong>API requests</strong>
        <span class="approval-flow-caption">Token projected into pod</span>
      </div>

      <span class="approval-flow-arrow" aria-hidden="true">→</span>

      <div class="approval-flow-step approval-flow-step-blue">
        <span class="approval-flow-index">05</span>
        <strong>Authorize</strong>
        <span class="approval-flow-caption">Kubernetes RBAC engine</span>
      </div>

    </div>

    <div class="approval-outcome-grid">
      <div class="approval-outcome-card approval-outcome-success">
        <strong>✓ Allowed</strong>
        <p>Verb + resource matches a bound role rule.</p>
      </div>
      <div class="approval-outcome-card approval-outcome-danger">
        <strong>✕ Forbidden</strong>
        <p>No matching rule — check bindings, namespace, and role name.</p>
      </div>
    </div>

    <p>
      A <strong>RoleBinding</strong> can reference a <strong>ClusterRole</strong> to reuse cluster-defined
      rules while limiting effective scope to the binding’s namespace. Inspect bindings in Kaptan before
      editing rules in Explorer.
    </p>

    <div class="approval-callout approval-callout-warning">
      <span class="approval-callout-symbol" aria-hidden="true">!</span>
      <div>
        <strong>Cluster-admin bindings</strong>
        <p>
          ClusterRoleBindings to powerful cluster roles (for example <code>cluster-admin</code>) affect
          the entire cluster. Policy may block creates or updates; treat changes as high risk.
        </p>
      </div>
    </div>

    <h3 class="approval-subheading">Built-in ClusterRoles</h3>

    <p>
      Kubernetes ships aggregated and static ClusterRoles (<code>view</code>, <code>edit</code>,
      <code>admin</code>, …). Kaptan lists them like any other ClusterRole; prefer binding
      built-ins over duplicating rules when they meet your need.
    </p>

  </section>

  <section class="approval-section" id="service-accounts">

    <div class="approval-section-heading">
      <span class="approval-section-number">04</span>
      <div>
        <h2>ServiceAccounts and workloads</h2>
        <p>Connect pods to RBAC and platform identity.</p>
      </div>
    </div>

    <div class="approval-pac-panel">
      <div class="approval-pac-panel-header">
        <span class="approval-pac-icon" aria-hidden="true">◎</span>
        <div>
          <h3>Workload identity</h3>
          <span class="approval-mini-label">POD SPEC</span>
        </div>
      </div>

      <p>
        Set <code>spec.serviceAccountName</code> on Deployments and StatefulSets (or the pod template).
        The ServiceAccount workspace shows related RoleBindings, ClusterRoleBindings, and pods when
        inventory is available.
      </p>

      <div class="approval-outcome-grid">
        <div class="approval-outcome-card approval-outcome-success">
          <strong>✓ Bound SA</strong>
          <p>Pod uses projected token; API calls evaluated against bindings.</p>
        </div>
        <div class="approval-outcome-card approval-outcome-danger">
          <strong>✕ Default SA</strong>
          <p>Uses namespace <code>default</code> SA — often too broad or too narrow; set explicitly.</p>
        </div>
      </div>
    </div>

    <p>
      Create ServiceAccounts from <code>/resources/serviceaccounts</code> before RoleBindings that
      reference them. Token secrets are managed by Kubernetes; Kaptan does not display secret values
      in clear text when shown alongside other Secret objects.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Related workloads</strong>
        <p>
          Open <a class="approval-inline-link"
             href="{{ '/kaptan/resources/workloads/' | relative_url }}">
            Workloads →
          </a>
          to verify which deployments mount a given ServiceAccount.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="object-lifecycle">

    <div class="approval-section-heading">
      <span class="approval-section-number">05</span>
      <div>
        <h2>Managing bindings safely</h2>
        <p>Common operations and outcomes.</p>
      </div>
    </div>

    <p>Typical change patterns from the Access workspaces or Explorer:</p>

    <div class="approval-table-wrap">
      <table class="approval-lifecycle-table approval-status-table">
        <thead>
          <tr>
            <th scope="col">Action</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><span class="approval-status approval-status-pending">Create Role</span></td>
            <td>New rule set in namespace; no effect until bound.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-approved">Create RoleBinding</span></td>
            <td>Subjects immediately gain permissions defined by referenced role.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-rejected">Delete RoleBinding</span></td>
            <td>Revokes permissions for those subjects (existing tokens may cache until rotation).</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-auto">Edit Role rules</span></td>
            <td>Changes apply to all bindings referencing that Role.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-emergency">ClusterRoleBinding</span></td>
            <td>Cluster-wide effect; verify subjects and policy before apply.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-expired">Policy blocked</span></td>
            <td>Kaptan policy returns blocked apply; fix manifest or request exception per governance process.</td>
          </tr>
          <tr>
            <td><span class="approval-status approval-status-canceled">Disconnected cluster</span></td>
            <td>Empty or not-connected state; no mock RBAC data.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">↗</span>
      <div>
        <strong>Least privilege</strong>
        <p>
          Prefer narrow Roles in application namespaces over cluster-wide bindings. Use Role + RoleBinding
          for app SAs; reserve ClusterRoles for platform components and operators.
        </p>
      </div>
    </div>

  </section>

  <section class="approval-section" id="permissions">

    <div class="approval-section-heading">
      <span class="approval-section-number">06</span>
      <div>
        <h2>Connectivity and permissions</h2>
        <p>What you need before Access pages show data or accept creates.</p>
      </div>
    </div>

    <h3 class="approval-subheading">In Kaptan</h3>

    <div class="approval-permission-grid">

      <article class="approval-permission-card">
        <code>Connected cluster</code>
        <p>
          Register under <strong>Clusters</strong> (<code>/clusters</code>); private clusters use the
          <strong>cluster agent</strong> for list and apply operations.
        </p>
      </article>

      <article class="approval-permission-card">
        <code>Deploy / kube access</code>
        <p>
          Your Kaptan role must allow listing and mutating RBAC kinds on the target cluster;
          unauthorized actions fail with clear API errors.
        </p>
      </article>

    </div>

    <p>
      Kaptan administrators configure organization and cluster access outside these workspaces.
      The Access UI reflects effective Kubernetes permissions of the credentials or agent used for
      each cluster — not every user sees the same rows.
    </p>

    <div class="approval-permission-section">
      <h3>Namespace-scoped kinds</h3>
      <p>For ServiceAccounts, Roles, and RoleBindings:</p>
      <ul class="approval-detail-list">
        <li>Select <strong>cluster</strong> and <strong>namespace</strong> in the scope bar.</li>
        <li>Creates apply only in the scoped namespace unless you change scope first.</li>
        <li>Fleet-wide listings aggregate across namespaces when scope allows.</li>
      </ul>
    </div>

    <div class="approval-permission-section">
      <h3>Cluster-scoped kinds</h3>
      <p>For ClusterRoles and ClusterRoleBindings:</p>
      <ul class="approval-detail-list">
        <li>Scope is <strong>cluster only</strong> — no namespace filter on the resource itself.</li>
        <li>UI v2 uses selectable inventory rows and cluster-level search (name, subject, role).</li>
        <li>Changes can impact every namespace; use policy and change control accordingly.</li>
      </ul>
    </div>

    <div class="approval-permission-section">
      <h3>Governance integration</h3>
      <p>
        Deploy and apply paths evaluate the in-process policy library. Blocked RBAC changes appear
        in deploy results; fix the manifest or adjust policy definitions under governance features
        documented in the Kaptan repository.
      </p>
    </div>

    <aside class="approval-tip-card">
      <div class="approval-tip-heading">
        <div>
          <span class="approval-tip-eyebrow">RECOMMENDED PATTERN</span>
          <h3>App namespace RBAC</h3>
        </div>
      </div>

      <p>
        Per application namespace: create a dedicated <strong>ServiceAccount</strong>,
        a <strong>Role</strong> with only required API verbs, and a <strong>RoleBinding</strong>
        linking them. Reference the SA in your Deployment manifest.
      </p>

      <p>
        Avoid sharing one RoleBinding across unrelated teams. Use Explorer to verify no
        leftover bindings before deleting a Role.
      </p>

      <p>
        Example RoleBinding (abbreviated) — full samples ship with templates
        <code>rolebinding-pod-reader</code> and <code>role-pod-reader</code>:
      </p>

      <pre><code>apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: app-reader
  namespace: team-platform
subjects:
  - kind: ServiceAccount
    name: app
    namespace: team-platform
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: Role
  name: pod-reader</code></pre>
    </aside>

  </section>

  <section class="approval-section approval-section-last"
           id="access-troubleshooting">

    <div class="approval-section-heading">
      <span class="approval-section-number">07</span>
      <div>
        <h2>Troubleshooting and Explorer</h2>
        <p>When lists are empty or API calls fail inside the cluster.</p>
      </div>
    </div>

    <p>
      Use <strong>Resource Explorer</strong> (<code>/explorer</code>) for YAML edit, delete,
      related resources, and subject inspection when the managed drawer is not enough.
    </p>

    <div class="approval-notification-grid">
      <div class="approval-notification-item">
        <span class="approval-notification-icon">◉</span>
        <div>
          <strong>Forbidden in pod</strong>
          <p>Confirm RoleBinding subject, namespace, roleRef name/kind, and rule verbs.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">✉</span>
        <div>
          <strong>Empty directory</strong>
          <p>Wrong namespace scope, RBAC denied list, or cluster disconnected.</p>
        </div>
      </div>
      <div class="approval-notification-item">
        <span class="approval-notification-icon">↗</span>
        <div>
          <strong>Policy blocked</strong>
          <p>Review enforcement message; adjust manifest or policy definition.</p>
        </div>
      </div>
    </div>

    <p>
      Cluster agent clusters enqueue operations asynchronously; refresh the directory after jobs
      complete if changes do not appear immediately.
    </p>

    <div class="approval-callout approval-callout-info">
      <span class="approval-callout-symbol" aria-hidden="true">i</span>
      <div>
        <strong>Next in Resources</strong>
        <p>
          Continue to <strong>Reliability</strong> (HPA, PDB) and <strong>Governance</strong>
          (ResourceQuotas, LimitRanges) in the sidebar for capacity and availability controls.
        </p>
      </div>
    </div>

  </section>

  <footer class="approval-page-footer">
    <span class="approval-footer-mark" aria-hidden="true">✓</span>
    <div>
      <strong>Least privilege by design</strong>
      <p>
        Define narrow roles, bind them explicitly to ServiceAccounts, and verify bindings in Kaptan
        before relying on new permissions in production namespaces.
      </p>
    </div>
  </footer>

</div>

<div class="page-navigation">

    <a class="nav-button previous"
        href="{{ '/kaptan/resources/storage/' | relative_url }}">
        ← Storage
    </a>

    <a class="nav-button next"
        href="{{ '/kaptan/resources/reliability/' | relative_url }}">
        Reliability →
    </a>

</div>
