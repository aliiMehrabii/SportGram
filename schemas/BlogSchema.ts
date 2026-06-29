import { z } from "zod";

export const BlogSchema = z.object({
  userId: z.string(),
  title: z
    .string()
    .min(10, { message: "عنوان خیلی کوتاه است" })
    .max(150, { message: "عنوان خیلی بلند است، حداکثر ۱۵۰ کاراکتر" }),
  content: z.string(),
  coverImage: z.string().optional(),
  isPublished: z.boolean(),
  tags: z.array(z.string()),
});

export type BlogSchemaType = z.infer<typeof BlogSchema>;