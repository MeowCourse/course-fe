import { z } from 'zod';

export const CreateCourseSchema = z.object({
  title: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  isPublic: z.boolean(),
  thumbnailId: z.string().optional(),
  headline: z.string(),
});

export type CreateCourse = z.infer<typeof CreateCourseSchema>;