# Architecture and trust boundaries

## Reconciliation

```mermaid
flowchart LR
 A[EVM RPC or offline fixture] --> B[100-block log batches]
 B --> C[Token filtering]
 C --> D[Invoice attribution]
 D --> E[Sanctions screening]
 E --> F[Integer reconciliation]
 F --> G{Balance invariant}
 G -->|Mismatch| H[Abort]
 G -->|Match| I[camt XML and QBO]
 I --> J[Local statement record]
```

Attribution uses deterministic CREATE2 and Solana Pay references; the watcher itself is EVM-oriented. The hardened distribution supports EVM RPC and HTTP graph providers; a missing provider on a triggered check yields a review verdict. Offline replay does not independently attest to an on-chain balance.

## Payout and passport

```mermaid
flowchart TD
 A[pain.001] --> B[Parse and map configured token]
 B --> C[Screen recipient]
 C --> D{Direct sanctions hit}
 D -->|Yes| E[Blocked staging record]
 D -->|No| F[Staged calldata]
 F --> G[External operator review]
 G --> H[External signing and broadcast]
 I[Legal-person data] --> J[IVMS101-style payload]
 J --> K[AOPP EIP-712 proof]
 K --> L[TRP client for regulated edge]
```

External signing and broadcasting are outside the implemented staging flow. Two-hop review status does not block the existing STAGED_READY_FOR_SIGNERS status; an independent operator gate is required for every non-CLEAR verdict. Production mode rejects explicitly labelled demo snapshots, but authenticity and mandatory expiry remain external controls. Treat all fixture addresses, identity values and snapshot entries as demonstration inputs, not current compliance evidence.

## Trust boundaries

| Boundary | Required production control |
|---|---|
| Chain provider | Independently verified network, contracts, finality and balances |
| Local state | Restricted access, backups and integrity checks |
| Screening | Current official data and independent review |
| Signing | External reviewed signer; prefer external signing; raw key CLI arguments removed in hardened distribution |
| TRP endpoint | Verify peer identity, TLS configuration and permitted disclosure |
| Statements | Validate against applicable XSD and receiving institution |
| MCP | Restrict tools and data exposure; require human approval for downstream actions |

The animated SVGs are self-contained and do not fetch external scripts or resources. The diagrams describe component responsibilities, not verified operational performance.
