"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Scale } from "lucide-react"
import { useProgressStore } from "@/lib/progress-store"

export function WeightTracker() {
  const [weight, setWeight] = useState("")
  const [notes, setNotes] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const { addWeightEntry, weightHistory, currentWeight } = useProgressStore()

  const handleAddWeight = () => {
    const weightNum = Number.parseFloat(weight)
    if (weightNum > 0) {
      const today = new Date().toISOString().split("T")[0]
      addWeightEntry(today, weightNum, notes.trim() || undefined)
      setWeight("")
      setNotes("")
      setIsAdding(false)
    }
  }

  const recentEntries = weightHistory.slice(-5).reverse()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scale className="h-5 w-5" />
          Weight Tracking
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentWeight && (
          <div className="text-center p-4 bg-muted rounded-lg">
            <p className="text-2xl font-bold">{currentWeight} kg</p>
            <p className="text-sm text-muted-foreground">Current weight</p>
          </div>
        )}

        {!isAdding ? (
          <Button onClick={() => setIsAdding(true)} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Log Weight
          </Button>
        ) : (
          <div className="space-y-4">
            <div>
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input
                id="weight"
                type="number"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="70.5"
              />
            </div>
            <div>
              <Label htmlFor="notes">Notes (optional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="How are you feeling today?"
                rows={2}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsAdding(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleAddWeight} disabled={!weight} className="flex-1">
                Save
              </Button>
            </div>
          </div>
        )}

        {recentEntries.length > 0 && (
          <div>
            <h4 className="font-medium mb-2">Recent Entries</h4>
            <div className="space-y-2">
              {recentEntries.map((entry) => (
                <div key={entry.date} className="flex justify-between items-center p-2 bg-muted rounded text-sm">
                  <div>
                    <div className="font-medium">{entry.weight} kg</div>
                    <div className="text-muted-foreground">{new Date(entry.date).toLocaleDateString()}</div>
                  </div>
                  {entry.notes && <div className="text-muted-foreground text-xs max-w-32 truncate">{entry.notes}</div>}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
