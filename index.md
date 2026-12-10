---
layout: default
title: "Kaptan: Unified Kubernetes Operations Platform"
description: "Kaptan is an open-core Kubernetes operations and platform engineering control plane by Ananta Cloud that unifies cluster operations, GitOps, policy, observability, workflows, and AI into a single developer experience."
permalink: /kaptan/
nav_order: 1
---

# **Welcome to Kaptan**

<p style="font-size:18px; color:#2563eb; margin-top:14px;">
<strong>AI-powered Kubernetes operations and platform engineering control plane</strong>
</p>

Kaptan unifies Kubernetes day-two operations, fleet management, governance, security, GitOps, observability, workflow automation, and AI assistance into a single platform—through the web control plane and the Kaptan CLI—so engineering teams can operate clusters at scale without juggling disconnected tools.

<div style="display:flex; gap:18px; flex-wrap:wrap; margin:20px 0;">

<a href="/kaptan/organization/overview/"
class="btn btn-green">
Get Started
</a>

<a href="https://github.com/orgs/anantacloud/discussions"
class="btn btn-purple"
target="_blank"
rel="noopener">
Join Our Discussions
</a>

</div>

---

# The Challenge

Platform and SRE teams rely on many tools for cluster inventory, YAML editing, GitOps, CI/CD, policy engines, cost views, incident response, and automation.

As fleets grow, those tools often stay siloed—fragmented workflows, uneven governance, and higher operational load.

**Common challenges include:**

- Multiple consoles and disconnected Kubernetes workflows
- Manual change management and weak approval paths
- Inconsistent policy enforcement across clusters
- Limited visibility across registered fleet environments
- Repetitive troubleshooting and slow incident response
- Difficulty standardizing platform patterns across teams

Kaptan addresses this with one control plane for interactive operations, governed automation, and a consistent CLI—without replacing the Kubernetes API.

# What is Kaptan?

Kaptan is a **Kubernetes operations and platform engineering control plane** delivered as:

- **Web UI** — cluster explorer, applications, workflows, policy, monitoring, Operations Center, optimization, and AI
- **Control plane API** — Go backend with PostgreSQL state and live Kubernetes integration
- **Kaptan CLI** — **Community** (kubeconfig-only) or **Enterprise** (authenticated control-plane APIs)

Instead of switching between kubectl wrappers, GitOps UIs, policy dashboards, and ad hoc scripts, teams use one product for day-two ops and—when using Enterprise—the same governance for fleet-wide commands.

Whether you are exploring resources, syncing applications, enforcing OPA/Gatekeeper/Kyverno policies, running workflows, or asking the AI assistant with redacted cluster context, Kaptan provides a unified experience.

> **One control plane. Kubernetes operations, platform engineering, and AI—connected.**

---

# Why Kaptan?

With Kaptan, you can:

- **Accelerate delivery** – Streamline application and platform workflows with GitOps, workflows, and consistent CLI output in CI.
- **Simplify operations** – Browse, edit, scale, restart, log, and exec across clusters from the resource explorer and Operations Center.
- **Strengthen governance** – Enforce Policy as Code, audit views, and governed operations channels (Enterprise).
- **Enable AI-powered insights** – Use the AI assistant with live (redacted) cluster context; optional external LLM when configured.
- **Boost productivity** – Use Community CLI on kubeconfig alone, or Enterprise for fleet, FinOps, intelligence, MCP, and agents.

---

# How Kaptan Fits in Your Workflow

<div class="workflow-container">

<div class="workflow-step">

<div class="workflow-icon">
    <img src="{{ '/assets/icons/github.png' | relative_url }}" alt="Connect">
</div>

<h3 class="workflow-title">Connect</h3>

<p class="workflow-description">
    Register clusters, connect Git repositories, and integrate identity for Enterprise organizations.
</p>

</div>

<div class="workflow-arrow">→</div>

<div class="workflow-step">

<div class="workflow-icon">
    <img src="{{ '/assets/icons/layers.svg' | relative_url }}" alt="Build">
