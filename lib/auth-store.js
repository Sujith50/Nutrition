import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      goal: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });

          if (!response.ok) {
            const data = await response.json();
            set({ error: data.error || "Login failed", isLoading: false });
            return false;
          }

          const data = await response.json();
          set({ user: data.user, isAuthenticated: true, isLoading: false });
          return true;
        } catch (error) {
          console.error("[v0] Login error:", error);
          set({ error: "Login failed", isLoading: false });
          return false;
        }
      },

      signup: async (email, password, name) => {
        set({ isLoading: true, error: null });
        try {
          const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, name }),
          });

          if (!response.ok) {
            const data = await response.json();
            set({ error: data.error || "Signup failed", isLoading: false });
            return false;
          }

          const data = await response.json();
          set({ user: data.user, isAuthenticated: true, isLoading: false });
          return true;
        } catch (error) {
          console.error("[v0] Signup error:", error);
          set({ error: "Signup failed", isLoading: false });
          return false;
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null });
        return true;
      },

      updateProfile: async (updates) => {
        const { user } = get();
        if (user) {
          try {
            const response = await fetch(`/api/users/${user.id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(updates),
            });

            if (response.ok) {
              const updatedUser = await response.json();
              set({ user: updatedUser });
              return true;
            }
            return false;
          } catch (error) {
            console.error("[v0] Update profile error:", error);
            return false;
          }
        }
        return false;
      },
      updateGoals: async (updates) => {
        const { user } = get();

        if (user) {
          try {
            const response = await fetch(`/api/nutrition`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(updates),
            });

            if (response.ok) {
              const updatedGoal = await response.json();
              set({ goal: updatedGoal });
              return true;
            }
            return false;
          } catch (error) {
            console.error("[v0] Update profile error:", error);
            return false;
          }
        }
        return false;
      },
      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
