---
layout: default
title: Configuration
parent: Resources
nav_order: 4
has_toc: false
permalink: /kaptan/resources/configuration/
---

# Configuration

<div class="sync-page">

    <!-- HEADER -->

    <div class="sync-header-row">

        <div class="sync-title">

            <h2>Configuration resources</h2>

            <p>
                Open <strong>Resources → Configuration</strong> to manage namespaced configuration data in connected
                clusters — <strong>ConfigMaps</strong> for non-sensitive settings and <strong>Secrets</strong> for
                credentials and tokens. Mount them into
                <a href="{{ '/kaptan/resources/workloads/' | relative_url }}">Workloads</a> or reference them from
                <a href="{{ '/kaptan/resources/networking/' | relative_url }}">Ingress</a> TLS blocks. Live state comes
                from the Kubernetes API; changes apply through Kaptan with RBAC and policy checks.
            </p>

        </div>

        <div class="sync-prerequisite">

            <div class="sync-prerequisite-icon">
                <img src="{{ '/assets/icons/info.svg' | relative_url }}"
                     alt="Info">
            </div>

            <div>

                <h3>Prerequisites</h3>

                <p>
                    A <strong>registered, connected cluster</strong> and a selected <strong>namespace</strong> in the
                    scope bar. Permissions to list and deploy ConfigMaps and Secrets for your role. For Secrets, expect
                    <strong>redacted</strong> values in YAML views and the resource drawer — Kaptan shows keys and types,
                    not decoded secret data, consistent with Resource Explorer behavior.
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
        Do not store passwords or API keys in <strong>ConfigMaps</strong> — use <strong>Secrets</strong> (or an
        external secrets operator). Creating or editing configuration from Kaptan is a direct cluster apply, not Git sync.
        Policy engines (OPA, Gatekeeper, Kyverno) can block non-compliant manifests before they reach the API. With
        <strong>UI v2</strong> enabled, ConfigMaps and Secrets use the enterprise configuration dashboards.
      </p>
    </div>


    <!-- MAIN CONTENT -->

    <div class="sync-main-grid">


        <!-- LEFT WORKFLOW -->

        <div class="sync-workflow-card">

            <div class="sync-step-item">

                <div class="sync-step-circle">1</div>

                <div class="sync-step-content">

                    <h3>Set cluster and namespace</h3>

                    <p>
                        Choose cluster and namespace in the <strong>scope bar</strong>. ConfigMaps and Secrets are
                        namespaced; objects from other namespaces are not shown unless you change scope.
                    </p>

                </div>

            </div>


            <div class="sync-step-item">

                <div class="sync-step-circle">2</div>

                <div class="sync-step-content">

                    <h3>Open ConfigMaps or Secrets</h3>

                    <p>
                        Under <strong>Resources → Configuration</strong>, open
                        <strong>ConfigMaps</strong> (<code>/resources/configmaps</code>) or
                        <strong>Secrets</strong> (<code>/resources/secrets</code>).
                    </p>

                </div>

            </div>


            <div class="sync-step-item">

                <div class="sync-step-circle">3</div>

                <div class="sync-step-content">

                    <h3>Review KPIs and charts</h3>

                    <p>
                        KPIs summarize inventory (counts, types, usage signals from list metadata). Secrets KPIs are
                        <strong>metadata-oriented</strong> — they do not expose secret values. Charts reflect the
                        current directory snapshot; click <strong>Refresh</strong> after external changes.
                    </p>

                </div>

            </div>


            <div class="sync-step-item">

                <div class="sync-step-circle">4</div>

                <div class="sync-step-content">

                    <h3>Browse the directory</h3>

                    <p>
                        Search and filter by name, labels, and cluster. Open a row to inspect the
                        <strong>resource drawer</strong>: ConfigMaps show full data keys; Secrets show structure with
                        values redacted.
                    </p>

                </div>

            </div>


            <div class="sync-step-item">

                <div class="sync-step-circle">5</div>

                    <div class="sync-step-content">

                    <h3>Create from a template</h3>

                    <p>
                        Use <strong>Create</strong> with default templates:
                        <code>configmap-app-env</code> (ConfigMap) and
                        <code>secret-app-credentials</code> (Secret). Edit keys to match your application before apply.
                    </p>

                </div>

            </div>


            <div class="sync-step-item">

                <div class="sync-step-circle">6</div>

                <div class="sync-step-content">

                    <h3>Wire into workloads</h3>

                    <p>
                        Reference ConfigMaps and Secrets in Pod specs (<code>envFrom</code>, <code>volumeMounts</code>),
                        or use Explorer to edit Deployments in place. Rotate credentials by updating the Secret and
                        rolling workloads that mount it.
                    </p>

                </div>

            </div>

        </div>


        <!-- RIGHT CONTENT -->

        <div class="sync-content">


            <!-- WHAT IS CONFIGURATION -->

            <div class="sync-info-card">

                <div class="sync-info-icon">

                    <img src="{{ '/assets/icons/refresh-cw.svg' | relative_url }}"
                         alt="Configuration">

                </div>

                <div>

                    <h3>What is Configuration in Kaptan?</h3>

                    <p>
                        The <strong>Configuration</strong> group holds Kubernetes configuration objects used by
                        workloads. <strong>ConfigMaps</strong> store plain-text configuration (properties files, feature
                        flags, <code>nginx.conf</code> snippets). <strong>Secrets</strong> store sensitive byte or string
                        data (<code>kubernetes.io/dockerconfigjson</code>, TLS certs, API tokens). Both kinds support
                        create, delete, KPI strip, charts, and managed directory views on
                        <code>/resources/{kind}</code>.
                    </p>

                </div>

            </div>


            <!-- KINDS TABLE -->

            <div class="sync-info-card" style="margin-top: 1rem;">

                <div class="sync-info-icon">
                    <img src="{{ '/assets/icons/clipboard-list.svg' | relative_url }}" alt="Kinds">
                </div>

                <div>
                    <h3>Configuration kinds</h3>
                    <ul>
                        <li><strong>ConfigMaps</strong> — Non-sensitive key/value or file-like data. Safe to display in UI YAML. Template: <code>configmap-app-env</code>.</li>
                        <li><strong>Secrets</strong> — Sensitive data; UI shows metadata and keys with redacted values. Template: <code>secret-app-credentials</code>. Prefer sealed secrets or external secret managers for production if your organization requires it.</li>
                    </ul>
                    <p style="margin-top: 0.75rem;">
                        Sidebar group <strong>Configuration</strong> includes only these two kinds; other config-related
                        objects (for example certain CRDs) appear in <strong>Resource Explorer</strong>.
                    </p>
                </div>

            </div>


            <!-- PROCESS FLOW -->

            <div class="sync-process-card">

                <h3>How configuration flows to pods</h3>

                <div class="sync-process-flow">


                    <div class="sync-process-item">

                        <div class="sync-process-icon">

                            <span class="git-mark">▣</span>

                        </div>

                        <h4>Author</h4>

                        <p>
                            Create in Kaptan<br>
                            or apply via Explorer
                        </p>

                    </div>


                    <div class="sync-arrow">→</div>


                    <div class="sync-process-item">

                        <div class="sync-process-icon">

                            <span class="process-symbol">▤</span>

                        </div>

                        <h4>Policy</h4>

                        <p>
                            OPA / Gatekeeper /<br>
                            Kyverno validation
                        </p>

                    </div>


                    <div class="sync-arrow">→</div>


                    <div class="sync-process-item">

                        <div class="sync-process-icon">

                            <span class="process-symbol">●</span>

                        </div>

                        <h4>Store</h4>

                        <p>
                            ConfigMap or Secret<br>
                            in namespace
                        </p>

                    </div>


                    <div class="sync-arrow">→</div>


                    <div class="sync-process-item">

                        <div class="sync-process-icon">

                            <span class="process-symbol">≡</span>

                        </div>

                        <h4>Reference</h4>

                        <p>
                            Deployment, StatefulSet,<br>
                            Job, Ingress TLS
                        </p>

                    </div>


                    <div class="sync-arrow">→</div>


                    <div class="sync-process-item">

                        <div class="sync-process-icon">

                            <span class="process-symbol">⟳</span>

                        </div>

                        <h4>Rollout</h4>

                        <p>
                            Restart or rolling update<br>
                            to pick up changes
                        </p>

                    </div>


                    <div class="sync-arrow">→</div>


                    <div class="sync-process-item">

                        <div class="sync-process-icon">

                            <span class="process-symbol">⌕</span>

                        </div>

                        <h4>Observe</h4>

                        <p>
                            Directory + drawer;<br>
                            logs if misconfigured
                        </p>

                    </div>

                </div>

            </div>


            <!-- BEST PRACTICES + TIP -->

            <div class="sync-bottom-grid">


                <div class="sync-best-practices">

                    <h3>Best practices</h3>

                    <ul>

                        <li>Keep ConfigMaps small; large configs belong in volumes or dedicated config services.</li>

                        <li>Never commit plaintext Secrets to Git; use your CI/CD or secret operator pattern and Kaptan only for cluster lifecycle.</li>

                        <li>Label ConfigMaps and Secrets so ownership and environment are obvious in the directory.</li>

                        <li>After Secret rotation, roll dependent Deployments and StatefulSets so pods remount data.</li>

                        <li>Use NetworkPolicies (see Networking) to limit which pods can reach APIs that read sensitive config.</li>

                        <li>Review policy violations in governance views when apply is blocked.</li>

                    </ul>

                </div>


                <div class="sync-tip-card">

                    <div class="sync-tip-header">

                        <img src="{{ '/assets/icons/lightbulb.svg' | relative_url }}"
                             alt="Tip">

                        <h3>Tip</h3>

                    </div>

                    <p>
                        Example ConfigMap and Secret (abbreviated). Prefer <code>stringData</code> in authoring tools
                        that accept plain text; the API stores encoded <code>data</code>.
                    </p>

                    <pre><code>apiVersion: v1
