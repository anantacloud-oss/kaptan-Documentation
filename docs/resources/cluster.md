---
layout: default
title: Cluster resources
has_toc: false
parent: Resources
nav_order: 1
permalink: /kaptan/resources/cluster/
---

# Cluster resources

Manage **registered clusters** and inspect **namespaces** and **nodes** across your fleet. In Kaptan, open **Resources → Cluster** in the sidebar (or go to **Clusters** for registration and fleet health).

<div class="important-box">
  <div class="important-header">
    <img src="{{ '/assets/icons/triangle-alert.svg' | relative_url }}" alt="Warning">
    <h3>Important</h3>
  </div>

  <p>
    These pages show <strong>live Kubernetes data</strong> from clusters Kaptan is connected to. They are
    operational consoles (list, KPIs, charts, create where supported) — not a read-only schema catalog.
    Changes you make from the UI (for example creating a namespace) are applied through Kaptan’s Kubernetes
  proxy and respect <strong>policy enforcement</strong> and your role.
  </p>

  <p>
    <strong>Nodes</strong> are <strong>view-only</strong> in Resources — nodes are provisioned by your cloud or
    cluster platform; Kaptan does not create nodes from this screen. Register at least one cluster before
    namespaces or nodes can show data; without a connection the UI shows a not-connected empty state (no mock data).
  </p>
</div>

<div class="prerequisite-box">

<div class="prerequisite-header">

<img src="{{ '/assets/icons/info.svg' | relative_url }}" alt="Info">

<h3>Prerequisites</h3>

</div>

<ul>
<li>Permission to view Resources and clusters (<code>kube:read</code> / explorer access, or admin role as configured).</li>
<li>At least one <strong>registered cluster</strong> with a working connection (direct kubeconfig or <strong>cluster agent</strong> for private APIs).</li>
<li>For namespaced actions elsewhere in Resources: select a <strong>cluster</strong> and optionally a <strong>namespace</strong> in the scope bar.</li>
<li>To register clusters: <code>clusters:write</code> (or equivalent admin permission).</li>
</ul>

</div>

<div class="catalog-layout">

    <!-- LEFT -->

    <div class="catalog-workflow">

        <div class="step-item">
            <div class="step-circle-ui">1</div>
            <div class="step-content">
                <h3>Register or select a cluster</h3>
                <p>
                    Open <strong>Clusters</strong> (<code>/clusters</code>) to register EKS, GKE, AKS, OpenShift, kind, or custom
                    endpoints. For private networks use <strong>cluster agent</strong> mode so the agent connects outbound to Kaptan.
                    After registration, pick the cluster in the <strong>scope bar</strong> on Resource pages.
                </p>
            </div>
        </div>

        <div class="step-item">
            <div class="step-circle-ui">2</div>
            <div class="step-content">
                <h3>Open Namespaces or Nodes</h3>
                <p>
                    Under <strong>Resources → Cluster</strong>, open <strong>Namespaces</strong>
                    (<code>/resources/namespaces</code>) or <strong>Nodes</strong> (<code>/resources/nodes</code>).
                    Both support fleet-wide or single-cluster views depending on scope.
                </p>
            </div>
        </div>

        <div class="step-item">
            <div class="step-circle-ui">3</div>
            <div class="step-content">
                <h3>Review KPIs and charts</h3>
                <p>
                    Each workspace includes a KPI strip, trend sections, and charts derived from live list data
                    (and Prometheus-backed utilization where integrated). Use the time range control where available;
                    data freshness is shown on the page.
                </p>
            </div>
        </div>

        <div class="step-item">
            <div class="step-circle-ui">4</div>
            <div class="step-content">
                <h3>Browse the directory</h3>
                <p>
                    Filter and sort the resource table (cluster, name, status, labels). Click a row to open the
                    <strong>resource drawer</strong> for YAML, events, and related objects; deeper edits can continue in
                    <strong>Resource Explorer</strong> (<code>/explorer</code>).
                </p>
            </div>
        </div>

        <div class="step-item">
            <div class="step-circle-ui">5</div>
            <div class="step-content">
                <h3>Create or delete (namespaces only)</h3>
                <p>
                    <strong>Namespaces</strong> support create and delete from the UI (template-based deploy).
                    <strong>Nodes</strong> do not — use your infrastructure or cloud console to add capacity; use Kaptan
                    for cordon/drain and health via explorer or fleet tooling where enabled.
                </p>
            </div>
        </div>

        <div class="step-item">
            <div class="step-circle-ui">6</div>
            <div class="step-content">
                <h3>Drill into workloads</h3>
                <p>
                    After namespaces exist, scope a cluster + namespace and use <strong>Resources → Workloads</strong>
                    (Pods, Deployments, and so on). Namespaces isolate everything namespaced underneath them.
                </p>
            </div>
        </div>

    </div>

    <!-- RIGHT -->

    <div class="catalog-content">

        <div class="catalog-info-card">

            <div class="catalog-info-icon">
                <img src="{{ '/assets/icons/info.svg' | relative_url }}"
                     alt="Resources">
            </div>

            <div>
                <h3>What are cluster resources in Kaptan?</h3>

                <p>
                    The <strong>Cluster</strong> group in Resources covers fleet attachment (<strong>Clusters</strong>)
                    and cluster-scoped Kubernetes objects you operate day to day: <strong>Namespaces</strong> and
                    <strong>Nodes</strong>. Kaptan aggregates lists across registered clusters, applies RBAC per user,
                    and routes API calls through the backend Kubernetes client or cluster agent jobs.
                </p>
            </div>

        </div>

        <div class="catalog-resource-layout">

            <div class="resource-categories">

                <h3>Resource areas</h3>

                <p class="resource-subtitle">
                    Cluster group plus related fleet entry points
                </p>

                <div class="resource-category-item">
                    <span class="resource-category-icon organization">◎</span>
                    <strong>Clusters (Fleet)</strong>
                    <span class="category-arrow">›</span>
                </div>

                <div class="resource-category-item">
                    <span class="resource-category-icon project">▦</span>
                    <strong>Namespaces</strong>
                    <span class="category-arrow">›</span>
                </div>

                <div class="resource-category-item">
                    <span class="resource-category-icon environment">▣</span>
                    <strong>Nodes</strong>
                    <span class="category-arrow">›</span>
                </div>

                <div class="resource-more">… next in sidebar: Workloads, Networking, Configuration, Storage, Access, Reliability, Governance</div>

            </div>

            <div class="catalog-schema-card">

                <h3>Example manifest</h3>

                <p class="resource-kind">
                    Kubernetes kind:
                    <span>Namespace</span>
                </p>

                <div class="schema-tabs">
                    <span class="active">YAML</span>
                    <span>Apply via UI</span>
                    <span>Explorer</span>
                </div>

                <div class="yaml-box">

                    <button class="yaml-copy" type="button">
                        Copy
                    </button>

                    <pre><code>apiVersion: v1
