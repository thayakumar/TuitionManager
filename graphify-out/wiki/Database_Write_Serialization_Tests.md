# Database Write Serialization Tests

> 22 nodes

## Key Concepts

- **ref_node_fs** (28 connections)
- **ref_node_os** (19 connections)
- **files-stress.test.cjs** (16 connections) — `tests/files-stress.test.cjs`
- **db-serialization.test.cjs** (14 connections) — `tests/db-serialization.test.cjs`
- **build-mcp-app.mjs** (4 connections) — `scripts/build-mcp-app.mjs`
- **loader()** (2 connections) — `tests/files-stress.test.cjs`
- **Module** (2 connections) — `tests/files-stress.test.cjs`
- **script** (1 connections) — `scripts/build-mcp-app.mjs`
- **assert** (1 connections) — `tests/db-serialization.test.cjs`
- **fs** (1 connections) — `tests/db-serialization.test.cjs`
- **Module** (1 connections) — `tests/db-serialization.test.cjs`
- **os** (1 connections) — `tests/db-serialization.test.cjs`
- **path** (1 connections) — `tests/db-serialization.test.cjs`
- **test** (1 connections) — `tests/db-serialization.test.cjs`
- **ts** (1 connections) — `tests/db-serialization.test.cjs`
- **assert** (1 connections) — `tests/files-stress.test.cjs`
- **fs** (1 connections) — `tests/files-stress.test.cjs`
- **os** (1 connections) — `tests/files-stress.test.cjs`
- **path** (1 connections) — `tests/files-stress.test.cjs`
- **root** (1 connections) — `tests/files-stress.test.cjs`
- **test** (1 connections) — `tests/files-stress.test.cjs`
- **ts** (1 connections) — `tests/files-stress.test.cjs`

## Relationships

- [Audit Regression Test Suite](Audit_Regression_Test_Suite.md) (5 shared connections)
- [Community 66](Community_66.md) (3 shared connections)
- [HTTP Input Validation Stress Tests](HTTP_Input_Validation_Stress_Tests.md) (3 shared connections)
- [Meeting Note Save Queue Tests](Meeting_Note_Save_Queue_Tests.md) (3 shared connections)
- [Community 106](Community_106.md) (3 shared connections)
- [Teacher Guide A4 PDF Generator](Teacher_Guide_A4_PDF_Generator.md) (2 shared connections)
- [Core Business Logic Tests](Core_Business_Logic_Tests.md) (2 shared connections)
- [Admin Dashboard Metrics Tests](Admin_Dashboard_Metrics_Tests.md) (2 shared connections)
- [Student Diagnostics Test Suite](Student_Diagnostics_Test_Suite.md) (2 shared connections)
- [Family Chat Integration Tests](Family_Chat_Integration_Tests.md) (2 shared connections)
- [Monthly Draft Invoice Tests](Monthly_Draft_Invoice_Tests.md) (2 shared connections)
- [PDF & File Handling Tests](PDF_&_File_Handling_Tests.md) (2 shared connections)

## Source Files

- `scripts/build-mcp-app.mjs`
- `tests/db-serialization.test.cjs`
- `tests/files-stress.test.cjs`

## Audit Trail

- EXTRACTED: 76 (99%)
- INFERRED: 1 (1%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*