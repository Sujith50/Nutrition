"use client";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Target, User, TrendingUp, Home, Shield, Utensils } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/contexts/user-context";

export function Navigation() {
  const pathname = usePathname();
  const { isAdmin } = useUser();

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-semibold text-foreground cursor-pointer">
            NutriTrack
          </h1>
        </div>

        <nav className="flex items-center space-x-2">
          <Link href="/" className="cursor-pointer">
            <Button
              variant={pathname === "/" ? "default" : "ghost"}
              size="sm"
              className="flex items-center space-x-2 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline ">Home</span>
            </Button>
          </Link>

          <Link href="/diet-plan" className="cursor-pointer">
            <Button
              variant={pathname === "/diet-plan" ? "default" : "ghost"}
              size="sm"
              className="flex items-center space-x-2 cursor-pointer"
            >
              <Utensils className="w-4 h-4" />
              <span className="hidden sm:inline">Diet Plan</span>
            </Button>
          </Link>

          <Link href="/progress" className="cursor-pointer">
            <Button
              variant={pathname === "/progress" ? "default" : "ghost"}
              size="sm"
              className="flex items-center space-x-2 cursor-pointer"
            >
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Progress</span>
            </Button>
          </Link>

          <Link href="/profile" className="cursor-pointer">
            <Button
              variant={pathname === "/profile" ? "default" : "ghost"}
              size="sm"
              className="flex items-center space-x-2 cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profile</span>
            </Button>
          </Link>

          {isAdmin && (
            <Link href="/admin" className="cursor-pointer">
              <Button
                variant={pathname.startsWith("/admin") ? "default" : "ghost"}
                size="sm"
                className="flex items-center space-x-2 cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span className="hidden sm:inline">Admin</span>
              </Button>
            </Link>
          )}

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
