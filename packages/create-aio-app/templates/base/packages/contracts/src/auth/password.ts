import { z } from "zod";

/** A password with leading/trailing whitespace stripped — and nothing else: case and inner spaces
 * are part of the secret. Trimming forgives the classic copy-paste/autofill trailing space, and
 * since register and login both build on this schema, the hash is always computed over the same
 * string that login later compares against. Length rules are chained on top (`.min(8)` for
 * register, `.min(1)` for login) and run on the trimmed value, so `"   "` is not a password.
 * Any future change/reset-password body must build on this too, or a password set there with a
 * trailing space could never be used to log in. */
export const PasswordSchema = z.string().trim();

/** Same rule for code paths that don't go through a schema (a seed creating an admin user, say). */
export const normalizePassword = (password: string): string => password.trim();
