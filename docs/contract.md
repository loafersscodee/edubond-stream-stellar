# Contract

EduBond Stream uses a Rust Soroban contract named `EduBondStream`.

## Three-Part Pattern

1. **Struct + impl**: `lib.rs` defines `EduBondStream` and the public contract API.
2. **Storage**: `storage.rs` reads and writes keyed state and extends TTL.
3. **Errors + types**: `errors.rs` and `types.rs` define stable cross-WASM boundaries.

## Public API

- `open_bond`: create a bond record.
- `fund_bond`: transfer testnet asset funding into contract escrow.
- `record_learning_score`: admin/verifier records score and status.
- `release_school_payment`: admin releases verified payment.
- `get_record`: read typed Soroban state.
- `total_locked`: read total locked escrow balance.

## Events

- `created`
- `funded`
- `attested`
- `released`
