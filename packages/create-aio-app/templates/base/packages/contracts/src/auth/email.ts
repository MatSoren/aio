import { z } from "zod";

/** The one definition of "the same email": trimmed and lowercased. `EmailSchema` applies it to
 * every request body; anything that writes or looks up `User.email` *without* going through a
 * schema (a seed, a script, an admin task, a job) calls this directly — a row stored as
 * `" Juan@Mail.com"` is unreachable by login, and Postgres' unique index would happily accept it
 * next to `"juan@mail.com"` as a second account. */
export const normalizeEmail = (email: string): string => email.trim().toLowerCase();

/** Email as an account identifier: normalized *before* the format check, so
 * `" Juan@Mail.com "` and `"juan@mail.com"` are the same account on register, login and every
 * lookup by email. The backend only ever sees the normalized value (it reads `res.locals.input`),
 * so its `findUnique({ where: { email } })` never has to care about case. Order matters:
 * `z.email().trim()` would run the format check on the untrimmed string and reject it. */
export const EmailSchema = z.string().trim().toLowerCase().pipe(z.email());
