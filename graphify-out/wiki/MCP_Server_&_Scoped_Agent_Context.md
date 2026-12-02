# MCP Server & Scoped Agent Context

> 19 nodes

## Key Concepts

- **server.ts** (22 connections) — `lib/mcp/server.ts`
- **DomainError** (16 connections) — `lib/action-errors.ts`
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
- **.constructor()** (1 connections) — `lib/action-errors.ts`
- **agentPrincipal()** (1 connections) — `lib/agent-context.ts`
- **context** (1 connections) — `lib/agent-context.ts`

## Relationships

- [MCP Auth & OAuth Consent](MCP_Auth_&_OAuth_Consent.md) (9 shared connections)
- [MCP Admin Operation Catalog](MCP_Admin_Operation_Catalog.md) (6 shared connections)
- [MCP Streamable HTTP & Discovery](MCP_Streamable_HTTP_&_Discovery.md) (4 shared connections)
- [MCP OAuth 2.1 Token Endpoints](MCP_OAuth_2.1_Token_Endpoints.md) (3 shared connections)
- [Classroom Scoped Access Guard](Classroom_Scoped_Access_Guard.md) (2 shared connections)
- [Student Diagnostics Engine](Student_Diagnostics_Engine.md) (2 shared connections)
- [Collaborative Document Service & API](Collaborative_Document_Service_&_API.md) (2 shared connections)
- [Family Chat & Notification Feed](Family_Chat_&_Notification_Feed.md) (2 shared connections)
- [Lesson Whiteboard Storage Service](Lesson_Whiteboard_Storage_Service.md) (2 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (2 shared connections)
- [Page Authorization & Schedule Shell](Page_Authorization_&_Schedule_Shell.md) (2 shared connections)
- [MCP Setup Guide & Stdio Bridge](MCP_Setup_Guide_&_Stdio_Bridge.md) (2 shared connections)

## Source Files

- `lib/action-errors.ts`
- `lib/agent-context.ts`
- `lib/mcp/app-html.ts`
- `lib/mcp/auth.ts`
- `lib/mcp/catalog.ts`
- `lib/mcp/server.ts`

## Audit Trail

- EXTRACTED: 72 (99%)
- INFERRED: 1 (1%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*