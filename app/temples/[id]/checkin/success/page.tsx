"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function CheckInSuccessPage() {
  const params = useParams()
  const router = useRouter()
  const templeId = Number.parseInt(params.id as string)
  const [newBadge, setNewBadge] = useState<any>(null)

  useEffect(() => {
    const badges = JSON.parse(localStorage.getItem("badges") || "[]")
    if (badges.length > 0) {
      setNewBadge(badges[badges.length - 1])
    }
  }, [])

  const badgeEmojis: Record<number, string> = {
    1: "🌟",
    2: "🗺️",
    3: "🏆",
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <Card className="p-8 text-center">
          <div className="text-6xl mb-6 animate-bounce">✨</div>

          <h1 className="text-3xl font-bold mb-2">Check-In Complete!</h1>
          <p className="text-foreground/70 mb-8">Your visit has been recorded successfully.</p>

          {newBadge && (
            <div className="bg-accent/10 border-2 border-accent rounded-lg p-6 mb-8">
              <div className="text-5xl mb-3">{badgeEmojis[newBadge.id] || "🏅"}</div>
              <h2 className="text-xl font-bold text-accent mb-2">{newBadge.name}</h2>
              <p className="text-sm text-foreground/70">{newBadge.description}</p>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <Link href="/profile" className="w-full">
              <Button className="w-full">View My Progress</Button>
            </Link>
            <Link href="/temples" className="w-full">
              <Button variant="outline" className="w-full bg-transparent">
                Discover More Temples
              </Button>
            </Link>
            <Link href="/" className="w-full">
              <Button variant="outline" className="w-full bg-transparent">
                Home
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </main>
  )
}
