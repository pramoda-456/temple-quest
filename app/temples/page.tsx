"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { Temple } from "@/types"
import templeData from "@/data/temples.json"

export default function TempleListPage() {
  const [temples, setTemples] = useState<Temple[]>([])
  const [filteredTemples, setFilteredTemples] = useState<Temple[]>([])
  const [preferences, setPreferences] = useState<Record<string, boolean>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    try {
      setTemples(templeData.temples)

      const stored = localStorage.getItem("templePreferences")
      if (stored) {
        const prefs = JSON.parse(stored)
        setPreferences(prefs)
        filterTemples(templeData.temples, prefs)
      } else {
        setFilteredTemples(templeData.temples)
      }
    } catch (error) {
      console.error("Failed to load data:", error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const filterTemples = (allTemples: Temple[], prefs: Record<string, boolean>) => {
    const filtered = allTemples.filter((temple) => {
      return Object.entries(prefs).every(([key, value]) => {
        if (!value) return true
        return temple.features[key as keyof typeof temple.features] === true
      })
    })
    setFilteredTemples(filtered)
  }

  const resetFilters = () => {
    localStorage.removeItem("templePreferences")
    setPreferences({})
    setFilteredTemples(temples)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🏛️</div>
          <p className="text-lg text-foreground/70">Finding temples...</p>
        </div>
      </div>
    )
  }

  const activeFilters = Object.values(preferences).filter(Boolean).length

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="inline-block mb-4 opacity-75 hover:opacity-100">
            ← Home
          </Link>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Discover Temples</h1>
              <p className="text-sm opacity-90 mt-1">
                Found {filteredTemples.length} temples matching your preferences
              </p>
            </div>
            <Link href="/profile">
              <Button variant="secondary" size="sm">
                My Profile
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Filter Section */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
        >
          <span>🔍 Filters</span>
          {activeFilters > 0 && (
            <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">{activeFilters}</span>
          )}
        </button>

        {showFilters && (
          <Card className="p-6 mt-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.dresscode === true}
                    onChange={() => {
                      const newPrefs = { ...preferences, dresscode: !preferences.dresscode }
                      setPreferences(newPrefs)
                      filterTemples(temples, newPrefs)
                    }}
                    className="w-4 h-4"
                  />
                  <span className="font-medium">Dress Code Required</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.coconutcracking === true}
                    onChange={() => {
                      const newPrefs = { ...preferences, coconutcracking: !preferences.coconutcracking }
                      setPreferences(newPrefs)
                      filterTemples(temples, newPrefs)
                    }}
                    className="w-4 h-4"
                  />
                  <span className="font-medium">Coconut Cracking Ritual</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.pradaksihna === true}
                    onChange={() => {
                      const newPrefs = { ...preferences, pradaksihna: !preferences.pradaksihna }
                      setPreferences(newPrefs)
                      filterTemples(temples, newPrefs)
                    }}
                    className="w-4 h-4"
                  />
                  <span className="font-medium">Pradaksihna Available</span>
                </label>
              </div>
              {activeFilters > 0 && (
                <Button variant="outline" onClick={resetFilters} size="sm" className="bg-transparent">
                  Clear All Filters
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>

      {/* Temple Cards */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        {filteredTemples.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h2 className="text-xl font-semibold mb-2">No temples found</h2>
            <p className="text-foreground/70 mb-6">Try adjusting your filters to see more temples</p>
            <Button onClick={resetFilters}>Reset Filters</Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemples.map((temple) => (
              <Link key={temple.id} href={`/temples/${temple.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                  <div className="relative h-40 bg-muted flex items-center justify-center">
                    <img
                      src={temple.image || "/placeholder.svg"}
                      alt={temple.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "/serene-temple.png"
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1 line-clamp-2">{temple.name}</h3>
                    <p className="text-sm text-foreground/60 mb-3">{temple.city}</p>

                    <div className="flex gap-1 mb-4 flex-wrap">
                      {temple.features.dresscode && (
                        <Badge variant="secondary" className="text-xs">
                          👗 Dress Code
                        </Badge>
                      )}
                      {temple.features.coconutcracking && (
                        <Badge variant="secondary" className="text-xs">
                          🥥 Coconut Ritual
                        </Badge>
                      )}
                      {temple.features.pradaksihna && (
                        <Badge variant="secondary" className="text-xs">
                          🕉️ Pradaksihna
                        </Badge>
                      )}
                    </div>

                    <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{temple.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="font-semibold">{temple.rating}</span>
                        <span className="text-sm text-foreground/60">({temple.reviews})</span>
                      </div>
                      <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        Visit
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
