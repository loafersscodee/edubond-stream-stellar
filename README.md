# EduBond Stream

Outcome bond funding that releases school payments when student learning targets improve.

Former project name: Education Outcome Bonds

## Problem
Education grants and bond-style programs can be hard to reconcile when funding, milestones, and learning progress are tracked separately. EduBond Stream ties school funding to transparent outcome milestones and auditable releases.

## How It Works
Outcome bond escrow: sponsors fund a school bond, learning progress is attested, and release payments flow when the outcome score reaches the agreed milestone.

The core flow is:

1. Connect a Freighter wallet on Stellar testnet.
2. Create a bond record in the Soroban contract.
3. Fund the record with XLM or USDC-equivalent testnet assets.
4. Attest the project-specific metric.
5. Release payment after the milestone is verified.

## How It Uses Stellar

Stellar is core to the product:

- **Stellar testnet** is the default network.
- **Freighter wallet** gives users self-custodial signing.
- **Soroban Rust smart contract** manages the bond payment state.
- **Stellar assets / SAC-ready config** support low-cost settlement.
- **Soroban RPC** handles contract calls, simulation, submission, and finality polling.
- **x402-style payment quote route** keeps machine-readable payment requirements available for agents.
- **Blend Protocol**: Blend is the documented future liquidity path for idle bond funding, with risk controls required before any yield routing is activated.

## Smart Contract Design

The Soroban contract follows the required three-part pattern:

- contract/src/lib.rs: contract struct plus public #[contractimpl] API.
- contract/src/storage.rs: keyed storage and TTL extension.
- contract/src/types.rs and contract/src/errors.rs: #[contracttype] state and #[contracterror] failures.

Project-specific Rust API:

- open_bond(id, owner, target)
- fund_bond(id, from, amount)
- record_learning_score(id, score, status)
- release_school_payment(id, to, amount)
- get_record(id)
- total_locked()

## Track
Track 3 DeFi, Stablecoins & Real-World Assets

## Tech Stack

- Frontend: React + Vite + TypeScript
- Backend: Express + TypeScript
- Database: Prisma + SQLite
- Smart contract: Rust + Soroban SDK
- Stellar SDK: @stellar/stellar-sdk
- Wallet: Freighter via @stellar/freighter-api
- Network: Stellar testnet
- Ecosystem path: Blend Protocol

## Rust Tech Stack

Rust powers the Soroban education bond contract with typed bond records, sponsor balances, score attestations, and school payment events.

Rust modules:

- lib.rs: public API and domain flow.
- storage.rs: instance/persistent storage and TTL handling.
- types.rs: typed records crossing the WASM boundary.
- errors.rs: deterministic contract failures.
- events.rs: indexable contract events.

## Setup & Run

```bash
git clone https://github.com/loafersscodee/edubond-stream.git
cd edubond-stream
npm install
npm run db:generate
npm --workspace backend run db:migrate
npm run db:seed
npm run dev
```

## Contract

```bash
cd contract
make test
make build
```

## StellarX Dev Setup

Read:

- docs/dev-setup.md
- docs/stellar-fullstack-cheatsheet.md
- docs/security.md
- docs/demo-motion.md

## Network Details

- Network: Stellar testnet
- RPC URL: https://soroban-testnet.stellar.org
- Horizon URL: https://horizon-testnet.stellar.org
- USDC SAC: CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA
- XLM SAC: CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC
- Contract ID: CB2JW5LOBYAKUD7ODMDWDGMIAASFSAKSTY5CLMJ4HUXRE6YWKRYEVZ2F

## Originality & Disclosure

This is original StellarX Philippines hackathon work. It uses open-source Stellar SDKs, Soroban Rust SDK, AI-assisted development, the Stellar fullstack cheatsheet, and the disclosed Blend Protocol integration path. It is not a copied team project or barely modified template.

## Team

- Loafers - @loafersscodee

## License

MIT
