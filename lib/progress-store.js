"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

const DEFAULT_GOALS = {
  calories: 2000,
  protein: 150,
  carbs: 250,
  fat: 67,
  fiber: 25,
  sodium: 2300,
}

export const useProgressStore = create()(
  persist(
    (set, get) => ({
      dailyProgress: {},
      weightHistory: [],
      userGoals: DEFAULT_GOALS,
      currentWeight: undefined,

      saveDailyProgress: (date, nutrition) => {
        const { userGoals } = get()
        const goalsMet = {
          calories: nutrition.calories >= userGoals.calories * 0.9 && nutrition.calories <= userGoals.calories * 1.1,
          protein: nutrition.protein >= userGoals.protein * 0.9,
          carbs: nutrition.carbs >= userGoals.carbs * 0.8 && nutrition.carbs <= userGoals.carbs * 1.2,
          fat: nutrition.fat >= userGoals.fat * 0.8 && nutrition.fat <= userGoals.fat * 1.2,
          fiber: nutrition.fiber >= userGoals.fiber * 0.8,
        }

        set((state) => ({
          dailyProgress: {
            ...state.dailyProgress,
            [date]: {
              date,
              nutrition,
              goalsMet,
              ...state.dailyProgress[date], // Preserve existing notes/weight
            },
          },
        }))
      },

      addWeightEntry: (date, weight, notes) => {
        set((state) => ({
          weightHistory: [...state.weightHistory.filter((entry) => entry.date !== date), { date, weight, notes }].sort(
            (a, b) => a.date.localeCompare(b.date),
          ),
          currentWeight: weight,
        }))
      },

      updateUserGoals: (goals) => {
        set((state) => ({
          userGoals: { ...state.userGoals, ...goals },
        }))
      },

      setCurrentWeight: (weight) => {
        set({ currentWeight: weight })
      },

      getProgressForDateRange: (startDate, endDate) => {
        const { dailyProgress } = get()
        return Object.values(dailyProgress)
          .filter((progress) => progress.date >= startDate && progress.date <= endDate)
          .sort((a, b) => a.date.localeCompare(b.date))
      },

      getWeightForDateRange: (startDate, endDate) => {
        const { weightHistory } = get()
        return weightHistory
          .filter((entry) => entry.date >= startDate && entry.date <= endDate)
          .sort((a, b) => a.date.localeCompare(b.date))
      },

      getWeeklyAverage: (date) => {
        const startDate = new Date(date)
        startDate.setDate(startDate.getDate() - 6)
        const endDate = date

        const progress = get().getProgressForDateRange(startDate.toISOString().split("T")[0], endDate)

        if (progress.length === 0) return null

        const totals = progress.reduce(
          (acc, day) => ({
            calories: acc.calories + day.nutrition.calories,
            protein: acc.protein + day.nutrition.protein,
            carbs: acc.carbs + day.nutrition.carbs,
            fat: acc.fat + day.nutrition.fat,
            fiber: acc.fiber + day.nutrition.fiber,
            sugar: acc.sugar + day.nutrition.sugar,
            sodium: acc.sodium + day.nutrition.sodium,
          }),
          { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sugar: 0, sodium: 0 },
        )

        const count = progress.length
        return {
          calories: Math.round(totals.calories / count),
          protein: Math.round((totals.protein / count) * 10) / 10,
          carbs: Math.round((totals.carbs / count) * 10) / 10,
          fat: Math.round((totals.fat / count) * 10) / 10,
          fiber: Math.round((totals.fiber / count) * 10) / 10,
          sugar: Math.round((totals.sugar / count) * 10) / 10,
          sodium: Math.round(totals.sodium / count),
          servingSize: "Weekly Average",
          servingWeight: 0,
        }
      },

      getStreakCount: () => {
        const { dailyProgress } = get()
        const today = new Date()
        let streak = 0
        const currentDate = new Date(today)

        while (true) {
          const dateStr = currentDate.toISOString().split("T")[0]
          const progress = dailyProgress[dateStr]

          if (!progress || progress.nutrition.calories === 0) {
            break
          }

          streak++
          currentDate.setDate(currentDate.getDate() - 1)
        }

        return streak
      },

      getGoalAchievementRate: (days) => {
        const { dailyProgress } = get()
        const endDate = new Date().toISOString().split("T")[0]
        const startDate = new Date()
        startDate.setDate(startDate.getDate() - days + 1)

        const progress = get().getProgressForDateRange(startDate.toISOString().split("T")[0], endDate)

        if (progress.length === 0) return 0

        const totalGoalsMet = progress.reduce((acc, day) => {
          const goalsMet = Object.values(day.goalsMet).filter(Boolean).length
          return acc + goalsMet
        }, 0)

        const totalPossibleGoals = progress.length * 5 // 5 nutrition goals per day
        return Math.round((totalGoalsMet / totalPossibleGoals) * 100)
      },
    }),
    {
      name: "progress-storage",
    },
  ),
)
