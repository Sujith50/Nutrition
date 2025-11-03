"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Search, Target, TrendingUp, Apple, Users } from "lucide-react"

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-green-600">NutriTrack</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Take control of your nutrition journey with our comprehensive tracking system. Monitor your meals, track
            your progress, and achieve your health goals with precision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button size="lg" className="px-8 py-3 text-lg">
                Get Started Free
              </Button>
            </Link>
            <Link href="/auth">
              <Button variant="outline" size="lg" className="px-8 py-3 text-lg bg-transparent">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Everything you need to track your nutrition
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Search className="w-10 h-10 text-green-600 mb-2" />
                <CardTitle>Food Database</CardTitle>
                <CardDescription>
                  Search from our comprehensive database of foods with detailed nutritional information
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Apple className="w-10 h-10 text-blue-600 mb-2" />
                <CardTitle>Meal Logging</CardTitle>
                <CardDescription>
                  Easily log your breakfast, lunch, dinner, and snacks with portion control
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <BarChart3 className="w-10 h-10 text-purple-600 mb-2" />
                <CardTitle>Progress Tracking</CardTitle>
                <CardDescription>Visualize your nutrition trends and track your progress over time</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Target className="w-10 h-10 text-red-600 mb-2" />
                <CardTitle>Goal Setting</CardTitle>
                <CardDescription>Set personalized nutrition goals based on your health objectives</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="w-10 h-10 text-orange-600 mb-2" />
                <CardTitle>Analytics</CardTitle>
                <CardDescription>Get insights into your eating patterns and nutritional balance</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-10 h-10 text-teal-600 mb-2" />
                <CardTitle>Personal Profile</CardTitle>
                <CardDescription>
                  Customize your experience with personal health information and preferences
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to start your nutrition journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users who are already tracking their way to better health.
          </p>
          <Link href="/auth">
            <Button size="lg" variant="secondary" className="px-8 py-3 text-lg">
              Start Tracking Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-green-400 mb-2">NutriTrack</h3>
          <p className="text-gray-400">Your comprehensive nutrition tracking companion</p>
        </div>
      </footer>
    </div>
  )
}
