# Treasury workspace · 2030 design refresh

Open `web/index.html` in a browser, or run `node --experimental-strip-types web/server.ts` using Node.js 22. The server listens on loopback only. No dependency installation is needed for the preview.

## What works
- Responsive dark/light dashboard and illustrative animated reconciliation pipeline, with reduced-motion support.
- Seven-entry synthetic UI treasury, integer balance calculation, search, direction filters, and sample camt.053 v08/v06 / QBO inspection.
- Local illustrative CREATE2 address computation. Verify actual deployment and init-code hash before funding any address.
- Public RPC point-in-time balance lookup; block-tagged request, timeout and explicit failure state. EURC is restricted to configured Ethereum/Base networks. The selected address is sent to the RPC provider.
- Full demo expansion and explicitly marked demo downloads; no paid entitlement is implied.

## Boundaries
The UI fixture is illustrative and distinct from the core CLI fixture. The public RPC feature does not retrieve transfers, reconcile a period, verify sanctions or run XSD validation. Sample documents are not for accounting import. Checkout is deliberately disabled in both UI and local server until an authenticated entitlement service and verified Stripe webhooks exist. No wallet signing or custody is present. The core TypeScript engine is not connected to this browser preview.

## Verification
Chromium (Playwright) checked initial demo balance, five-row preview, search and direction filtering, theme switching, QBO format, full demo, download naming, invalid CREATE2 input, mocked balance success and failure, demo reset, 390px viewport overflow, and absence of uncaught page exceptions. Actual network RPC, Stripe, core npm tests and external bank import are not certified by these checks.
