<p align="center">
  <img src="docs/assets/hero-banner.svg" alt="USDC2CAMT — from stablecoin treasury to reconciled financial statements" width="100%">
</p>

<h1 align="center">USDC2CAMT</h1>

<p align="center">
  <a href="docs/ARCHITECTURE.md"><b>Architecture</b></a> ·
  <a href="#treasury-workspace-preview"><b>Web workspace</b></a> ·
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="docs/HARDENING.md"><b>Hardening review</b></a> ·
  <a href="SECURITY.md"><b>Security</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-22-339933?logo=node.js&amp;logoColor=white" alt="Node.js 22">
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&amp;logoColor=white" alt="TypeScript 5.8">
  <img src="https://img.shields.io/badge/ISO_20022-camt.053%20%2F%20054-0E7490" alt="ISO 20022">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb" alt="MIT licence"></a>
  <img src="https://img.shields.io/badge/status-hardening%20review-64748B" alt="Hardening review">
</p>

> **Publication status:** The documentation, animated architecture and standalone treasury workspace preview are published. The core TypeScript reconciliation engine and dependency lockfile are not yet imported. The preview is not a production reconciliation, compliance or payment service.

<p align="center"><img src="docs/assets/treasury-flow.svg" alt="Animated treasury reconciliation architecture" width="100%"></p>

## Treasury workspace preview

The responsive 2030-inspired browser workspace provides an illustrative treasury, ledger search and direction filters, light/dark themes, sample camt.053/QBO previews, offline illustrative CREATE2 computation and a public balance-only lookup.

```bash
git clone https://github.com/SativusCrocus/usdc2camt.git
cd usdc2camt
node --experimental-strip-types web/server.ts
```

Open http://127.0.0.1:3000 using Node.js 22. No npm install is needed for this standalone preview. Checkout is disabled until server-side entitlement verification exists. Read [workspace capabilities and test results](web/WORKSPACE.md).

## The problem

Self-hosted stablecoin treasuries produce blockchain events rather than traditional bank statements. Finance teams still need invoice attribution, opening and closing balances, fee breakdowns, sanctions review evidence and accounting-system exports.

USDC2CAMT bridges that gap without taking custody of treasury funds. It is an adapter, not a bank, payment processor, compliance certification or guarantee of ERP acceptance.

## Capability map

| Layer | Implementation in the source distribution |
| :--- | :--- |
| Attribution | Deterministic EVM CREATE2 addresses and Solana Pay Base58 references; unmatched inflows enter suspense |
| Chain ingestion | EVM transfer logs in batches of at most 100 blocks; configured token and audit contract filtering |
| Reconciliation | Integer minor units, explicit principal and gas accounting, opening/closing balance invariant |
| Screening | Local address snapshots, explicit demo policy, EVM RPC / HTTP two-hop providers, direct block and review verdicts |
| Reporting | camt.053 v08/v06/v02, camt.054 and QBO/OFX 2.2 serialization; default xmllint validation against bundled XSDs |
| Payout staging | Read-only pain.001 parsing, transfer calldata and Safe/Paymaster staging metadata |
| Passport | Zod-validated legal-person IVMS101-style payload, AOPP/EIP-712 proof and TRP 3.2.1 client |
| Agent interface | MCP server over stdio; local SQLite state for attribution and statement records |

## Architecture

The reconciliation engine operates on the configured token and watched addresses. A provider can supply EVM RPC data or deterministic fixture data. The Solana Pay reference helper is not a full Solana chain watcher.

<p align="center"><img src="docs/assets/payout-flow.svg" alt="Animated payout staging and compliance workflow" width="100%"></p>

The diagram describes staging, not an executed payment. Direct sanctions hits are blocked; a two-hop review verdict requires operator review before any downstream signing. See [architecture and trust boundaries](docs/ARCHITECTURE.md) and the [security policy](SECURITY.md).

## Deterministic example

| Movement | Amount (USD) |
| :--- | ---: |
| Opening balance (OPBD) | 100,000.00 |
| Inbound invoice | +48,500.00 |
| Outbound principal | −12,000.00 |
| Paymaster fee | −0.01 |
| Closing balance (CLBD) | **136,499.99** |

The balance assertion is performed using integer token units rather than floating-point arithmetic:

```text
OPBD + credits − debit principal − gas = CLBD = observed closing balance
```

A mismatch aborts reconciliation. For an offline replay, observed balances come from the fixture provider, not a live chain.

## Quick start

Requires Node.js 22 recommended (package engine: >=18.18), npm, xmllint (libxml2-utils on Ubuntu or libxml2 on macOS), and the complete source distribution. Native SQLite may require build tooling on unsupported platforms.

```bash
npm ci
npm run typecheck
npm run build
npm test
```

### Four-command offline demo

Run from the source directory. These use sample files only; no live wallet funding or real credentials are required.

```bash
node dist/cli.js init --config out/tenant.json --db out/state.sqlite --force
node dist/cli.js deposit-addr --invoice INV-2026-0485 --amount 48500.00 --config out/tenant.json --db out/state.sqlite
node dist/cli.js stage-payout --pain001 fixtures/sample_pain001.xml --config out/tenant.json --sanctions fixtures/sanctions_snapshot.json --allow-demo-sanctions --out out/staged_payout.json
node dist/cli.js close --config out/tenant.json --sanctions fixtures/sanctions_snapshot.json --allow-demo-sanctions --ledger fixtures/demo_period_events.json --dialect camt053v8 --out-xml out/statement.camt053.v08.xml --out-qbo out/statement.qbo --db out/state.sqlite
```

Expected outputs: staged payout JSON, XML bank statement, QBO file and SQLite state. The amounts above describe the supplied fixture; they are not a live verification result.

## CLI surface

| Command | Purpose |
| :--- | :--- |
| `init` | Initialize local configuration and state |
| `deposit-addr` | Compute invoice-specific deposit address/reference |
| `stage-payout` | Parse and stage payment instructions |
| `close` | Reconcile a period and emit statements |
| `passport` | Generate a legal-person compliance passport |
| `mcp` | Start the stdio MCP server |

Use `node dist/cli.js <command> --help` for options.

## Source layout

```text
src/
  attribution.ts       Invoice routing
  watcher.ts           EVM ingestion and balance invariant
  sanctions.ts         Local screening and graph hook
  passport.ts          Identity proof and TRP transport
  pain001.ts           Payout staging
  serializers/         camt XML and QBO/OFX
  validators/          xmllint validation wrapper
schemas/               Bundled XSDs (official equivalence unverified)
  db.ts                Local SQLite state
  cli.ts / mcp.ts      Operator and agent interfaces
fixtures/              Demonstration inputs
tests/                 Vitest coverage
.github/workflows/     CI definition
```

## Operational readiness

- Verify deployed token contracts, CREATE2 factory/init-code and recipient ownership independently before use.
- Replace demo sanctions snapshots with authoritative, current data and configure a real graph provider where required.
- Validate generated XML against the target XSD and importing institution; serializer output is not proof of bank certification.
- Signing keys are loaded through environment variables, permission-checked files or stdin, not raw CLI arguments. Prefer a reviewed external signer for production.
- Keep payment signing, broadcasting and two-hop review outside automated agent authority.
- Confirm chain finality, RPC reliability, token decimals, fee currency and payment routing in integration testing.

MIT licensed — see [LICENSE](LICENSE). See [hardening review](docs/HARDENING.md) for remaining verification requirements.

---

<p align="center"><strong>USDC2CAMT</strong> · Reconciliation before representation.</p>
