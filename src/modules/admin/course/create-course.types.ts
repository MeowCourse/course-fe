import { z } from 'zod';

export const CreateCourseSchema = z.object({
  title: z.string(),
  description: z.string(),
  duration: z.number(),
  tags: z.array(z.string()),
  isPublic: z.boolean(),
  thumbnailId: z.string(),
  headline: z.string(),
});

export type CreateCourse = z.infer<typeof CreateCourseSchema>;