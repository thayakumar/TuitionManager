# MCP Server & Scoped Agent Context

> 17 nodes

## Key Concepts

- **server.ts** (22 connections) — `lib/mcp/server.ts`
- **createMcpServer()** (11 connections) — `lib/mcp/server.ts`
- **agent-context.ts** (11 connections) — `lib/agent-context.ts`
- **validatePrincipal()** (6 connections) — `lib/mcp/auth.ts`
- **requireScope()** (5 connections) — `lib/mcp/auth.ts`
- **AgentPrincipal** (4 connections) — `lib/mcp/auth.ts`
- **agentAdminAuthorized()** (4 connections) — `lib/agent-context.ts`
- **withAgentAdmin()** (3 connections) — `lib/agent-context.ts`
- **catalog()** (3 connections) — `lib/mcp/catalog.ts`
- **failure()** (3 connections) — `lib/mcp/server.ts`
- **result()** (2 connections) — `lib/mcp/server.ts`
- **app-html.ts** (2 connections) — `lib/mcp/app-html.ts`
- **MCP_APP_HTML** (2 connections) — `lib/mcp/app-html.ts`
- **operations** (2 connections) — `lib/mcp/catalog.ts`
- **ref_node_async_hooks** (2 connections)
- **agentPrincipal()** (1 connections) — `lib/agent-context.ts`
- **context** (1 connections) — `lib/agent-context.ts`

## Relationships

- [Community 78](Community_78.md) (10 shared connections)
- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (6 shared connections)
- [MCP Streamable HTTP & Discovery](MCP_Streamable_HTTP_&_Discovery.md) (4 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (2 shared connections)
- [Community 98](Community_98.md) (2 shared connections)
- [Community 82](Community_82.md) (1 shared connections)
- [MCP Setup Guide & Stdio Bridge](MCP_Setup_Guide_&_Stdio_Bridge.md) (1 shared connections)
- [Community 87](Community_87.md) (1 shared connections)
- [Classroom Scoped Access Guard](Classroom_Scoped_Access_Guard.md) (1 shared connections)
- [Community 41](Community_41.md) (1 shared connections)
- [Community 116](Community_116.md) (1 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (1 shared connections)

## Source Files

- `lib/agent-context.ts`
- `lib/mcp/app-html.ts`
- `lib/mcp/auth.ts`
- `lib/mcp/catalog.ts`
- `lib/mcp/server.ts`

## Audit Trail

- EXTRACTED: 57 (98%)
- INFERRED: 1 (2%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*