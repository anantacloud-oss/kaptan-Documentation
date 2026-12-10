---
layout: default
title: Overview
parent: Platform
nav_order: 1
description: Learn how Organization resources are structured in Axio.
permalink: /kaptan/platform/overview/
---

<link rel="stylesheet" href="{{ '/assets/css/organization-overview.css' | relative_url }}">

# Platform

<div class="announcement-box">

    <div class="announcement-icon">
        <img src="{{ '/assets/icons/building-2.svg' | relative_url }}"
             alt="Organization">
    </div>

    <div class="announcement-content">

        <h2>Operate your Kubernetes fleet from one intelligent control plane.</h2>

        <p>
            Use the <strong>Kubernetes Operations Hub</strong> for a unified view of fleet health,
            performance, security, and cost—then manage
            <strong>Projects</strong>,
            <strong>registered clusters</strong>, and
            <strong>GitOps environments</strong>
            from the <strong>Kaptan UI</strong>
            or <strong>Platform as Code (Git-based)</strong>.
        </p>

    </div>

</div>

---

## What is a Platform?

A **Platform** is the top-level tenant boundary in Kaptan. Everything you manage—fleet clusters, cluster groups, projects, GitOps environments, applications, workflows, policies, integrations, and users—belongs to a single organization.

| Concept | Description |
|---------|-------------|
| **Organization** | Your tenant: members, RBAC, governance, fleet inventory, and platform configuration |
| **Organization ID** | An 8-character code entered at **sign-in** (not the display name or slug). See <code>docs/organization-id.md</code> in the product repo |
| **Organization name** | Human-readable display name for the tenant (shown in the shell and welcome flows) |
| **Members** | Users invited or directory-synced with a platform role and optional team or scoped access |

<div class="organization-context-notes">

  <p>After sign-in, organization context scopes fleet inventory, permissions, and settings for your session. Switch organizations from the organization switcher when your user belongs to more than one tenant.</p>

  <p>Each organization is bootstrapped with a system <strong>default</strong> <strong>Project</strong> and a system <strong>default</strong> <strong>GitOps environment</strong> for fallback assignment and onboarding.</p>

</div>

---

<section class="resource-hierarchy-section">

  <h2>Resource hierarchy</h2>

  <p class="section-description">
    Organization resources form a nested hierarchy centered on <strong>registered Kubernetes clusters</strong>.
    Use this order when onboarding fleet capacity, assigning GitOps targets, and scoping access.
  </p>

  <div class="hierarchy-layout">

    <div class="hierarchy-visual">
      <div class="hierarchy-tree">
        <div class="tree-level tree-organization">
          <span class="tree-icon">▣</span>
          <strong>Organization</strong>
        </div>

        <div class="tree-level tree-project">
          <span class="tree-branch">└──</span>
          <span class="tree-icon">□</span>
          <strong>Project</strong>
        </div>

        <div class="tree-level tree-workspace">
          <span class="tree-branch">└──</span>
          <span class="tree-icon">◈</span>
          <strong>Fleet cluster</strong>
          <span class="tree-muted">(registered Kubernetes)</span>
        </div>

        <div class="tree-level tree-environment">
          <span class="tree-branch">└──</span>
          <span class="tree-icon">◎</span>
          <strong>GitOps environment</strong>
          <span class="tree-muted">(bound to one cluster)</span>
        </div>

        <div class="tree-level tree-stack">
          <span class="tree-branch">└──</span>
          <span class="tree-icon">▤</span>
          <strong>GitOps application</strong>
        </div>

        <div class="tree-level tree-workflow">
          <span class="tree-branch">└──</span>
          <span class="tree-icon">▷</span>
          <strong>Workflow / deployment request</strong>
        </div>
      </div>
    </div>

    <div class="hierarchy-table-wrapper">
      <table class="hierarchy-table">
        <thead>
          <tr>
            <th>Layer</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td><strong>Project</strong></td>
            <td>
              Groups GitOps environments and ownership boundaries;
              supports sensitive marking and access scoping
            </td>
          </tr>

          <tr>
            <td><strong>Fleet cluster</strong></td>
            <td>
              A Kubernetes cluster registered to the org (agent online = connected);
              source of truth for explorer, hub KPIs, and environment binding
            </td>
          </tr>

          <tr>
            <td><strong>GitOps environment</strong></td>
            <td>
              Deployment target on a cluster: promotion order, approvals,
              self-approval rules, and sync requests
            </td>
          </tr>

          <tr>
            <td><strong>GitOps application</strong></td>
            <td>
              Git-driven workload managed against an environment
              (Developer Portal / Applications hub)
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>

  <div class="creation-order">
    <span class="creation-order-icon">💡</span>
    <span>
      <strong>Recommended creation order:</strong>
      Register cluster → Project → GitOps environment → GitOps application
    </span>
  </div>

  <div class="hierarchy-example">

    <div class="example-heading">
      <span class="example-icon">▣</span>
      <strong>Example</strong>
    </div>

    <ol>
      <li>
        <strong>Organization:</strong>
        <code>anantacloud</code>
        (sign-in with organization ID such as <code>WCAZ9CEP</code> on demo installs)
      </li>

      <li>
        <strong>Project:</strong>
        <code>payments-platform</code>
      </li>

      <li>
        <strong>Fleet cluster:</strong>
        <code>kaptan-local</code>
        (agent online; selected on the Operations Hub header)
      </li>

      <li>
        <strong>GitOps environment:</strong>
        <code>production</code>
        on <code>kaptan-local</code>,
        mapped to the project, with dual-control approval enabled
      </li>

      <li>
        <strong>Application:</strong>
        GitOps app synced into <code>production</code>
      </li>
    </ol>

  </div>

