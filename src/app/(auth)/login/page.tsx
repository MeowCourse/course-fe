"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { login, selectAuth } from "@/modules/auth/auth.slice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading, error, token } = useAppSelector(selectAuth);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  useEffect(() => {
    if (token) {
      // Save token and redirect
      localStorage.setItem("accessToken", token);
      router.replace("/");
    }
  }, [token, router]);

  const onSubmit = async (values: LoginFormValues) => {
    await dispatch(login(values));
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
        <Card className="shadow-2xl border-0 backdrop-blur-sm bg-white rounded-3xl w-full max-w-lg">
          <CardContent className="px-8 py-12">
            {/* Greeting Section */}
            <div className="text-center mb-8">
              <p className="text-gray-400 text-sm font-medium tracking-widest uppercase mb-3">Xin chào</p>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Đăng nhập</h1>
            </div>

            {/* Google Login Button
            <button 
              className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 rounded-xl py-3 mb-6 font-medium text-gray-700 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50"
              style={{ borderColor: "#E5E7EB" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <text x="0" y="20" fontSize="24" fill="#2D9CDB">G</text>
              </svg>
              Tiếp tục với Google
            </button> */}

            {/* Divider
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-gray-400 text-sm font-medium tracking-widest uppercase">Hoặc</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div> */}

            {/* Form */}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-800 font-semibold text-sm block mb-2">Email</FormLabel>
                      <FormControl>
                        <Input 
                          type="email" 
                          placeholder="vinh@test.com" 
                          autoComplete="email"
                          className="border-0 rounded-lg h-12 text-base px-4 transition-all duration-200 text-gray-900 font-medium"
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
                          autoComplete="current-password"
                          className="border-0 rounded-lg h-12 text-base px-4 transition-all duration-200 text-gray-900 font-medium"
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
                      Đang đăng nhập...
                    </span>
                  ) : (
                    "Đăng nhập"
                  )}
                </Button>
              </form>
            </Form>

            {/* Footer Links */}
            <div className="border-t border-gray-200 mt-8 pt-6 flex items-center justify-between text-sm">
              <Link 
                href="/register" 
                className="font-medium transition-all duration-200"
                style={{ color: "#2D9CDB" }}
                onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
              >
                Chưa có tài khoản? <span style={{ color: "#2D9CDB" }} className="font-semibold">Đăng ký ngay</span>
              </Link>
              {/* <Link 
                href="/forgot-password" 
                className="font-medium transition-all duration-200"
                style={{ color: "#2D9CDB" }}
                onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
                onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
              >
                Quên mật khẩu?
              </Link> */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}