"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Target } from "lucide-react";
import { EditProfileModal } from "@/components/edit-profile-modal";
import { UpdateGoalsModal } from "@/components/update-goals-modal";
import { useAuthStore } from "@/lib/auth-store";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/user-context";

export default function ProfilePage() {
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isUpdateGoalsOpen, setIsUpdateGoalsOpen] = useState(false);
  const { logout } = useAuthStore();
  const { user, setUser } = useUser();
  const router = useRouter();

  const [goal, setGoal] = useState(null);

  useEffect(() => {
    if (!user?.id) return; // Wait until user is loaded

    const fetchGoal = async () => {
      const res = await fetch(`/api/nutrition?userId=${user.id}`);
      if (!res.ok) return;
      const data = await res.json();
      setGoal(data);
    };

    fetchGoal();
  }, [user, isUpdateGoalsOpen]);

  const LogOut = async () => {
    const res = await logout();
    if (res) {
      setUser(null);
      router.push("/auth");
    }
  };
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Profile</h2>
          <p className="text-muted-foreground">
            Manage your account and nutrition goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Personal Information</span>
              </CardTitle>
              <CardDescription>
                Update your basic profile details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <p className="text-muted-foreground">{user?.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <p className="text-muted-foreground">{user?.email}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setIsEditProfileOpen(true)}
                  className="cursor-pointer"
                >
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>Nutrition Goals</span>
              </CardTitle>
              <CardDescription>
                Set your daily nutrition targets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Daily Calories</label>
                  <p className="text-muted-foreground">{goal?.calories} kcal</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Protein Goal</label>
                  <p className="text-muted-foreground">{goal?.protein}g</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setIsUpdateGoalsOpen(true)}
                  className="cursor-pointer"
                >
                  Update Goals
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <div
        className="border border-black dark:**:border-white rounded px-3 py-1 w-fit mx-auto cursor-pointer"
        onClick={() => LogOut()}
      >
        Logout
      </div>
      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        user={user}
      />
      {isUpdateGoalsOpen && (
        <UpdateGoalsModal
          isOpen={isUpdateGoalsOpen}
          onClose={() => setIsUpdateGoalsOpen(false)}
        />
      )}
    </div>
  );
}
