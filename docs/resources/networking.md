---
layout: default
title: Networking
parent: Resources
nav_order: 3
has_toc: false
permalink: /kaptan/resources/networking/
---

# Networking

<div class="resources-page">

    <!-- HEADER -->

    <div class="resources-header-row">

        <div class="resources-title">

            <div class="resources-breadcrumb-spacer"></div>

            <h2>Networking resources</h2>

            <p>
                Open <strong>Resources → Networking</strong> to manage namespaced connectivity objects in connected
                Kubernetes clusters — <strong>Services</strong>, <strong>Ingresses</strong>, and
                <strong>NetworkPolicies</strong>. Each kind uses the same managed workspace pattern (scope bar, KPIs,
                charts, directory, create, inspect). Pair Services and Ingresses with
                <a href="{{ '/kaptan/resources/workloads/' | relative_url }}">Workloads</a>; use
                <a href="{{ '/kaptan/explorer/' | relative_url }}">Resource Explorer</a> for Gateway API, Endpoints,
                or other kinds not listed in the sidebar.
            </p>

        </div>

        <div class="resources-prerequisite">

            <div class="resources-prerequisite-icon">
                <img src="{{ '/assets/icons/info.svg' | relative_url }}"
                     alt="Info">
            </div>

            <div>

                <h3>Prerequisites</h3>

                <p>
                    A <strong>registered, connected cluster</strong> and a selected <strong>namespace</strong> in the
                    scope bar (all three kinds are namespaced). For Ingress to receive external traffic, your cluster
                    needs a working <strong>ingress controller</strong> (installed separately). For NetworkPolicies to
                    enforce rules, the cluster CNI must support network policy. Kaptan lists and applies objects through
                    RBAC and policy gates — it does not install controllers for you.
                </p>

            </div>

        </div>

    </div>

    <div class="important-box" style="margin-bottom: 1.5rem;">
      <div class="important-header">
        <img src="{{ '/assets/icons/triangle-alert.svg' | relative_url }}" alt="Warning">
        <h3>Important</h3>
      </div>
      <p>
        These pages show <strong>live cluster state</strong>, not a Git inventory. You can <strong>create</strong>,
        <strong>delete</strong>, and inspect resources from Kaptan (starter templates per kind); mutations go through
        the Kubernetes API proxy and <strong>policy enforcement</strong>. With <strong>UI v2</strong> enabled, Services,
        Ingresses, and Network Policies render the enterprise networking dashboard; disconnected clusters show empty
        states without fabricated data.
      </p>
    </div>


    <!-- MAIN CONTENT -->

    <div class="resources-main-grid">


        <!-- LEFT WORKFLOW -->

        <div class="resources-workflow-card">

            <div class="resources-step-item">

                <div class="resources-step-circle">1</div>

                <div class="resources-step-content">

                    <h3>Set cluster and namespace</h3>

                    <p>
                        Use the <strong>scope bar</strong> to choose cluster and namespace. Networking objects only
                        exist inside a namespace (except cluster-scoped types, which are not on this page).
                    </p>

                </div>

            </div>


            <div class="resources-step-item">

                <div class="resources-step-circle">2</div>

                <div class="resources-step-content">

                    <h3>Pick a networking kind</h3>

                    <p>
                        Open <strong>Services</strong> (<code>/resources/services</code>),
                        <strong>Ingresses</strong> (<code>/resources/ingresses</code>), or
                        <strong>Network Policies</strong> (<code>/resources/networkpolicies</code>) from the sidebar
                        under Resources → Networking.
                    </p>

                </div>

            </div>


            <div class="resources-step-item">

                <div class="resources-step-circle">3</div>

                <div class="resources-step-content">

                    <h3>Review KPIs and charts</h3>

                    <p>
                        KPI tiles and charts summarize the current inventory (types, exposure, policy coverage, and
                        related signals from list data). Click <strong>Refresh</strong> to bypass the list cache or
                        wait for automatic refresh on the directory.
                    </p>

                </div>

            </div>


            <div class="resources-step-item">

                <div class="resources-step-circle">4</div>

                <div class="resources-step-content">

                    <h3>Browse the directory</h3>

                    <p>
                        Search and filter the table; columns include cluster, name, namespace (when scoped broadly),
                        type or class fields where relevant, and status. Select a row to open the
                        <strong>resource drawer</strong> (summary and YAML).
                    </p>

                </div>

            </div>


            <div class="resources-step-item">

                <div class="resources-step-circle">5</div>

                <div class="resources-step-content">

                    <h3>Create from a template</h3>

                    <p>
                        Use <strong>Create</strong> with the default template for each kind:
                        <code>clusterip-service</code> (Service),
                        <code>http-ingress</code> (Ingress),
                        <code>networkpolicy-deny-ingress</code> (NetworkPolicy). Adjust selectors and backends to match
                        your Deployments before apply.
                    </p>

                </div>

            </div>

            <div class="resources-step-item">

                <div class="resources-step-circle">6</div>

                <div class="resources-step-content">

                    <h3>Validate end-to-end traffic</h3>

                    <p>
                        Confirm workload pods match Service selectors, Ingress rules point at the correct Service ports,
                        and NetworkPolicies allow required flows (DNS, ingress controller, east-west). Use Explorer for
                        related Endpoints and troubleshooting if routes do not come up.
                    </p>

                </div>

            </div>

        </div>


        <!-- RIGHT CONTENT -->

        <div class="resources-content">


            <!-- WHAT IS NETWORKING -->

            <div class="resources-info-card">

                <div class="resources-info-icon">

                    <img src="{{ '/assets/icons/info.svg' | relative_url }}"
                         alt="Networking">

                </div>

                <div>

                    <h3>What is Networking in Kaptan?</h3>

                    <p>
                        The <strong>Networking</strong> group covers how workloads are reached and how traffic is
                        restricted. <strong>Services</strong> provide stable cluster IPs or load balancer endpoints to
                        pods. <strong>Ingresses</strong> map HTTP host/path rules to Services. <strong>NetworkPolicies</strong>
                        define allowed ingress and egress between pods. All three are first-class managed resources with
                        dedicated routes, deploy integration, and optional UI v2 dashboards.
                    </p>

                </div>

            </div>


            <!-- KIND REFERENCE -->

            <div class="resources-info-card" style="margin-top: 1rem;">

                <div class="resources-info-icon">
                    <img src="{{ '/assets/icons/clipboard-list.svg' | relative_url }}" alt="Kinds">
                </div>

                <div>
                    <h3>Networking kinds</h3>
                    <ul>
                        <li><strong>Services</strong> — Expose pods on a stable cluster IP or external endpoint. Types include ClusterIP, NodePort, LoadBalancer, and ExternalName depending on your manifest and cloud.</li>
                        <li><strong>Ingresses</strong> — Route HTTP/HTTPS traffic to backend Services using hosts, paths, and TLS secrets (requires an ingress controller in the cluster).</li>
                        <li><strong>Network Policies</strong> — Select pods with labels and allow or deny ingress/egress; default deny templates are common starting points.</li>
                    </ul>
                </div>

            </div>


            <!-- DIRECTORY + TIP -->

            <div class="resources-bottom-grid">


                <div class="resources-tip-card">

                    <div class="resources-tip-header">

                        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
                             alt="Tip">

                        <h3>Tip</h3>

                    </div>

                    <p>
                        Typical bootstrap order: deploy a <strong>Deployment</strong> → create a <strong>Service</strong>
                        targeting its labels → add an <strong>Ingress</strong> if you need browser-facing URLs → tighten
                        with <strong>NetworkPolicies</strong> once baseline connectivity works.
                    </p>

                    <hr>

                    <h4>Routes and templates:</h4>

                    <ul>

                        <li>
                            <strong>Services</strong>
                            – <code>/resources/services</code>, template <code>clusterip-service</code>
                        </li>

                        <li>
                            <strong>Ingresses</strong>
                            – <code>/resources/ingresses</code>, template <code>http-ingress</code>
                        </li>

                        <li>
                            <strong>Network Policies</strong>
                            – <code>/resources/networkpolicies</code>, template <code>networkpolicy-deny-ingress</code>
                        </li>

                    </ul>

                    <p style="margin-top: 1rem;">
                        <strong>Service</strong> + <strong>Ingress</strong> example (abbreviated):
                    </p>

                    <pre><code>apiVersion: v1
kind: Service
metadata:
  name: web
  namespace: team-platform
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 8080
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: web
  namespace: team-platform
spec:
  rules:
    - host: app.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: web
                port:
                  number: 80</code></pre>

                    <p style="margin-top: 1rem;">
                        See also <a href="{{ '/kaptan/resources/workloads/' | relative_url }}">Workloads</a> for backends
                        and <a href="{{ '/kaptan/resources/configuration/' | relative_url }}">Configuration</a> for TLS
                        secrets referenced by Ingress.
                    </p>

                </div>

            </div>

        </div>

    </div>

</div>


<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/resources/workloads/' | relative_url }}">

← Workloads

</a>

<a
class="nav-button next"
href="{{ '/kaptan/resources/configuration/' | relative_url }}">

Configuration →

</a>

</div>
