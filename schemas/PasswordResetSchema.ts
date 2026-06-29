import { z } from "zod";

export const PasswordResetSchema = z
  .object({
    password: z
      .string()
      .min(6, { message: "رمز عبور باید حداقل ۶ کاراکتر باشد!" }),
    confirmPassword: z.string(),
  })
  .refine(
    (values) => {
      return values.password === values.confirmPassword;
    },
    {
      message: "رمز عبور باید مطابقت داشته باشد!",
      path: ["confirmPassword"],
    }
  );

export type PasswordResetSchemaType = z.infer<typeof PasswordResetSchema>;