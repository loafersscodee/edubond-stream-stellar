# Testnet Transaction Verification

Test date: 2026-06-05

## Summary

EduBond Stream was deployed and exercised on Stellar testnet with the Stellar CLI using the funded local identity `alice`.

## Deployment

- Network: Stellar testnet
- Source account: GADN2POLAQCQS7P6ZUPQ4VL7OK5ZRLAJNGBV7MHH2GT2OXWWVATEG7G7
- Asset: XLM SAC `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`
- Contract ID: `CB2JW5LOBYAKUD7ODMDWDGMIAASFSAKSTY5CLMJ4HUXRE6YWKRYEVZ2F`
- Deploy transaction: https://stellar.expert/explorer/testnet/tx/345b2e208c3191ecbbe875daeb71fe8e6a56aaba200073bf5855aa3b5a39e725
- Lab contract page: https://lab.stellar.org/r/testnet/contract/CB2JW5LOBYAKUD7ODMDWDGMIAASFSAKSTY5CLMJ4HUXRE6YWKRYEVZ2F

## Transaction Flow Tested

Record ID: `tx-edubond-001`

1. `open_bond` created the payment record with target `1000000`.
   Transaction: https://stellar.expert/explorer/testnet/tx/0b19a7aeafcd3254dc97b77b5cef3229e36aa1a33d85661bfc2ff7f76da183c6
2. `fund_bond` transferred `500000` XLM SAC units from `alice` into the contract.
   Transaction: https://stellar.expert/explorer/testnet/tx/f7af2f2ece27d4549106b36b63869fc5b1062c53f723ada3b9e5f3a488a779c8
3. `record_learning_score` recorded score `94` and status `learning_verified`.
   Transaction: https://stellar.expert/explorer/testnet/tx/458038c8b92039a8fbf6c8cfcf403200514ced5ae0a4a9402aad0bde3dc0dd3c
4. `release_school_payment` released `250000` XLM SAC units from the contract back to `alice`.
   Transaction: https://stellar.expert/explorer/testnet/tx/45968f624319283352dfcf89868716af70822f6b9ccbba40c25396ab39a47f44
5. `total_locked` returned `250000`.
6. `get_record` returned `funded=500000`, `released=250000`, and `status=released`.

## Result

Passed. The contract accepted signed writes, emitted project events, moved testnet XLM SAC through the token interface, and returned the expected final state.
