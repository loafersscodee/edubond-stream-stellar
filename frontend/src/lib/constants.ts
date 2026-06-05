export const PROJECT = {
  "id": 6,
  "name": "EduBond Stream",
  "slug": "06-education-outcome-bonds",
  "shortName": "EduBond",
  "audience": "Schools, donors, investors, LGUs, and education administrators",
  "mission": "Outcome bond funding that releases school payments when student learning targets improve.",
  "stat": "School payouts follow learning progress",
  "metric": "Learning outcome score",
  "action": "Outcome bond escrow",
  "contractAction": "Fund education outcome bond",
  "visual": "School bond dashboard with progress rails, sponsor funding lanes, and learning-score release gates.",
  "palette": [
    "#1e1b4b",
    "#7c3aed",
    "#10b981",
    "#faf5ff"
  ],
  "pattern": "edubond-stream"
} as const;

export const PAYMENT_ARCHITECTURE = {
  "recordName": "bond",
  "contract": "EduBondStream",
  "createAction": "open_bond",
  "depositAction": "fund_bond",
  "attestAction": "record_learning_score",
  "releaseAction": "release_school_payment",
  "approach": "Outcome bond escrow: sponsors fund a school bond, learning progress is attested, and release payments flow when the outcome score reaches the agreed milestone.",
  "rustUse": "Rust powers the Soroban education bond contract with typed bond records, sponsor balances, score attestations, and school payment events.",
  "integration": "Blend Protocol",
  "integrationUse": "Blend is the documented future liquidity path for idle bond funding, with risk controls required before any yield routing is activated."
} as const;

export const API_URL = import.meta.env.VITE_API_URL || "";
export const STELLAR_NETWORK = import.meta.env.VITE_STELLAR_NETWORK || "stellar:testnet";
export const CONTRACT_ID = import.meta.env.VITE_CONTRACT_ID || "YOUR_CONTRACT_ID";
