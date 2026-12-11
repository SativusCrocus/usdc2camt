# Security policy

This project handles sensitive treasury and counterparty information. Report suspected vulnerabilities privately through the repository owner's established contact channel; do not include credentials, private financial records, or exploitable secrets in public issues.

## Safe use

- Use the supplied fixtures only for demonstration. Never fund development wallets.
- Do not commit production tenant configuration, private keys, mTLS material, RPC credentials, SQLite state or generated statements.
- The hardened distribution removes raw private-key CLI arguments. Use a permission-checked key file or stdin for controlled testing; prefer an external signer for production. Environment variables may still be exposed to privileged processes.
- Treat sanctions verdicts and passport generation as technical inputs, not legal determinations.
- Verify dependencies, finality, XSD conformance and downstream payment authorization before deployment.
- An external signer and human review are required for production payment execution.

No independent security audit or production certification is asserted.
