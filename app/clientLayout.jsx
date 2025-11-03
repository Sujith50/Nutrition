"use client";

import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { useEffect } from "react";
import { useAuthStore } from "@/lib/auth-store";
import { Suspense } from "react";
import { useRouter } from "next/navigation";

function AuthInitializer({ children }) {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth");
    }
  }, [isAuthenticated]);

  return <>{children}</>;
}

export default function ClientLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
    >
      <body>
        <Suspense fallback={<div>Loading...</div>}>
          <AuthInitializer>{children}</AuthInitializer>
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
