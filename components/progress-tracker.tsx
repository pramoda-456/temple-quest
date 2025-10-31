"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { getProgressToNextBadge, getAllBadges, getCheckInCount } from "@/lib/badge-utils"
import type { BadgeDefinition } from "@/lib/badge-utils"

export function ProgressTracker() {
  const [checkInCount, setCheckInCount] = useState(0)
  const [badges, setBadges] = useState<BadgeDefinition[]>([])
  const [progress, setProgress] = useState<any>(null)

  useEffect(() => {
    const count = getCheckInCount()
    setCheckInCount(count)

    getAllBadges().then((allBadges) => {
      setBadges(allBadges)
      const progressData = getProgressToNextBadge(count, allBadges)
      setProgress(progressData)
    })
  }, [])

  if (!progress) return null

  return (
    <Card className="p-6 bg-gradient-to-r from-accent/10 to-primary/10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-foreground/70">Total Check-Ins</p>
          <p className="text-3xl font-bold">{checkInCount}</p>
        </div>
        <div className="text-4xl">{progress.currentBadge?.icon || "📍"}</div>
      </div>

      {progress.currentBadge && (
        <p className="text-sm font-semibold mb-4">Current Badge: {progress.currentBadge.name}</p>
      )}

      {!progress.isMaxLevel && progress.nextBadge && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-foreground/70">Next: {progress.nextBadge.name}</label>
            <span className="text-xs font-semibold">
              {checkInCount}/{progress.nextBadge.requiredCheckIns}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-accent to-primary h-full transition-all duration-500"
              style={{ width: `${progress.progress}%` }}
            />
          </div>
        </div>
      )}

      {progress.isMaxLevel && (
        <p className="text-sm text-accent font-semibold text-center">You are a Master Pilgrim! 👑</p>
      )}
    </Card>
  )
}
