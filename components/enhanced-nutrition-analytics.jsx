"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Target, Calendar, Activity, Zap } from "lucide-react";

export function EnhancedNutritionAnalytics() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState(30);

  // Mock user ID - in real app, get from auth context
  const userId = "user_1";

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `/api/analytics?userId=${userId}&days=${timeRange}`
      );
      if (response.ok) {
        const data = await response.json();
        setAnalyticsData(data);
      }
    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading analytics...</div>;
  }

  if (!analyticsData) {
    return <div>No analytics data available</div>;
  }

  const {
    nutritionData,
    weightData,
    averages,
    goalAchievementRate,
    streak,
    userGoals,
  } = analyticsData;

  // Prepare chart data
  const chartData = nutritionData.map((day) => ({
    date: new Date(day.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    ...day,
  }));

  // Macronutrient distribution for pie chart
  const macroData = [
    { name: "Protein", value: averages.protein * 4, color: "#82ca9d" },
    { name: "Carbs", value: averages.carbs * 4, color: "#ffc658" },
    { name: "Fat", value: averages.fat * 9, color: "#ff7300" },
  ];

  const stats = [
    {
      title: "Current Streak",
      value: `${streak} days`,
      icon: Calendar,
      description: "Days with logged meals",
      color: "text-blue-600",
    },
    {
      title: "Goal Achievement",
      value: `${goalAchievementRate}%`,
      icon: Target,
      description: "Nutrition goals met",
      color: "text-green-600",
    },
    {
      title: "Avg Daily Calories",
      value: `${Math.round(averages.calories)}`,
      icon: Zap,
      description: "Average intake",
      color: "text-orange-600",
    },
    {
      title: "Active Days",
      value: `${analyticsData.totalDays}`,
      icon: Activity,
      description: `Out of ${timeRange} days`,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex gap-2">
        {[7, 14, 30, 90].map((days) => (
          <button
            key={days}
            onClick={() => setTimeRange(days)}
            className={`px-3 py-1 rounded text-sm ${
              timeRange === days
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {days}d
          </button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.description}
                  </p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="trends" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="macros">Macros</TabsTrigger>
          <TabsTrigger value="goals">Goals</TabsTrigger>
          <TabsTrigger value="patterns">Patterns</TabsTrigger>
        </TabsList>

        {/* Trends Tab */}
        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Calorie Intake Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="calories"
                    stroke="#8884d8"
                    strokeWidth={2}
                  />
                  {userGoals && (
                    <Line
                      type="monotone"
                      dataKey={() => userGoals.calories}
                      stroke="#ff0000"
                      strokeDasharray="5 5"
                      strokeWidth={1}
                      name="Goal"
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {weightData.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Weight Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart
                    data={weightData.map((w) => ({
                      ...w,
                      date: new Date(w.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      }),
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="weight"
                      stroke="#82ca9d"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Macros Tab */}
        <TabsContent value="macros" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Macronutrient Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={macroData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {macroData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Macronutrient Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="protein"
                      stroke="#82ca9d"
                      strokeWidth={2}
                      name="Protein (g)"
                    />
                    <Line
                      type="monotone"
                      dataKey="carbs"
                      stroke="#ffc658"
                      strokeWidth={2}
                      name="Carbs (g)"
                    />
                    <Line
                      type="monotone"
                      dataKey="fat"
                      stroke="#ff7300"
                      strokeWidth={2}
                      name="Fat (g)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Goals Tab */}
        <TabsContent value="goals">
          {userGoals ? (
            <Card>
              <CardHeader>
                <CardTitle>Goal Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  {[
                    {
                      name: "Calories",
                      current: averages.calories,
                      goal: userGoals.calories,
                      unit: "",
                    },
                    {
                      name: "Protein",
                      current: averages.protein,
                      goal: userGoals.protein,
                      unit: "g",
                    },
                    {
                      name: "Carbs",
                      current: averages.carbs,
                      goal: userGoals.carbs,
                      unit: "g",
                    },
                    {
                      name: "Fat",
                      current: averages.fat,
                      goal: userGoals.fat,
                      unit: "g",
                    },
                  ].map((item) => {
                    const percentage = Math.min(
                      100,
                      (item.current / item.goal) * 100
                    );
                    const status =
                      percentage >= 90 && percentage <= 110
                        ? "good"
                        : percentage > 110
                        ? "over"
                        : "under";

                    return (
                      <div key={item.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{item.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm">
                              {Math.round(item.current)}
                              {item.unit} / {item.goal}
                              {item.unit}
                            </span>
                            <Badge
                              variant={
                                status === "good"
                                  ? "default"
                                  : status === "over"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {status === "good"
                                ? "On Track"
                                : status === "over"
                                ? "Over"
                                : "Under"}
                            </Badge>
                          </div>
                        </div>
                        <Progress
                          value={percentage}
                          className={
                            status === "over" ? "bg-destructive/20" : ""
                          }
                        />
                        <div className="text-xs text-muted-foreground">
                          {Math.round(percentage)}% of goal
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-muted-foreground">
                  No nutrition goals set. Set your goals to track progress.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Patterns Tab */}
        <TabsContent value="patterns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Meal Frequency</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="mealCount" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Average Daily Intake</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      name: "Calories",
                      value: Math.round(averages.calories),
                      unit: "",
                    },
                    {
                      name: "Protein",
                      value: Math.round(averages.protein * 10) / 10,
                      unit: "g",
                    },
                    {
                      name: "Carbs",
                      value: Math.round(averages.carbs * 10) / 10,
                      unit: "g",
                    },
                    {
                      name: "Fat",
                      value: Math.round(averages.fat * 10) / 10,
                      unit: "g",
                    },
                    {
                      name: "Fiber",
                      value: Math.round(averages.fiber * 10) / 10,
                      unit: "g",
                    },
                    {
                      name: "Sodium",
                      value: Math.round(averages.sodium),
                      unit: "mg",
                    },
                  ].map((item) => (
                    <div key={item.name} className="flex justify-between">
                      <span className="text-muted-foreground">{item.name}</span>
                      <span className="font-medium">
                        {item.value}
                        {item.unit}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Consistency Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Active Days</span>
                    <span className="font-medium">
                      {analyticsData.totalDays} / {timeRange}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Consistency Rate
                    </span>
                    <span className="font-medium">
                      {Math.round((analyticsData.totalDays / timeRange) * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Current Streak
                    </span>
                    <span className="font-medium">{streak} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      Goal Achievement
                    </span>
                    <span className="font-medium">{goalAchievementRate}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
