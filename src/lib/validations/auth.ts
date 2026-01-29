import { z } from "zod";

// Login form schema
export const loginSchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
  password: z.string().min(3, { message: "Mật khẩu tối thiểu 3 ký tự" }),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

