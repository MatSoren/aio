import { z } from "zod";
import { EmailSchema } from "./email";
import { PasswordSchema } from "./password";

export const LoginBodySchema = z.object({
  email: EmailSchema,
  password: PasswordSchema.min(1, "Password is required"),
});

export type LoginBody = z.infer<typeof LoginBodySchema>;
