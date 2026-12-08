/**
 * Unit tests for PKCE helpers
 */

import { computeCodeChallenge, generatePKCE, PKCE_METHOD_S256 } from '../src/auth/pkce';
import * as sdk from '../src/index';

describe('PKCE helpers', () => {
  describe('computeCodeChallenge', () => {
    it('should match the RFC 7636 Appendix B test vector', () => {
      expect(computeCodeChallenge('dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk')).toBe(
        'E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM'
      );
    });
  });

  describe('generatePKCE', () => {
    it('should return a 43-character unreserved verifier', () => {
      const { codeVerifier } = generatePKCE();

      expect(codeVerifier).toMatch(/^[A-Za-z0-9._~-]{43,128}$/);
      expect(codeVerifier).toHaveLength(43);
    });

    it('should return the S256 challenge of the verifier without padding', () => {
      const pkce = generatePKCE();

      expect(pkce.codeChallenge).toBe(computeCodeChallenge(pkce.codeVerifier));
      expect(pkce.codeChallenge).toMatch(/^[A-Za-z0-9_-]{43}$/);
      expect(pkce.codeChallengeMethod).toBe(PKCE_METHOD_S256);
    });

    it('should return a different verifier on each call', () => {
      expect(generatePKCE().codeVerifier).not.toBe(generatePKCE().codeVerifier);
    });
  });

  it('should be exported from the package root', () => {
    expect(sdk.generatePKCE).toBe(generatePKCE);
    expect(sdk.computeCodeChallenge).toBe(computeCodeChallenge);
    expect(sdk.PKCE_METHOD_S256).toBe('S256');
  });
});
