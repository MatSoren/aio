import { z } from "zod";

/** The one definition of "the same email": trimmed and lowercased. `EmailSchema` is built on it;
 * anything that writes or looks up `User.email` *without* going through a schema (a seed, a script,
 * an admin task, a job) calls it directly — a row stored as `" Juan@Mail.com"` is unreachable by
 * login, and Postgres' unique index would happily accept it next to `"juan@mail.com"` as a second
 * account. Change the rule here and both paths change with it. */
export const normalizeEmail = (email: string): string => email.trim().toLowerCase();

/** Email as an account identifier: normalized *before* the format check, so
 * `" Juan@Mail.com "` and `"juan@mail.com"` are the same account on register, login and every
 * lookup by email. The backend only ever sees the normalized value (it reads `res.locals.input`),
 * so its `findUnique({ where: { email } })` never has to care about case. Order matters: a format
 * check on the raw string would reject the surrounding spaces before they're stripped. */
export const EmailSchema = z.string().overwrite(normalizeEmail).pipe(z.email());
