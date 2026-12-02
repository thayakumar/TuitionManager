# Optimistic Chat Outbox Reconciliation

> 8 nodes

## Key Concepts

- **use-chat-outbox.ts** (8 connections) — `components/use-chat-outbox.ts`
- **useChatOutbox()** (6 connections) — `components/use-chat-outbox.ts`
- **chat-outbox.ts** (6 connections) — `lib/chat-outbox.ts`
- **privateChatBody()** (4 connections) — `lib/chat-outbox.ts`
- **restoreOutbox()** (4 connections) — `lib/chat-outbox.ts`
- **reconcileOutbox()** (3 connections) — `lib/chat-outbox.ts`
- **OutboxItem** (2 connections) — `lib/chat-outbox.ts`
- **OutboxAttachment** (1 connections) — `lib/chat-outbox.ts`

## Relationships

- [Family Chat & Submission Uploader](Family_Chat_&_Submission_Uploader.md) (3 shared connections)
- [Shared UI Button & Routing](Shared_UI_Button_&_Routing.md) (1 shared connections)

## Source Files

- `components/use-chat-outbox.ts`
- `lib/chat-outbox.ts`

## Audit Trail

- EXTRACTED: 19 (100%)
- INFERRED: 0 (0%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*