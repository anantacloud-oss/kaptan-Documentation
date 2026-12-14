---
layout: default
title: Workloads
parent: Resources
nav_order: 2
has_toc: false
permalink: /kaptan/resources/workloads/
---

# Workloads

<div class="history-page">

    <!-- HEADER -->

    <div class="history-header-row">

        <div class="history-title">

            <h2>Kubernetes workloads</h2>

            <p>
                Open <strong>Resources → Workloads</strong> to monitor and manage namespaced compute resources
                across registered clusters — Pods, Deployments, DaemonSets, StatefulSets, Jobs, and CronJobs.
                Use <a href="{{ '/kaptan/resources/cluster/' | relative_url }}">Cluster resources</a> to pick a
                cluster (and namespace), and <a href="{{ '/kaptan/explorer/' | relative_url }}">Resource Explorer</a>
                for kinds not in the sidebar (for example ReplicaSets) or advanced YAML operations.
            </p>

        </div>

        <div class="history-prerequisite">

            <div class="history-prerequisite-icon">
                <img src="{{ '/assets/icons/info.svg' | relative_url }}"
                     alt="Info">
            </div>

            <div>

                <h3>Prerequisites</h3>

                <p>
                    At least one <strong>connected cluster</strong> and, for these kinds, a selected
                    <strong>namespace</strong> in the scope bar (all workload kinds are namespaced).
                    Kubernetes list/get permissions flow through Kaptan RBAC; create and delete require the
                    appropriate deploy permissions for your role.
                </p>

            </div>

        </div>

    </div>

    <div class="important-box" style="margin-bottom: 1.5rem;">
      <div class="important-header">
        <img src="{{ '/assets/icons/triangle-alert.svg' | relative_url }}" alt="Warning">
        <h3>Resources workspaces vs Explorer</h3>
      </div>
      <p>
        <strong>Resources</strong> workspaces provide KPIs, charts, a searchable directory, create-from-template,
        and a resource drawer per kind. <strong>Resource Explorer</strong> (<code>/explorer</code>) covers additional
        API kinds and full edit/apply YAML, scale, rolling restart, related resources, and pod logs. Deployments,
        DaemonSets, and StatefulSets support <strong>rolling restart</strong> from the managed workspace where your
        role allows it. Applies still pass through <strong>policy enforcement</strong> (OPA / Gatekeeper / Kyverno).
      </p>
    </div>


    <!-- MAIN CONTENT -->

    <div class="history-main-grid">


        <!-- LEFT COLUMN -->

        <div class="history-left">


            <!-- WHAT IS WORKLOADS -->

            <div class="history-info-card">

                <div>

                    <h3>What are Workloads in Kaptan?</h3>

                    <p>
                        Workloads are the standard Kubernetes controllers and pods that run application code in a
                        namespace. Each kind has a dedicated route under <code>/resources/{kind}</code>, shares the
                        same dashboard layout (header, scope bar, KPI grid, charts, directory), and loads live
                        inventory from the cluster via Kaptan’s API proxy (or cluster agent for private APIs).
                        With UI v2 enabled, workload pages use the enterprise workload dashboard for the six kinds
                        listed below.
                    </p>

                </div>

            </div>


            <!-- WORKLOAD KINDS TABLE -->

            <div class="history-info-card" style="margin-top: 1rem;">

                <div>
                    <h3>Workload kinds</h3>
                    <ul>
                        <li><strong>Pods</strong> (<code>/resources/pods</code>) — Single-instance containers; useful for debug or ad hoc runs. Default template: <code>pod-debug</code>.</li>
                        <li><strong>Deployments</strong> (<code>/resources/deployments</code>) — Stateless replicated apps with rolling updates. Default template: <code>web-service</code>.</li>
                        <li><strong>DaemonSets</strong> (<code>/resources/daemonsets</code>) — One pod per node (agents, collectors). Default template: <code>daemonset-node-agent</code>. Create may be blocked on clusters that cannot run DaemonSets (for example Fargate-only node pools).</li>
                        <li><strong>StatefulSets</strong> (<code>/resources/statefulsets</code>) — Stable identity and storage for replicated stateful apps. Default template: <code>database-postgres</code>.</li>
                        <li><strong>Jobs</strong> (<code>/resources/jobs</code>) — Run-to-completion batch work. Default template: <code>batch-job</code>.</li>
                        <li><strong>CronJobs</strong> (<code>/resources/cronjobs</code>) — Scheduled Jobs on a cron schedule. Default template: <code>nightly-cron</code>.</li>
                    </ul>
                </div>

            </div>


            <!-- DIRECTORY COLUMNS -->

            <div class="history-info-card" style="margin-top: 1rem;">

                <div>
                    <h3>Directory and drawer</h3>
                    <ul>
                        <li><strong>Scope</strong> — Cluster (required) and namespace (required for workloads); optional fleet-wide listing when scope allows</li>
                        <li><strong>Cluster</strong> — Which registered cluster owns the object</li>
                        <li><strong>Name</strong> — Resource name in the namespace</li>
                        <li><strong>Namespace</strong> — Shown when viewing across namespaces</li>
                        <li><strong>Status / ready</strong> — Derived from live object status (running, pending, failed, and kind-specific ready counts)</li>
                        <li><strong>Labels &amp; age</strong> — Inventory metadata from the Kubernetes list API</li>
                        <li><strong>Inspect</strong> — Opens <strong>Resource drawer</strong> with summary, YAML (secrets redacted where applicable), and links into Explorer for deeper actions</li>
                    </ul>
                </div>

            </div>


            <!-- HOW WORKLOADS HELP -->

            <div class="history-help-card">

                <h3>How Workload workspaces help</h3>


                <div class="history-help-item">

                    <div class="history-help-icon">✓</div>

                    <div>

                        <h4><strong>Fleet visibility</strong></h4>

                        <p>
                            See the same workload kind across clusters with consistent KPIs and charts,
                            without switching kubectl contexts.
                        </p>

                    </div>

                </div>


                <div class="history-help-item">

                    <div class="history-help-icon">⚒</div>

                    <div>

                        <h4><strong>Create from templates</strong></h4>

                        <p>
                            Use <strong>Create</strong> on an empty directory or the header action to deploy
                            curated starter manifests; policy may block non-compliant specs before apply.
                        </p>

                    </div>

                </div>


                <div class="history-help-item">

                    <div class="history-help-icon">⌁</div>

                    <div>

                        <h4><strong>Health at a glance</strong></h4>

                        <p>
                            KPI tiles and donuts summarize ready vs unhealthy counts from current inventory;
                            utilization trends appear when Prometheus-backed metrics are configured for the cluster.
                        </p>

                    </div>

                </div>


                <div class="history-help-item">

                    <div class="history-help-icon">⌑</div>

                    <div>

                        <h4><strong>Day-2 operations</strong></h4>

                        <p>
                            Restart rolling workloads (Deployments, DaemonSets, StatefulSets), scale replicas,
                            view pod logs, and trace owners via Explorer — without leaving Kaptan.
                        </p>

                    </div>

                </div>

            </div>

        </div>


        <!-- RIGHT COLUMN -->

        <div class="history-right">


            <!-- WORKLOAD LIFECYCLE -->

            <div class="history-glance-card">

                <h3>Typical flow</h3>

                <div class="history-glance-flow">


                    <div class="history-glance-item">

                        <div class="history-glance-icon">▷</div>

                        <h4>Scope</h4>

                        <p>
                            Select <strong>cluster</strong> and <strong>namespace</strong> in the scope bar
                            (after clusters are registered).
                        </p>

                    </div>


                    <div class="history-glance-line"></div>


                    <div class="history-glance-item">

                        <div class="history-glance-icon">☷</div>

                        <h4>Discover</h4>

                        <p>
                            Kaptan lists objects from the Kubernetes API; disconnected clusters show an
                            empty not-connected state (no fabricated data).
                        </p>

                    </div>


                    <div class="history-glance-line"></div>


                    <div class="history-glance-item">

                        <div class="history-glance-icon">≡</div>

                        <h4>Create or change</h4>

                        <p>
                            Create from a template in Resources, or apply YAML in Explorer; sensitive
                            policies are evaluated before changes land in the cluster.
                        </p>

                    </div>


                    <div class="history-glance-line"></div>


                    <div class="history-glance-item">

                        <div class="history-glance-icon">✓</div>

                        <h4>Reconcile</h4>

                        <p>
                            Controllers schedule pods; status flows back into the directory on
                            <strong>Refresh</strong> (list cache TTL ~120s unless forced).
                        </p>

                    </div>


                    <div class="history-glance-line"></div>


                    <div class="history-glance-item">

                        <div class="history-glance-icon">▣</div>

                        <h4>Monitor</h4>

                        <p>
                            KPIs and charts update from the latest inventory snapshot; optional
                            time range on workload dashboards when metrics integrations are available.
                        </p>

                    </div>


                    <div class="history-glance-line"></div>


                    <div class="history-glance-item">

                        <div class="history-glance-icon">◔</div>

                        <h4>Drill down</h4>

                        <p>
                            Open a row for details, jump to related pods, or use Explorer for
                            logs, exec, scale, and delete with audit correlation.
                        </p>

                    </div>

                </div>

            </div>


            <!-- EXAMPLE YAML -->

            <div class="history-tip-card">

                <div class="history-tip-header">

                    <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
                         alt="Tip">

                    <h3>Example Deployment</h3>

                </div>

                <p>
                    A minimal Deployment (full specs are easier from <strong>Create</strong> or Explorer):
                </p>

                <pre><code>apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  namespace: team-platform
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: app
          image: ghcr.io/org/app:1.0.0
          ports:
            - containerPort: 8080</code></pre>

                <p>
                    Pair workloads with <strong>Services</strong> and <strong>Ingresses</strong> under
                    Resources → Networking. Use the directory search and managed filters to find failing
                    pods quickly; click <strong>Refresh</strong> after changes outside Kaptan so inventory
                    catches up.
                </p>

            </div>

        </div>

    </div>

</div>


<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/resources/cluster/' | relative_url }}">

← Cluster resources

</a>

<a
class="nav-button next"
href="{{ '/kaptan/resources/networking/' | relative_url }}">

Networking →

</a>

</div>
