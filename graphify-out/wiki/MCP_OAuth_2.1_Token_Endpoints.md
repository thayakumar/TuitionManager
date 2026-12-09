# MCP OAuth 2.1 Token Endpoints

> 17 nodes

## Key Concepts

- **http.ts** (11 connections) — `lib/mcp/http.ts`
- **register/route.ts** (10 connections) — `app/api/mcp/oauth/register/route.ts`
- **token/route.ts** (10 connections) — `app/api/mcp/oauth/token/route.ts`
- **revoke/route.ts** (9 connections) — `app/api/mcp/oauth/revoke/route.ts`
- **boundedBody()** (8 connections) — `lib/mcp/http.ts`
- **oauthFailure()** (7 connections) — `lib/mcp/http.ts`
- **revokeOAuth()** (6 connections) — `lib/mcp/auth.ts`
- **POST()** (5 connections) — `app/api/mcp/oauth/register/route.ts`
- **POST()** (5 connections) — `app/api/mcp/oauth/token/route.ts`
- **noStore** (5 connections) — `lib/mcp/http.ts`
- **POST()** (4 connections) — `app/api/mcp/oauth/revoke/route.ts`
- **dynamic** (1 connections) — `app/api/mcp/oauth/register/route.ts`
- **runtime** (1 connections) — `app/api/mcp/oauth/register/route.ts`
- **dynamic** (1 connections) — `app/api/mcp/oauth/revoke/route.ts`
- **runtime** (1 connections) — `app/api/mcp/oauth/revoke/route.ts`
- **dynamic** (1 connections) — `app/api/mcp/oauth/token/route.ts`
- **runtime** (1 connections) — `app/api/mcp/oauth/token/route.ts`

## Relationships

- [Community 78](Community_78.md) (17 shared connections)
- [MCP Streamable HTTP & Discovery](MCP_Streamable_HTTP_&_Discovery.md) (4 shared connections)
- [Community 23](Community_23.md) (1 shared connections)

## Source Files

- `app/api/mcp/oauth/register/route.ts`
- `app/api/mcp/oauth/revoke/route.ts`
- `app/api/mcp/oauth/token/route.ts`
- `lib/mcp/auth.ts`
- `lib/mcp/http.ts`

## Audit Trail

- EXTRACTED: 54 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*