</section>

---

## Platform experience: Operations Hub

<p class="section-description">
<strong>Platform → Operations Hub</strong> (home) is the unified dashboard for the cluster selected in the header scope.
When the cluster is <strong>connected</strong> and the agent is online, you see live counts and charts—not mocked data.
</p>

| Area | What you see (as in the hub) |
|------|------------------------------|
| **Scope** | Organization, provider, environment, and cluster selectors |
| **Summary** | Cluster connection, namespaces, workloads, pods, nodes, security posture entry points |
| **Operations** | Node health, CPU/memory/storage utilization, cost &amp; efficiency, workload mix, pod status, vulnerability overview |

<p>
Drill into <strong>Platform → Fleet</strong> for inventory, registration, connection tests, drift, reconciliation, and <strong>fleet groups</strong> for multi-cluster operations.
</p>

---

## Organization resources

<p class="section-description">
An organization consists of the following core platform resources.
</p>

<div class="resource-grid">

<!-- ===================== PROJECT ====================== -->

<div class="resource-card project">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/folder.svg' | relative_url }}"
             alt="Projects">

        <h3>Projects</h3>

    </div>

    <p>
        Group GitOps environments and organize access by team or product boundary.
    </p>

    <h4>Features</h4>

    <ul>

        <li>Group environments and ownership</li>

        <li>Mark projects as sensitive</li>

        <li>System default project for unassigned environments</li>

        <li>Delete protection when environments are still mapped</li>

    </ul>

    <p><strong>In the UI:</strong> Administration → <strong>Projects</strong></p>

    <div class="card-footer">

        <a href="{{ '/kaptan/organization/project/create-project-ui/' | relative_url }}">

            Explore Projects →

        </a>

    </div>

</div>

<!-- ===================== FLEET CLUSTER ====================== -->

<div class="resource-card workspace">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/layers.svg' | relative_url }}"
             alt="Fleet clusters">

        <h3>Fleet clusters</h3>

    </div>

    <p>
        Registered Kubernetes clusters authorized for your organization—the anchor for explorer data and Operations Hub KPIs.
    </p>

    <h4>Features</h4>

    <ul>

        <li>Cluster registration (cloud integration, kubeconfig, or agent)</li>

        <li>Connection health and agent status</li>

        <li>Organize clusters into fleet groups for bulk operations</li>

        <li>Federated access profiles (Enterprise) per team or role</li>

    </ul>

    <p><strong>In the UI:</strong> Platform → <strong>Fleet</strong></p>

    <div class="card-footer">

        <a href="{{ '/kaptan/platform/fleet/register-cluster-ui/' | relative_url }}">

            Explore Fleet →

        </a>

    </div>

</div>

<!-- ===================== GITOPS ENVIRONMENT ====================== -->

<div class="resource-card environment">

    <div class="card-title">

        <img class="environment-icon" src="{{ '/assets/icons/globe.svg' | relative_url }}"
             alt="GitOps environments">

        <h3>GitOps environments</h3>

    </div>

    <p>
        Per-cluster deployment targets where sync requests run and approvals apply.
    </p>

    <h4>Features</h4>

    <ul>

        <li>Bind each environment to one fleet cluster</li>

        <li>Assign to a project; set promotion order</li>

        <li>Require approvals and block self-approval</li>

        <li>Mark environments as sensitive</li>

    </ul>

    <p><strong>In the UI:</strong> Fleet cluster detail → <strong>Environments</strong> (not the deprecated global environments route)</p>

    <div class="card-footer">

        <a href="{{ '/kaptan/organization/environment/create-environment-ui/' | relative_url }}">

            Explore Environments →

        </a>

    </div>

