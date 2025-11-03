"use client";

import { useUser } from "@/contexts/user-context";

export async function getUserGoal(userId) {
  const { user } = useUser();
  const res = await fetch(`/api/nutrition?userId=${user.id}`);
  const goal = await res.json();
  return goal;
}
