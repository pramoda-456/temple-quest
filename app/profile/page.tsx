"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ProgressTracker } from "@/components/progress-tracker"
import { BadgeDisplay } from "@/components/badge-display"
import { getAllBadges, getCheckInsPerTemple } from "@/lib/badge-utils"
import type { BadgeDefinition } from "@/lib/badge-utils"
import type { Temple } from "@/types"

export default function ProfilePage() {
  const [checkInCount, setCheckInCount] = useState(0)
  const [badges, setBadges] = useState<BadgeDefinition[]>([])
  const [unlockedBadgeIds, setUnlockedBadgeIds] = useState<number[]>([])
  const [checkIns, setCheckIns] = useState<any[]>([])
  const [temples, setTemples] = useState<Record<number, Temple>>({})
  const [checkInsPerTemple, setCheckInsPerTemple] = useState<Record<number, number>>({})

  useEffect(() => {
    const loadData = async () => {
      // Load check-ins
      const storedCheckIns = JSON.parse(localStorage.getItem("checkIns") || "[]")
      setCheckIns(storedCheckIns)
      setCheckInCount(storedCheckIns.length)

      // Load badges
      const storedBadges = JSON.parse(localStorage.getItem("badges") || "[]")
      setUnlockedBadgeIds(storedBadges.map((b: any) => b.id))

      const allBadges = await getAllBadges()
      setBadges(allBadges)

      // Load temples
      const templesResponse = await fetch("/temples.json")
      const templesData = await templesResponse.json()
      const templeMap: Record<number, Temple> = {}
      templesData.temples.forEach((temple: Temple) => {
        templeMap[temple.id] = temple
      })
      setTemples(templeMap)

      // Calculate check-ins per temple
      const perTemple = getCheckInsPerTemple()
      setCheckInsPerTemple(perTemple)
    }

    loadData()
  }, [])

  const uniqueTemples = Object.keys(checkInsPerTemple).length

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="inline-block mb-4 opacity-75 hover:opacity-100">
            ← Home
          </Link>
          <h1 className="text-4xl font-bold mb-2">My Quest Profile</h1>
          <p className="text-lg opacity-90">Track your spiritual journey and achievements</p>
        </div>
      </header>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Stats Cards */}
          <Card className="p-6 text-center">
            <div className="text-4xl mb-2">📍</div>
            <p className="text-sm text-foreground/70 mb-1">Total Check-Ins</p>
            <p className="text-3xl font-bold">{checkInCount}</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-4xl mb-2">🏛️</div>
            <p className="text-sm text-foreground/70 mb-1">Unique Temples Visited</p>
            <p className="text-3xl font-bold">{uniqueTemples}</p>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-4xl mb-2">🏅</div>
            <p className="text-sm text-foreground/70 mb-1">Badges Earned</p>
            <p className="text-3xl font-bold">{unlockedBadgeIds.length}</p>
          </Card>
        </div>

        {/* Progress Tracker */}
        <div className="mb-12">
          <ProgressTracker />
        </div>

        {/* Badges Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Your Badges</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {badges.map((badge) => (
              <BadgeDisplay key={badge.id} {...badge} isUnlocked={unlockedBadgeIds.includes(badge.id)} />
            ))}
          </div>
        </div>

        {/* Recent Check-Ins */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Recent Check-Ins</h2>
          {checkIns.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-foreground/70 mb-4">No check-ins yet. Start your quest!</p>
              <Link href="/temples">
                <Button>Discover Temples</Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {checkIns
                .slice()
                .reverse()
                .slice(0, 10)
                .map((checkIn, idx) => {
                  const temple = temples[checkIn.templeId]
                  const date = new Date(checkIn.date)

                  return (
                    <Card key={idx} className="p-4">
                      <div className="flex gap-4 items-start">
                        {checkIn.photo && (
                          <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                            <img
                              src={checkIn.photo || "/placeholder.svg"}
                              alt="Check-in"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-bold">
                                {temple ? (
                                  <Link href={`/temples/${temple.id}`} className="hover:text-accent">
                                    {temple.name}
                                  </Link>
                                ) : (
                                  `Temple #${checkIn.templeId}`
                                )}
                              </h3>
                              <p className="text-sm text-foreground/60">
                                {date.toLocaleDateString()} at {date.toLocaleTimeString()}
                              </p>
                            </div>
                            {temple && (
                              <Link href={`/temples/${temple.id}`}>
                                <Button size="sm" variant="outline" className="bg-transparent">
                                  View
                                </Button>
                              </Link>
                            )}
                          </div>
                          {checkIn.notes && <p className="text-sm text-foreground/70 mt-2">{checkIn.notes}</p>}
                        </div>
                      </div>
                    </Card>
                  )
                })}
            </div>
          )}
        </div>

        {/* Temple Frequency */}
        {Object.keys(checkInsPerTemple).length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Temple Visits Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(checkInsPerTemple)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 6)
                .map(([templeId, count]) => {
                  const temple = temples[Number.parseInt(templeId)]
                  if (!temple) return null

                  return (
                    <Card key={templeId} className="p-4">
                      <Link href={`/temples/${templeId}`}>
                        <div className="flex items-center justify-between hover:text-accent transition-colors">
                          <div>
                            <p className="font-semibold">{temple.name}</p>
                            <p className="text-sm text-foreground/60">{temple.city}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold">{count}</p>
                            <p className="text-xs text-foreground/60">visits</p>
                          </div>
                        </div>
                      </Link>
                    </Card>
                  )
                })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t">
          <Link href="/temples" className="flex-1">
            <Button className="w-full">Continue Your Quest</Button>
          </Link>
          <Link href="/quiz" className="flex-1">
            <Button variant="outline" className="w-full bg-transparent">
              Update Preferences
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}
