"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";
import { signUp } from "@/modules/user/user.api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

// Validation schema
const registerSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  username: z.string().min(3, "Username phải có ít nhất 3 ký tự").max(20, "Username không được vượt quá 20 ký tự"),
  password: z.string().min(8, "Mật khẩu phải có ít nhất 8 ký tự"),
  firstName: z.string().min(1, "Tên không được để trống"),
  lastName: z.string().min(1, "Họ không được để trống"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      username: "",
      password: "",
      firstName: "",
      lastName: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      setLoading(true);
      setError(null);
      
      await signUp(values);
      
      // Sign-up successful, redirect to login
      alert("Đăng ký thành công! Vui lòng đăng nhập.");
      router.push("/login");
    } catch (err) {
      console.error("Sign up failed:", err);
      const errorMessage = err instanceof Error ? err.message : "Đăng ký thất bại. Vui lòng thử lại.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-white overflow-hidden relative">
      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(-15px); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-25px) translateX(20px); }
        }
        @keyframes pulse-blob {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.15; }
        }
        .animated-blob-1 {
          animation: float1 6s ease-in-out infinite;
        }
        .animated-blob-2 {
          animation: float2 8s ease-in-out infinite;
        }
        .animated-blob-3 {
          animation: float3 7s ease-in-out infinite;
        }
        .pulse-blob {
          animation: pulse-blob 4s ease-in-out infinite;
        }
      `}</style>

      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Blue Blob 1 */}
        <div 
          className="absolute animated-blob-1 rounded-full opacity-30"
          style={{
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, #2D9CDB 0%, transparent 70%)",
            top: "-100px",
            left: "-100px",
          }}
        />
        
        {/* Orange Blob 2 */}
        <div 
          className="absolute animated-blob-2 rounded-full opacity-25"
          style={{
            width: "350px",
            height: "350px",
            background: "radial-gradient(circle, #F57C21 0%, transparent 70%)",
            bottom: "-50px",
            right: "-100px",
          }}
        />
        
        {/* Blue Blob 3 */}
        <div 
          className="absolute animated-blob-3 rounded-full opacity-20"
          style={{
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, #2D9CDB 0%, transparent 70%)",
            top: "50%",
            right: "-80px",
          }}
        />

        {/* Pulsing Accent Blobs */}
        <div 
          className="absolute pulse-blob rounded-full"
          style={{
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, #F57C21 0%, transparent 70%)",
            top: "20%",
            left: "10%",
          }}
        />
      </div>

      {/* Content */}
      <div className="w-full max-w-lg relative z-10">
        <Card className="shadow-2xl border-0 backdrop-blur-sm bg-white rounded-3xl">
          <CardContent className="px-8 py-12">
            {/* Greeting Section */}
            <div className="text-center mb-8">
              <p className="text-gray-400 text-sm font-medium tracking-widest uppercase mb-3">Xin chào</p>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Đăng ký</h1>
              <p className="text-gray-500 text-base">Tạo tài khoản mới của bạn</p>
            </div>

            {/* Form */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-800 font-semibold text-sm block mb-2">Tên</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="John" 
                            className="border-0 rounded-lg h-11 text-base px-4 text-gray-900 font-medium"
                            style={{ backgroundColor: "#E8F3FF", color: "#1F2937" }}
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-800 font-semibold text-sm block mb-2">Họ</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Doe" 
                            className="border-0 rounded-lg h-11 text-base px-4 text-gray-900 font-medium"
                            style={{ backgroundColor: "#E8F3FF", color: "#1F2937" }}
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-800 font-semibold text-sm block mb-2">Email</FormLabel>
                      <FormControl>
                        <Input 
                          type="email" 
                          placeholder="you@example.com" 
                          autoComplete="email"
                          className="border-0 rounded-lg h-11 text-base px-4 text-gray-900 font-medium"
                          style={{ backgroundColor: "#E8F3FF", color: "#1F2937" }}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-800 font-semibold text-sm block mb-2">Tên đăng nhập</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="john_doe" 
                          autoComplete="username"
                          className="border-0 rounded-lg h-11 text-base px-4 text-gray-900 font-medium"
                          style={{ backgroundColor: "#E8F3FF", color: "#1F2937" }}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-800 font-semibold text-sm block mb-2">Mật khẩu</FormLabel>
                      <FormControl>
                        <Input 
                          type="password" 
                          placeholder="••••••••" 
                          autoComplete="new-password"
                          className="border-0 rounded-lg h-11 text-base px-4 text-gray-900 font-medium"
                          style={{ backgroundColor: "#E8F3FF", color: "#1F2937" }}
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {error && (
                  <div className="text-sm text-red-700 bg-red-50 p-4 rounded-lg border border-red-300 font-medium">
                    {error}
                  </div>
                )}

                <Button 
                  type="submit" 
                  disabled={loading} 
                  className="w-full font-semibold text-base py-3 text-white transition-all duration-300 rounded-xl mt-6 hover:shadow-lg"
                  style={{
                    background: loading ? "#2D9CDB" : "#2D9CDB",
                    cursor: loading ? "not-allowed" : "pointer",
                  }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Đang đăng ký...
                    </span>
                  ) : (
                    "Đăng ký"
                  )}
                </Button>
              </form>
            </Form>

            {/* Footer Link */}
            <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm">
              <span className="text-gray-700 font-medium">Đã có tài khoản? </span>
              <Link 
                href="/login" 
                className="font-semibold transition-all duration-200 ml-1"
                style={{ color: "#2D9CDB" }}
                onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
              >
                Đăng nhập
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