kind: ConfigMap
metadata:
  name: app-env
  namespace: team-platform
data:
  LOG_LEVEL: info
  FEATURE_BETA: "true"
---
apiVersion: v1
kind: Secret
metadata:
  name: app-credentials
  namespace: team-platform
type: Opaque
stringData:
  API_TOKEN: replace-me</code></pre>

                    <hr>

                    <h4>Directory highlights:</h4>

                    <ul>
                        <li><strong>Cluster / namespace</strong> — From scope bar and per-row when listing fleet-wide</li>
                        <li><strong>Keys</strong> — Data key counts; Secret values not shown in clear text</li>
                        <li><strong>Create / delete</strong> — Supported for both kinds when RBAC allows</li>
                        <li><strong>Explorer</strong> — Full YAML edit, related pods, and delete with audit correlation</li>
                    </ul>

                    <p style="margin-top: 1rem;">
                        Next in the sidebar: <a href="{{ '/kaptan/resources/storage/' | relative_url }}">Storage</a>
                        (PVCs, PVs, StorageClasses).
                    </p>

                </div>

            </div>

        </div>

    </div>

</div>


<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/resources/networking/' | relative_url }}">

← Networking

</a>

<a
class="nav-button next"
href="{{ '/kaptan/resources/storage/' | relative_url }}">

Storage →

</a>

</div>
