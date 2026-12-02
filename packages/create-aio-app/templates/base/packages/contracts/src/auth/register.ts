import { z } from "zod";
import { EmailSchema } from "./email";
import { PasswordSchema } from "./password";

export const RegisterBodySchema = z.object({
  email: EmailSchema,
  password: PasswordSchema.min(8, "Password must be at least 8 characters"),
});

export type RegisterBody = z.infer<typeof RegisterBodySchema>;
