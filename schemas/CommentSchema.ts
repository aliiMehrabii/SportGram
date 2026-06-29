import { z } from "zod";

export const CommentSchema = z.object({
  content: z
    .string()
    .min(4, { message: "نظر خیلی کوتاه است" })
    .max(500, { message: "نظر شما خیلی بلند است، حداکثر ۵۰۰ کاراکتر" }),
});

export type CommentSchemaType = z.infer<typeof CommentSchema>;