</div>

</div>

---

## Key concepts

<div class="resource-grid-info">

<div class="resource-card project">

    <div class="card-title">

        <img class="project-icon" src="{{ '/assets/icons/folder.svg' | relative_url }}"
             alt="Sensitive">

        <h3>Sensitive resources</h3>

    </div>

    <p>
        Projects and GitOps environments can be marked <strong>Sensitive</strong> for production-critical or compliance-bound resources.
    </p>

    <ul>

        <li>Sensitive flags are visible in administration and GitOps settings</li>

        <li>Use with approval and self-approval policies for production clusters</li>

        <li>System default project and environment cannot be casually removed</li>

    </ul>

</div>

<div class="resource-card workspace">

    <div class="card-title">

        <img class="workspace-icon" src="{{ '/assets/icons/boxes.svg' | relative_url }}"
             alt="Delete">

        <h3>Deleting resources</h3>

    </div>

    <p>
        Remove projects, environments, or cluster registrations when they are no longer needed. Deletion is permanent.
    </p>

    <ul>

        <li>Projects cannot be deleted while GitOps environments are still mapped to them</li>

        <li>Unregister clusters from Fleet when decommissioning capacity</li>

        <li>Disconnected clusters show empty or unavailable states on the Operations Hub—never fabricated metrics</li>

    </ul>

</div>

<div class="resource-card environment">

    <div class="card-title">

        <img class="environment-icon" src="{{ '/assets/icons/globe.svg' | relative_url }}"
             alt="Self-approval">

        <h3>Self-approval</h3>

    </div>

    <p>
        Each GitOps environment controls whether the user who requested a sync may also approve it.
    </p>

    <ul>

        <li><strong>Self-approval allowed</strong> — initiator may approve when policy permits</li>

        <li><strong>Block self-approval</strong> — dual control; another approver is required</li>

        <li>Production environments typically block self-approval</li>

    </ul>

</div>

</div>

---

<section class="access-roles-section">

  <h2>Access, roles, and permissions</h2>

  <p class="access-intro">
    Who can administer organization resources depends on
    <strong>organization membership role</strong> (owner, admin, member, viewer)
    and fine-grained permissions managed under
    <strong>Administration → Users and Teams</strong> and access roles.
  </p>

  <div class="access-table-wrapper">
    <table class="access-roles-table">
      <thead>
        <tr>
          <th>Role</th>
          <th>Manage fleet &amp; explorer writes</th>
          <th>Manage projects / GitOps envs</th>
          <th>Manage org settings &amp; members</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td><strong>Owner</strong></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Yes</td>
        </tr>

        <tr>
          <td><strong>Admin</strong></td>
          <td>Yes</td>
          <td>Yes</td>
          <td>Limited (no billing platform scope)</td>
        </tr>

        <tr>
          <td><strong>Member</strong></td>
          <td>Yes*</td>
          <td>No†</td>
          <td>No</td>
        </tr>

        <tr>
          <td><strong>Viewer</strong></td>
          <td>Read-only</td>
          <td>No</td>
          <td>No</td>
        </tr>

        <tr>
          <td><strong>Unassigned</strong></td>
          <td>No</td>
          <td>No</td>
          <td>No</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p class="access-footnote">
    *Members may run permitted Kubernetes and workflow actions; cluster-scoped mutations require appropriate <code>kube:*</code> permissions.
  </p>

  <p class="access-footnote">
    †Project and environment administration in the UI is limited to <strong>admin</strong> and <strong>owner</strong> roles.
  </p>

  <p class="access-scope-note">
    Teams, custom roles, and federated cluster access profiles can further restrict which clusters and namespaces a user may touch.
  </p>

</section>

<section class="organization-settings-section">

  <h2>Organization settings and teams</h2>

  <div class="organization-subsection">

    <h3>Organization settings</h3>

    <p>
      <strong>Administration → Settings</strong> covers tenant-wide configuration:
      authentication providers, directory sync (SCIM), integrations, secrets vault,
      notifications, and billing where enabled. Environment approval rules are configured
      per GitOps environment on the bound cluster.
    </p>

  </div>

  <div class="organization-subsection">

    <h3>Teams and directory sync (enterprise)</h3>

    <p>
      <strong>Administration → Users and Teams</strong> maps members to teams for RBAC and,
      when federated access is enabled, links IdP groups to cluster access profiles
      (for example, distinct EKS IAM roles per persona).
    </p>

    <p>
      Fleet <strong>cluster groups</strong> complement projects for operations—they filter
      bulk fleet commands and intelligence views; they do not replace the
      Project → cluster → GitOps environment hierarchy.
    </p>

  </div>

