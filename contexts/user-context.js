"use client";

import { useAuthStore } from "@/lib/auth-store";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext(undefined);

export function UserProvider({ children }) {
  const { user: authUser, isAuthenticated, isLoading } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false); // 👈 Prevent hydration mismatch

  const publicRoutes = ["/auth"];
  const isPublicRoute = publicRoutes.includes(pathname);

  // wait until client-side mount before running logic
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || isLoading) return;

    if (!isAuthenticated || !authUser) {
      if (!isPublicRoute) {
        router.replace("/auth");
      }
      setUser(null);
      return;
    }

    if (isPublicRoute) {
      router.replace("/");
      return;
    }

    setUser(authUser);
  }, [
    authUser,
    isAuthenticated,
    isLoading,
    pathname,
    isPublicRoute,
    router,
    mounted,
  ]);

  const isAdmin = user?.role === "ADMIN";

  // 👇 Don’t render anything until after mount to ensure HTML matches
  if (!mounted) {
    return null;
  }

  return (
    <UserContext.Provider value={{ user, setUser, isAdmin }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
