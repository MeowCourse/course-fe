import React from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white overflow-hidden relative">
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

      <div className="mx-auto max-w-7xl px-4 py-6 relative z-10">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">Khu vực quản trị</h1>
        {children}
      </div>
    </div>
  );
}