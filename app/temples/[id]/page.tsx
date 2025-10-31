"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { Temple } from "@/types"
import templeData from "@/data/temples.json"

export default function TempleDetailPage() {
  const params = useParams()
  const templeId = Number.parseInt(params.id as string)
  const [temple, setTemple] = useState<Temple | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadTemple = async () => {
      try {
        const found = templeData.temples.find((t: Temple) => t.id === templeId)
        setTemple(found || null)
      } catch (error) {
        console.error("Failed to load temple:", error)
      } finally {
        setIsLoading(false)
      }
    }
    loadTemple()
  }, [templeId])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!temple) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <Card className="p-8">
          <p className="text-lg">Temple not found</p>
          <Link href="/temples" className="mt-4 inline-block">
            <Button>Back to Temples</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/temples" className="inline-block mb-4 opacity-75 hover:opacity-100">
            ← Back to Temples
          </Link>
          <h1 className="text-3xl font-bold">{temple.name}</h1>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="md:col-span-2">
            <Card className="overflow-hidden mb-6">
              <div className="h-64 bg-muted flex items-center justify-center">
                <img
                  src={temple.image || "/placeholder.svg"}
                  alt={temple.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/serene-temple.png"
                  }}
                />
              </div>
            </Card>

            <Card className="p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">About This Temple</h2>
              <p className="text-foreground/80 mb-6 leading-relaxed">{temple.description}</p>

              <div className="mb-6">
                <h3 className="font-semibold mb-3">Available Features</h3>
                <div className="flex gap-2 flex-wrap">
                  {temple.features.dresscode && (
                    <Badge className="bg-accent text-accent-foreground">👗 Strict Dress Code</Badge>
                  )}
                  {temple.features.coconutcracking && (
                    <Badge className="bg-accent text-accent-foreground">🥥 Coconut Cracking Ritual</Badge>
                  )}
                  {temple.features.pradaksihna && (
                    <Badge className="bg-accent text-accent-foreground">🕉️ Pradaksihna (Circumambulation)</Badge>
                  )}
                </div>
              </div>

              <Link href={`/temples/${temple.id}/checkin`}>
                <Button size="lg" className="w-full mb-4">
                  Check In & Upload Photo
                </Button>
              </Link>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            <Card className="p-6 sticky top-20">
              <div className="mb-6">
                <div className="text-lg font-semibold mb-2">Location</div>
                <p className="text-foreground/70 mb-2">{temple.city}</p>
                <p className="text-sm text-foreground/60">
                  Lat: {temple.latitude}, Lon: {temple.longitude}
                </p>
              </div>

              <div className="mb-6 pb-6 border-b">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-500 text-lg">★</span>
                  <span className="text-2xl font-bold">{temple.rating}</span>
                </div>
                <p className="text-sm text-foreground/60">{temple.reviews} reviews</p>
              </div>

              <Button variant="outline" className="w-full bg-transparent mb-2">
                Share
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                Save
              </Button>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
