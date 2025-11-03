"use client";

import { Navigation } from "@/components/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, TrendingUp, AlertCircle, Eye } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useUser } from "@/contexts/user-context";

// Mock client data - in a real app, this would come from your database
const mockClients = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    joinDate: "2024-01-15",
    lastActive: "2024-01-20",
    calorieGoal: 1800,
    currentCalories: 1650,
    streak: 12,
    status: "active",
  },
  {
    id: 2,
    name: "Mike Chen",
    email: "mike@example.com",
    joinDate: "2024-01-10",
    lastActive: "2024-01-19",
    calorieGoal: 2200,
    currentCalories: 2450,
    streak: 8,
    status: "over_goal",
  },
  {
    id: 3,
    name: "Emma Davis",
    email: "emma@example.com",
    joinDate: "2024-01-08",
    lastActive: "2024-01-18",
    calorieGoal: 1600,
    currentCalories: 1200,
    streak: 15,
    status: "under_goal",
  },
  {
    id: 4,
    name: "Alex Rodriguez",
    email: "alex@example.com",
    joinDate: "2024-01-05",
    lastActive: "2024-01-20",
    calorieGoal: 2000,
    currentCalories: 1980,
    streak: 20,
    status: "active",
  },
];

export default function AdminDashboard() {
  const { user } = useUser();
  const [goal, setGoal] = useState(null);
  useEffect(() => {
    if (!user?.id) return;
    const fetchGoal = async () => {
      const res = await fetch(`/api/admin`);
      if (!res.ok) return;
      const data = await res.json();
      setGoal(data);
    };

    fetchGoal();
  }, [user]);
  console.log(goal);

  const totalClients = goal?.length;
  const activeClients = mockClients.filter(
    (client) => client.status === "active"
  ).length;
  const clientsOverGoal = mockClients.filter(
    (client) => client.status === "over_goal"
  ).length;
  const clientsUnderGoal = mockClients.filter(
    (client) => client.status === "under_goal"
  ).length;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Admin Dashboard
          </h2>
          <p className="text-muted-foreground">
            Monitor client nutrition tracking and progress
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Clients
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalClients}</div>
              <p className="text-xs text-muted-foreground">+2 from last week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Today
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeClients}</div>
              <p className="text-xs text-muted-foreground">
                On track with goals
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Over Goal</CardTitle>
              <AlertCircle className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-500">
                {clientsOverGoal}
              </div>
              <p className="text-xs text-muted-foreground">Need attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Under Goal</CardTitle>
              <AlertCircle className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-500">
                {clientsUnderGoal}
              </div>
              <p className="text-xs text-muted-foreground">
                May need encouragement
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Client List */}
        <Card>
          <CardHeader>
            <CardTitle>Client Overview</CardTitle>
            <CardDescription>
              Monitor all clients' nutrition tracking and progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {goal?.map((client) => (
                <div
                  key={client.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {client.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">
                        {client.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {client.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {client.currentCalories} /{" "}
                        {client?.goals[0]?.calories || 0}
                        cal
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {client.streak} day streak
                      </p>
                    </div>

                    <Badge
                      variant={
                        client.status === "active"
                          ? "default"
                          : client.status === "over_goal"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {client.status === "active"
                        ? "On Track"
                        : client.status === "over_goal"
                        ? "Over Goal"
                        : "Under Goal"}
                    </Badge>

                    <Link href={`/admin/client/${client.id}`}>
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