</div>

<h3 class="workflow-title">Build</h3>

<p class="workflow-description">
    Define Platform as Code, catalogs, and workflow automation for repeatable platform patterns.
</p>

</div>

<div class="workflow-arrow">→</div>

<div class="workflow-step">

<div class="workflow-icon">
    <img src="{{ '/assets/icons/shield-check.svg' | relative_url }}" alt="Govern">
</div>

<h3 class="workflow-title">Govern</h3>

<p class="workflow-description">
    Apply OPA, Gatekeeper, and Kyverno policies, RBAC, approvals, and audit across your platform.
</p>

</div>

<div class="workflow-arrow">→</div>

<div class="workflow-step">

<div class="workflow-icon">
    <img src="{{ '/assets/icons/rocket.svg' | relative_url }}" alt="Deploy">
</div>

<h3 class="workflow-title">Deploy</h3>

<p class="workflow-description">
    Manage application lifecycles and GitOps sync from the UI and Enterprise CLI.
</p>

</div>

<div class="workflow-arrow">→</div>

<div class="workflow-step">

<div class="workflow-icon">
    <img src="{{ '/assets/icons/activity.svg' | relative_url }}" alt="Operate">
</div>

<h3 class="workflow-title">Operate</h3>

<p class="workflow-description">
    Monitor, troubleshoot, optimize cost, and correlate incidents in Operations Center and with AI.
</p>

</div>

</div>

---

# Why organizations choose Kaptan

Modern platform teams often struggle with:

- Too many cluster and cloud touchpoints
- Separate GitOps, policy, and observability tools
- Manual break-glass and pipeline operations
- Inconsistent governance across the fleet
- Limited correlation during incidents

Kaptan standardizes Kubernetes day-two operations behind one UX and one CLI, with Enterprise extending that model to multi-cluster fleet and control-plane APIs.

# Who is Kaptan For?

<div class="provider-grid">

  <div class="provider-card">

    <img src="{{ '/assets/icons/user.svg' | relative_url }}"
         class="provider-logo"
         alt="Platform Engineers">

    <h3>Platform Engineers</h3>

  </div>

  <div class="provider-card">

    <img src="{{ '/assets/icons/infinity.svg' | relative_url }}"
         class="provider-logo"
         alt="DevOps Engineers">

    <h3>DevOps Engineers</h3>

  </div>

  <div class="provider-card">

    <img src="{{ '/assets/icons/cloud.png' | relative_url }}"
         class="provider-logo"
         alt="Cloud Engineers">

    <h3>Cloud Engineers</h3>

  </div>

  <div class="provider-card">

    <img src="{{ '/assets/icons/monitor-check.svg' | relative_url }}"
         class="provider-logo"
         alt="SRE Teams">

    <h3>SRE Teams</h3>

  </div>

  <div class="provider-card">

    <img src="{{ '/assets/icons/shield-check.svg' | relative_url }}"
         class="provider-logo"
         alt="Security Teams">

    <h3>Security Teams</h3>

  </div>

  <div class="provider-card">

    <img src="{{ '/assets/icons/users.svg' | relative_url }}"
         class="provider-logo"
         alt="Engineering Leaders">

    <h3>Engineering Leaders</h3>

  </div>

</div>

---

<div class="community-section">

<h2 class="community-title">
Join the Kaptan Community
</h2>

<p class="community-description">
Connect with platform engineers, contribute to kubernetes-ops, share ideas,
and stay up to date with Kaptan CLI releases and Kubernetes operations
best practices.
</p>

<div class="community-links">

<a href="https://github.com/anantacloud/kubernetes-ops">
<img src="{{ '/assets/icons/github.png' | relative_url }}">
GitHub
</a>

<a href="https://www.linkedin.com/company/anantacloud/">
<img src="{{ '/assets/icons/linkedin.png' | relative_url }}">
LinkedIn
</a>

<a href="https://medium.com/anantacloud">
<img src="{{ '/assets/icons/blog.png' | relative_url }}">
Blog
</a>

</div>

</div>
