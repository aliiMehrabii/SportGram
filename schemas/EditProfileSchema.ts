import { z } from "zod";

export const EditProfileSchema = z.object({
  name: z
    .string()
    .min(4, { message: "نام باید حداقل ۴ کاراکتر باشد" })
    .max(30, { message: "نام باید حداکثر ۳۰ کاراکتر باشد" }),
  email: z.string().email(),
  bio: z.string().optional(),
  tags: z.array(z.string()),
});

export type EditProfileSchemaType = z.infer<typeof EditProfileSchema>;