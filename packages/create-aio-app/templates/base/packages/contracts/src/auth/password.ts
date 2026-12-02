import { z } from "zod";

/** bcrypt only reads the first 72 *bytes* of its input (see `hashPassword` in the backend's
 * auth.service.ts) — past that, two different passwords hash the same. */
export const PASSWORD_MAX_BYTES = 72;

/** The one definition of "the same password": leading/trailing whitespace stripped, and nothing
 * else — case and inner spaces are part of the secret. `PasswordSchema` is built on it; a seed or
 * script that hashes a password without going through a schema calls it directly. */
export const normalizePassword = (password: string): string => password.trim();

/** Trimming forgives the classic copy-paste/autofill trailing space, and since register and login
 * both build on this schema, the hash is always computed over the same string that login later
 * compares against. Length rules are chained on top (`.min(8)` for register, `.min(1)` for login)
 * and run on the trimmed value, so `"   "` is not a password. The byte cap is in the shared schema
 * (not just register) on purpose: with only stored passwords capped, a longer login attempt whose
 * first 72 bytes match would still pass bcrypt's compare. It counts UTF-8 bytes, not characters —
 * `.max(72)` would let 72 multibyte characters through. Any future change/reset-password body must
 * build on this too, or a password set there could never be used to log in. */
export const PasswordSchema = z
  .string()
  .overwrite(normalizePassword)
  .refine((password) => new TextEncoder().encode(password).length <= PASSWORD_MAX_BYTES, {
    message: `Password must be at most ${PASSWORD_MAX_BYTES} bytes`,
  });
