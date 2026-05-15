# Aegis Vaults | Multi-Signature Smart Wallet 

> Institutional-grade treasury management and Role-Based Access Control (RBAC) for the Stellar/Soroban ecosystem.

[![Built with Soroban](https://img.shields.io/badge/Built_with-Soroban-slate.svg)](https://soroban.stellar.org/)
[![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-ef4444.svg)](https://turbo.build/)

As DAOs, protocols, and institutions onboard to Stellar, they require secure treasury management. **Aegis Vaults** provides a Gnosis Safe-style multi-signature architecture built natively on Soroban.

**Our Unique Spin:** Beyond standard `M of N` multisig thresholds, Aegis integrates **Role-Based Access Control (RBAC) with Daily Spending Limits**. This allows teams to define policies where operational wallets can execute small daily transactions instantly, while massive treasury movements require the full board's cryptographic consensus.


##  Architecture (Monorepo)
* `packages/contracts` (Rust): The core Multi-Sig engine handling proposal, threshold validation, and RBAC execution.
* `packages/sdk` (TypeScript): Wrapper for constructing complex multi-signature XDR envelopes.
* `packages/safe-ui` (Next.js 14): Institutional dashboard for teams to view, sign, and execute pending transactions.

## Quick Start
```bash
rustup target add wasm32-unknown-unknown
npm install
npm run build
npm run dev
```

## Contributing
See CONTRIBUTING.md for workflows, PR templates, and good first issues.