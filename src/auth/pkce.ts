/**
 * PKCE (Proof Key for Code Exchange, RFC 7636) helpers for the OAuth authorization code flow
 */

import { createHash, randomBytes } from 'crypto';

/**
 * The only PKCE code challenge method Contio accepts.
 */
export const PKCE_METHOD_S256 = 'S256';

/**
 * A PKCE verifier and its S256 challenge.
 */
export interface PKCEPair {
  /** Secret 43-character verifier. Keep it server-side and send it on the token exchange. */
  codeVerifier: string;
  /** BASE64URL(SHA256(codeVerifier)) without padding. Send it on the authorization request. */
  codeChallenge: string;
  /** Always `S256`. */
  codeChallengeMethod: typeof PKCE_METHOD_S256;
}

/**
 * Compute the S256 code challenge for a PKCE code verifier.
 *
 * @param codeVerifier - The code verifier (43-128 unreserved characters)
 * @returns The base64url-encoded SHA-256 hash of the verifier, without padding
 *
 * @example
 * ```typescript
 * const challenge = computeCodeChallenge(verifier);
 * ```
 */
export function computeCodeChallenge(codeVerifier: string): string {
  return createHash('sha256').update(codeVerifier).digest('base64url');
}

/**
 * Generate a random PKCE code verifier and its S256 challenge.
 *
 * Store `codeVerifier` server-side (for example in the user's session) before redirecting
 * to the authorization URL, and pass it to `exchangeCodeForToken` in the callback.
 * A code issued with a challenge can only be redeemed with the matching verifier.
 *
 * @returns A new verifier, its challenge, and the `S256` method
 *
 * @example
 * ```typescript
 * const pkce = generatePKCE();
 * req.session.codeVerifier = pkce.codeVerifier;
 * const url = oauth.getAuthorizationUrl(state, { codeChallenge: pkce.codeChallenge });
 * ```
 */
export function generatePKCE(): PKCEPair {
  const codeVerifier = randomBytes(32).toString('base64url');
  return {
    codeVerifier,
    codeChallenge: computeCodeChallenge(codeVerifier),
    codeChallengeMethod: PKCE_METHOD_S256,
  };
}