kind: Namespace
metadata:
  name: team-platform
  labels:
    team: platform
    environment: staging</code></pre>

                </div>

            </div>

        </div>

        <div class="schema-fields-card">

            <h3>Where each resource lives in Kaptan</h3>

            <p class="resource-subtitle">
                Routes and capabilities on the managed Resources workspaces
            </p>

            <div class="schema-table-wrapper">

                <table class="schema-table">

                    <thead>
                        <tr>
                            <th>Resource</th>
                            <th>Route</th>
                            <th>Create / delete</th>
                            <th>Description</th>
                        </tr>
                    </thead>

                    <tbody>

                        <tr>
                            <td>Clusters</td>
                            <td><code>/clusters</code>, <code>/clusters/[id]</code></td>
                            <td><span class="required-yes">Register (RBAC)</span></td>
                            <td>Fleet registration, connection status, cluster agent install, and per-cluster detail — not part of <code>/resources/[kind]</code></td>
                        </tr>

                        <tr>
                            <td>Namespaces</td>
                            <td><code>/resources/namespaces</code></td>
                            <td><span class="required-yes">Yes</span></td>
                            <td>Isolate workloads; KPIs, charts, directory; create from template (default <code>app-namespace</code>)</td>
                        </tr>

                        <tr>
                            <td>Nodes</td>
                            <td><code>/resources/nodes</code></td>
                            <td><span class="required-no">View only</span></td>
                            <td>Node pool readiness, zones, capacity signals; utilization charts when metrics are available</td>
                        </tr>

                        <tr>
                            <td>Scope</td>
                            <td>Scope bar on resource pages</td>
                            <td>—</td>
                            <td><strong>Cluster</strong> required; <strong>namespace</strong> filters namespaced kinds (not required on Namespaces/Nodes pages)</td>
                        </tr>

                        <tr>
                            <td>API</td>
                            <td>Via Next.js <code>/api/kube/*</code></td>
                            <td>Policy-gated</td>
                            <td>Lists and mutations proxy to the backend; private clusters use the cluster agent job queue</td>
                        </tr>

                    </tbody>

                </table>

            </div>

            <p class="axio-manual-help" style="margin-top: 1rem;">
                See <a href="{{ '/kaptan/cluster-agent/' | relative_url }}">Cluster agent</a> for private-cluster connectivity.
                For the full managed kind list and dashboard status, see the engineering doc
                <code>docs/resource-inventory-matrix.md</code> in the Kaptan repository.
            </p>

        </div>

    </div>

</div>

<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/resources/' | relative_url }}">

← Resources

</a>

<a
class="nav-button next"
href="{{ '/kaptan/resources/workloads/' | relative_url }}">

Workloads →

</a>

</div>
