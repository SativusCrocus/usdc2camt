# v1.0.0 hardening review

Reviewed the revised source distribution on 2026-12-11. This is a static review, not an independent audit or production approval. The source archive is not yet imported into this repository.

| Finding | Source evidence | Remaining work |
| --- | --- | --- |
| CLI key leakage | src/cli.ts: loadSigningKeySecurely; src/mcp.ts: out-of-band resolver | Prefer external signing; environment variables still carry exposure risk |
| Demo sanctions | src/sanctions.ts: explicit opt-in and production rejection | Require signed, authenticated snapshots with mandatory expiry and fail closed on invalid freshness metadata |
| Placeholder contracts | src/types.ts rejects common placeholder patterns; fixture USAT address matches official Ethereum listing | Independently verify all network contracts at deployment; enforce chain selection |
| Two-hop provider | src/sanctions.ts: EVM RPC and HTTP providers; missing provider yields REVIEW_2HOP_PROVIDER_MISSING | Payout staging still marks non-direct review verdicts STAGED_READY_FOR_SIGNERS; gate all non-CLEAR verdicts. Validate HTTP response schema and coverage limits |
| XSD validation | src/validators/xsd.ts invokes xmllint; four supplied schemas compile with lxml | Obtain official ISO schemas and verify provenance, generated documents and receiving-bank constraints; default validation can be disabled |
| Licence | MIT LICENSE and package.json | Preserve third-party schema licensing/provenance |

Official USAT contract listing: https://usat.io/supported-protocols/

Official ISO 20022 archive: https://www.iso20022.org/catalogue-messages/iso-20022-messages-archive

## Verification

- Static source inspection completed.
- All four supplied XSD files compile using lxml.
- Eight Vitest test cases and a CI workflow are present in the supplied archive.
- Local npm ci was blocked by unavailable npm cache/network; the Node build, Vitest tests and generated XML validation were not executed.
- No live funds, signing or financial records were used.

A public development test wallet is used in the test suite; never fund it.