</section>

---

## Ways to create resources

<p class="section-description">

Choose the workflow that best matches your team's process.

</p>

<div class="method-grid">

<!-- ================= UI ================= -->

<div class="method-card ui">

    <div class="card-title">

        <img class="ui-icon" src="{{ '/assets/icons/monitor.svg' | relative_url }}"
             alt="UI">

        <h3 class="ui-title">From the UI</h3>

    </div>

    <p>
        Register clusters, open the Operations Hub, and create projects and GitOps environments from the Kaptan web interface.
    </p>

    <p><strong>Best for:</strong> onboarding, exploration, and day-two operations with live cluster context.</p>

    <ul>

        <li>Register a fleet cluster and confirm agent connectivity</li>

        <li>Select organization, provider, environment, and cluster on the Operations Hub</li>

        <li>Create a <strong>Project</strong> under Administration → Projects</li>

        <li>Create a <strong>GitOps environment</strong> on the cluster and assign owners and approval rules</li>

    </ul>

    <p><strong>Getting started:</strong></p>

    <ol>
        <li>Sign in with your <strong>Organization ID</strong> and credentials or SSO</li>
        <li>Register a cluster under Platform → Fleet (or Administration → Integrations → Cluster registration)</li>
        <li>Confirm <strong>Connected · agent online</strong> on the Operations Hub</li>
        <li>Create project and GitOps environment records for your delivery paths</li>
    </ol>

    <div class="card-footer">

        <a href="{{ '/kaptan/organization/project/create-project-ui/' | relative_url }}">

            Create Project using UI →

        </a>

    </div>

</div>

<!-- ================= PLATFORM AS CODE ================= -->

<div class="method-card git">

    <div class="card-title">

        <img class="git-icon" src="{{ '/assets/icons/git-branch.svg' | relative_url }}"
             alt="Git">

        <h3 class="git-title">Platform as Code (Git-based)</h3>

    </div>

    <p>
       Define platform objects and automation in Git. Use PaC and GitOps flows so desired state is reviewed in pull requests and applied through the control plane.
    </p>

    <p><strong>Best for:</strong> GitOps, audit trails, CI/CD-driven platform changes, and Enterprise CLI workflows (<code>kaptan pac</code>, <code>kaptan app</code>).</p>

    <ul>

        <li>Manage GitOps applications and platform definitions as code</li>

        <li>Run plan/apply with approval gates on mutations</li>

        <li>Automate fleet and intelligence commands from CI with Enterprise CLI tokens</li>

        <li>Keep UI and CLI scoped to the same organization ID</li>

    </ul>

    <p>
        <strong>Important:</strong> Platform as Code and GitOps manage the <strong>Kaptan platform and workloads on clusters</strong>.
        It is <strong>not</strong> a substitute for raw cluster bootstrap—you still register clusters and connect agents for live Operations Hub data.
    </p>

    <p><strong>Example manifest:</strong></p>

      <div class="yaml-example-box">

  <div class="yaml-example-title">
    <span class="yaml-example-icon">▣</span>
    <strong>Example</strong>
  </div>

  <pre class="yaml-code"><code><span class="yaml-key">apiVersion:</span> <span class="yaml-value">kaptan.io/v1</span>
<span class="yaml-key">kind:</span> <span class="yaml-value">CLIWorkflow</span>
<span class="yaml-key">metadata:</span>
  <span class="yaml-key">name:</span> <span class="yaml-value">fleet-preflight</span>
<span class="yaml-key">spec:</span>
  <span class="yaml-key">stopOnFailure:</span> <span class="yaml-value">true</span>
  <span class="yaml-key">steps:</span>
    - <span class="yaml-key">name:</span> <span class="yaml-value">fleet-health</span>
      <span class="yaml-key">command:</span> [<span class="yaml-value">fleet</span>, <span class="yaml-value">health</span>]</code></pre>

</div>

    <p><strong>Workflow:</strong> author in Git → review → apply via control plane or Enterprise CLI → monitor on Operations Hub and Fleet</p>

    <div class="card-footer">

        <a href="{{ '/kaptan/organization/project/create-project-platform-as-code/' | relative_url }}">

            Create Project using Platform as Code →

        </a>

    </div>

</div>

</div>

<div class="page-navigation">

<a
class="nav-button previous"
href="{{ '/kaptan/' | relative_url }}">

← Welcome to Kaptan

</a>

<a
class="nav-button next"
href="{{ '/kaptan/organization/project/create-project-ui/' | relative_url }}">

Create Project using UI →

</a>

</div>
