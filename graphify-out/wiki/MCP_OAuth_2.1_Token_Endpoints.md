# MCP OAuth 2.1 Token Endpoints

> 18 nodes

## Key Concepts

- **OAuthError** (20 connections) — `lib/mcp/auth.ts`
- **http.ts** (11 connections) — `lib/mcp/http.ts`
- **register/route.ts** (10 connections) — `app/api/mcp/oauth/register/route.ts`
- **token/route.ts** (10 connections) — `app/api/mcp/oauth/token/route.ts`
- **revoke/route.ts** (9 connections) — `app/api/mcp/oauth/revoke/route.ts`
- **boundedBody()** (8 connections) — `lib/mcp/http.ts`
- **oauthFailure()** (7 connections) — `lib/mcp/http.ts`
- **POST()** (5 connections) — `app/api/mcp/oauth/register/route.ts`
- **POST()** (5 connections) — `app/api/mcp/oauth/token/route.ts`
- **noStore** (5 connections) — `lib/mcp/http.ts`
- **POST()** (4 connections) — `app/api/mcp/oauth/revoke/route.ts`
- **.constructor()** (1 connections) — `lib/mcp/auth.ts`
- **dynamic** (1 connections) — `app/api/mcp/oauth/register/route.ts`
- **runtime** (1 connections) — `app/api/mcp/oauth/register/route.ts`
- **dynamic** (1 connections) — `app/api/mcp/oauth/revoke/route.ts`
- **runtime** (1 connections) — `app/api/mcp/oauth/revoke/route.ts`
- **dynamic** (1 connections) — `app/api/mcp/oauth/token/route.ts`
- **runtime** (1 connections) — `app/api/mcp/oauth/token/route.ts`

## Relationships

- [Community 78](Community_78.md) (17 shared connections)
- [MCP Streamable HTTP & Discovery](MCP_Streamable_HTTP_&_Discovery.md) (4 shared connections)
- [Community 29](Community_29.md) (3 shared connections)
- [MCP Server & Scoped Agent Context](MCP_Server_&_Scoped_Agent_Context.md) (3 shared connections)

## Source Files

- `app/api/mcp/oauth/register/route.ts`
- `app/api/mcp/oauth/revoke/route.ts`
- `app/api/mcp/oauth/token/route.ts`
- `lib/mcp/auth.ts`
- `lib/mcp/http.ts`

## Audit Trail

- EXTRACTED: 64 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*