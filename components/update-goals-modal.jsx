"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUser } from "@/contexts/user-context";
import { useAuthStore } from "@/lib/auth-store";

export function UpdateGoalsModal({ isOpen, onClose }) {
  const { user } = useUser();
  const [goal, setGoal] = useState(null);

  const [calories, setCalories] = useState();
  const [protein, setProtein] = useState();
  const [carbs, setCarbs] = useState();
  const [fat, setFat] = useState();
  useEffect(() => {
    if (!user?.id) return; // Wait until user is loaded

    const fetchGoal = async () => {
      const res = await fetch(`/api/nutrition?userId=${user.id}`);
      if (!res.ok) return;
      const data = await res.json();
      setGoal(data);
      setCalories(data?.calories);
      setProtein(data?.protein);
      setCarbs(data?.carbs);
      setFat(data?.fat);
    };

    fetchGoal();
  }, [user]);

  const { updateGoals } = useAuthStore();

  const handleSave = async () => {
    await updateGoals({
      calories: Number(calories),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat),
      userId: user.id,
      id: user?.id,
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Nutrition Goals</DialogTitle>
          <DialogDescription>
            Set your daily nutrition targets
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="calories">Daily Calories</Label>
            <Input
              id="calories"
              type="number"
              value={calories || 1500}
              onChange={(e) => setCalories(e.target.value)}
              placeholder="2000"
            />
          </div>

          <div>
            <Label htmlFor="protein">Protein (g)</Label>
            <Input
              id="protein"
              type="number"
              value={protein || 100}
              onChange={(e) => setProtein(e.target.value)}
              placeholder="150"
            />
          </div>

          <div>
            <Label htmlFor="carbs">Carbs (g)</Label>
            <Input
              id="carbs"
              type="number"
              value={carbs || 100}
              onChange={(e) => setCarbs(e.target.value)}
              placeholder="250"
            />
          </div>

          <div>
            <Label htmlFor="fat">Fat (g)</Label>
            <Input
              id="fat"
              type="number"
              value={fat || 10}
              onChange={(e) => setFat(e.target.value)}
              placeholder="67"
            />
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 bg-transparent cursor-pointer"
            >
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1 cursor-pointer">
              Save Goals
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
