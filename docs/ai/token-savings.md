---
layout: default
title: Token savings
parent: Artificial Intelligence
nav_order: 6
permalink: /kaptan/ai/token-saving/
---

<link rel="stylesheet" href="{{ '/assets/css/ai-prompt-library.css' | relative_url }}">

<div class="ai-prompt-library-page">

  <div class="prompt-hero">
    <h1>Token savings</h1>
    <p>
      Open <strong>Artificial Intelligence → Token savings</strong> (<code>/ai/token-policy</code>)
      to tune tenant <strong>LLM cost and context policy</strong>: a master optimization switch, five savings levers,
      hard token caps, monthly budget, and fallback model routing. Works alongside
      <strong>Gateway</strong> allowlists and <strong>MCP</strong> tool payloads.
    </p>
  </div>

  <div class="prompt-info-banner">
    <span class="prompt-info-icon">ⓘ</span>
    <span>
      Dashboard data loads from <code>GET /api/ai/token-policy/dashboard?window=</code>
      (default <strong>30d</strong>). Policy is always live from <code>ai_token_policies</code>;
      usage, savings, and model breakdown charts stay at honest zeros until invocation telemetry is recorded.
      The UI still applies your levers to live assistant and agent calls even when KPIs are empty.
    </span>
  </div>

  <h2>Permissions</h2>
  <p class="prompt-section-description">
    Any signed-in <strong>tenant user</strong> can view the dashboard and read policy
    (<code>GET /api/ai/token-policy</code>).
    Saving policy or toggling levers requires <strong>admin</strong>
    (<code>PUT /api/ai/token-policy</code>) or UI roles <strong>owner</strong> / <strong>platform_admin</strong>
    with <code>canManage</code> on the live page.
  </p>

  <h2>How to use</h2>

  <div class="prompt-steps">

    <div class="prompt-step">
      <div class="prompt-step-number">1</div>
      <div class="prompt-step-icon">⌕</div>
      <h3>Review Overview</h3>
      <p>
        KPIs cover tokens before/after, tokens saved, savings %, cost saved, active levers, and monthly budget.
        Charts include usage before/after trend, savings-by-lever donut, and cost-impact bars when telemetry exists.
      </p>
    </div>

    <div class="prompt-step">
      <div class="prompt-step-number">2</div>
      <div class="prompt-step-icon">▣</div>
      <h3>Enable the master switch</h3>
      <p>
        On <strong>Overview</strong> or <strong>Policy</strong>, turn on <strong>Token optimization</strong>.
        When disabled, lever count reports zero and agent chat uses a higher default tool-result cap unless policy is on.
      </p>
    </div>

    <div class="prompt-step">
      <div class="prompt-step-number">3</div>
      <div class="prompt-step-icon">▤</div>
      <h3>Toggle levers</h3>
      <p>
        Use the <strong>Optimizations</strong> tab or overview lever grid to flip each savings behavior.
        Changes persist immediately via partial <code>PUT</code> updates (no full form required per lever).
      </p>
    </div>

    <div class="prompt-step">
      <div class="prompt-step-number">4</div>
      <div class="prompt-step-icon">✓</div>
      <h3>Set limits &amp; fallback</h3>
      <p>
        On <strong>Policy</strong>, set <code>maxContextTokens</code>, <code>maxOutputTokens</code>,
        <code>toolResultMaxTokens</code>, <code>monthlyBudgetUsd</code>, and <code>fallbackModel</code>,
        then <strong>Save policy</strong>. Fallback should match a model on the <strong>Gateway</strong> allowlist.
      </p>
    </div>

  </div>

  <h2>Dashboard features</h2>

  <div class="prompt-check-grid">
    <div class="prompt-check-column">
      <div>✓ <span>Five tabs: Overview, Optimizations, Model usage, Policy, Insights (<code>?view=</code>)</span></div>
      <div>✓ <span>Windows: 24h / 7d / 30d / 90d (default 30d on the live page)</span></div>
    </div>
    <div class="prompt-check-column">
      <div>✓ <span>Recent optimizations table and per-model usage (requests, tokens in/out, cost, share %)</span></div>
      <div>✓ <span>Insights list with links (for example enable policy when master switch is off)</span></div>
    </div>
    <div class="prompt-check-column">
      <div>✓ <span><strong>Edit policy</strong> header action jumps to the Policy tab</span></div>
      <div>✓ <span>Legacy console: full form with catalog fallback model picker</span></div>
    </div>
  </div>

  <h2>Optimization levers</h2>
  <p class="prompt-section-description">
    Five levers count toward <strong>Active levers</strong> only when the master switch is on.
    Descriptions match the product UI; configure them on <strong>Optimizations</strong>.
  </p>

  <div class="prompt-category-grid">

    <div class="prompt-category-card">
      <span class="category-icon operations">⚙</span>
      <div><strong>summarizeHistory</strong><small>Collapse long threads before they fill context</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon gitops">↗</span>
      <div><strong>trimToolResults</strong><small>Cap verbose MCP payloads before the model</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon drift">⇄</span>
      <div><strong>cacheSystemPrompt</strong><small>Reuse stable system templates across turns</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon finops">$</span>
      <div><strong>compressLogs</strong><small>Shrink pod logs in diagnostic context</small></div>
    </div>

    <div class="prompt-category-card">
      <span class="category-icon governance">⚖</span>
      <div><strong>preferCheaperModel</strong><small>Route to lower-cost models when appropriate</small></div>
    </div>

  </div>

  <h2>Tips for effective policy</h2>
  <div class="prompt-tips">
    <div>• Lower <code>toolResultMaxTokens</code> when agents call log-heavy MCP tools (<code>get_pod_logs</code>, <code>search_logs</code>).</div>
    <div>• Keep <strong>Trim tool results</strong> on if assistants frequently attach large tool JSON to the prompt.</div>
    <div>• Set <code>monthlyBudgetUsd</code> to a realistic cap and review <strong>Model usage</strong> for outliers.</div>
    <div>• Pick a <strong>fallback model</strong> that is cheap but still on the Gateway allowlist (for example <code>gpt-4o-mini</code>).</div>
    <div>• Pair limits here with Gateway RPM and MCP tool allowlists so cost control is layered, not only model-side.</div>
  </div>

  <h2>Defaults &amp; runtime behavior</h2>
  <p class="prompt-section-description">
    New tenants materialize policy with <strong>enabled: true</strong>, <code>maxContextTokens</code> 128000,
    <code>maxOutputTokens</code> 4096, <code>toolResultMaxTokens</code> 2000, all five levers on, and
    <code>preferCheaperModel: true</code>. API validation requires context ≥ 1024 and output / tool-result caps ≥ 128.
    In <strong>agent chat</strong>, when optimization is enabled, MCP tool output is truncated to
    <code>toolResultMaxTokens</code> characters after redaction (default 8000 when policy is off).
    Savings KPIs and optimization events populate only when the backend records usage buckets — the dashboard does not invent metrics.
  </p>

</div>

<nav class="page-navigation cost-page-navigation" aria-label="Documentation navigation">

    <a class="nav-button previous"
       href="{{ '/kaptan/ai/mcp-servers/' | relative_url }}">
       ← MCP Servers
    </a>

    <a class="nav-button next"
       href="{{ '/kaptan/monitoring/overview/' | relative_url }}">
       Monitoring overview →
    </a>

</nav>
