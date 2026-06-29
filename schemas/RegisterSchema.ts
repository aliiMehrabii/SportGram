import { z } from "zod";

export const RegisterSchema = z
  .object({
    name: z
      .string()
      .min(4, { message: "نام باید حداقل ۴ کاراکتر باشد" })
      .max(30, { message: "نام باید حداکثر ۳۰ کاراکتر باشد" }),
    email: z.string().email(),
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

export type RegisterSchemaType = z.infer<typeof RegisterSchema>;