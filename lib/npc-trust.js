// Canonical NPC rapport domain. Reject invalid inputs rather than silently clamping.
export function isValidNpcTrustScore(value) {
  if (typeof value !== "number" && (typeof value !== "string" || value.trim() === "")) return false;
  const score = Number(value);
  return Number.isInteger(score) && score >= -5 && score <= 5;
}
export const NPC_TRUST_SCORE_ERROR = "trust_score must be an integer from -5 through 5.";
