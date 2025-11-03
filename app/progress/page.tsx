"use client"

import { Navigation } from "@/components/navigation"
import { ProgressSummary } from "@/components/progress-summary"
import { ProgressCharts } from "@/components/progress-charts"
import { WeightTracker } from "@/components/weight-tracker"
import { useAuthStore } from "@/lib/auth-store"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function ProgressPage() {
  const { user, isAuthenticated } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Loading...</h2>
          <p className="text-muted-foreground">Checking authentication status</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">Progress Tracking</h1>
          <p className="text-muted-foreground mt-2">Monitor your nutrition journey and achievements, {user?.name}</p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-3 space-y-8">
            <ProgressSummary />
            <ProgressCharts />
          </div>
          <div>
            <WeightTracker />
          </div>
        </div>
      </main>
    </div>
  )
}
