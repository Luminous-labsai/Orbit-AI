# Orbit Engine

Orbit Engine is the orchestration layer built on top of the existing Jan-derived engine. It should extend the current provider, agent, MCP, persistence, and context-management code instead of replacing those subsystems.

## Product goals

1. **Route each request to the right model.** Classify requests using lightweight signals such as token estimate, tool use, code presence, requested depth, and conversation history. Route simple work to a fast low-cost model such as GPT-4o-mini or Gemini Flash. Route architecture, planning, research, and difficult reasoning to a stronger model such as Claude Sonnet or DeepSeek-R1. Make the policy visible, configurable, and overridable by the user.
2. **Persist useful memory across chats and providers.** Store user-approved facts locally. Attach only relevant memories to a future request, regardless of the selected provider. Keep provenance, timestamps, confidence, deletion controls, and a clear privacy setting. Never silently persist sensitive content without consent.
3. **Fail over safely.** Classify retryable failures such as timeout, connection reset, 429, and selected 5xx responses. Apply bounded exponential backoff, request idempotency where supported, and a provider fallback chain. Do not duplicate non-idempotent tool calls or hide a provider's final error when all fallbacks fail.
4. **Supervise local tools and MCP.** Reuse the existing agent tools, MCP clients, permission prompts, filesystem grants, and sandboxing. Validate tool arguments, enforce workspace boundaries, preserve cancellation, surface stderr and exit status, and feed structured results back to the model.
5. **Compress context without losing control.** Use budget-aware summarization and compaction before provider limits are reached. Preserve system instructions, tool contracts, user decisions, open tasks, and citations. Report what was compressed and allow the user to inspect or disable it.

## Integration plan

- **Provider layer:** add model capability, cost, latency, context-window, and reliability metadata to the existing provider catalog.
- **Request planner:** add a deterministic planner before inference. The planner emits `model`, `fallbacks`, `memoryQuery`, `contextBudget`, and `reason` so routing is observable and testable.
- **Memory service:** implement a local store behind the existing Rust service boundary. Expose list, search, approve, edit, and delete operations to the UI. Encrypt or use the platform secret store for sensitive values.
- **Retry coordinator:** keep retries outside provider adapters so every provider follows one policy. Record attempts without storing API keys or full prompt contents in logs.
- **Tool supervisor:** connect the planner to the existing agent loop and MCP commands. Require explicit grants for new paths, network targets, and destructive actions.
- **Context manager:** reuse current compaction code, add token-budget tests, and make summaries provider-neutral.

## Boundary decisions

- Provider HTTP access remains configurable because users may connect arbitrary compatible APIs. The UI and provider layer must keep credentials out of logs and must not silently send a request to a fallback that the user has disabled.
- MCP and shell access remain permission-gated. A model may propose an action, but the existing grant, workspace, cancellation, and sandbox checks remain authoritative.
- Archive import is bounded by compressed input size, entry count, and expanded size. TAR symbolic and hard links are rejected; ZIP paths must remain enclosed by the destination folder.
- Capability changes require regression tests for path traversal, symlink escape, destructive tool calls, provider fallback, and cancellation.

## Delivery order

1. Add metadata and planner interfaces with telemetry and unit tests.
2. Add local memory with explicit consent and deletion tests.
3. Add bounded provider fallback and idempotency tests.
4. Harden tool, archive, and capability boundaries.
5. Add context-budget regression tests and UI controls.

## Non-goals

Orbit Engine must not fork the existing provider or agent implementations unnecessarily, bypass user permission prompts, persist secrets in chat history, or make silent destructive changes to local files.
