---
trigger: model_decision
description: Use when working on traceability, QR lookup, or public and private VTA workflows.
---

# Traceability and QR Workflows

## Access and lookup

- Keep public lookup responses separate from authenticated operational data. Public screens display fields approved by the backend for publication.
- UI guards help route users and present available actions. The API enforces company scope, assignments, permissions, and state transitions.
- Distinguish cultivation lot, fruit tag, and carton codes in the UI. Show the code status returned by the API, including inactive, canceled, invalid, or missing codes when the workflow defines those states.

## Scanning and confirmation

- Show the current target and pending items while scanning. Typical targets are the carton during packing and the container or trip during loading.
- Surface duplicates and mismatched codes promptly. Use the server-confirmed links and counts after submission. If another operator creates a conflict, refresh the relevant data and explain what needs to be checked.
- During a write, show pending feedback and guard against repeat submission. On timeout, check server state or retry with the same operation ID if the API supports it.
- Keep recoverable input on errors. Offer manual entry when the approved workflow allows it. Use the agreed rules for inspection documents, tag activation, and export confirmation.
