"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-2 text-balance">🏛️ Temple Quest</h1>
          <p className="text-lg opacity-90">Discover temples, complete quests, and collect badges</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <Card className="p-8 bg-gradient-to-r from-accent/10 to-primary/10">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-balance">Welcome to Your Spiritual Journey</h2>
              <p className="text-lg text-foreground/80 mb-4">
                Explore temples in your city based on your preferences. Complete check-ins, upload photos, and earn
                exclusive badges as you discover these sacred places.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-4 rounded-lg border">
                <div className="text-3xl mb-2">❓</div>
                <h3 className="font-semibold mb-2">Answer Questions</h3>
                <p className="text-sm text-foreground/70">Tell us about your preferences for temple features</p>
              </div>
              <div className="bg-card p-4 rounded-lg border">
                <div className="text-3xl mb-2">🕉️</div>
                <h3 className="font-semibold mb-2">Discover Temples</h3>
                <p className="text-sm text-foreground/70">Find temples that match your interests</p>
              </div>
              <div className="bg-card p-4 rounded-lg border">
                <div className="text-3xl mb-2">🏅</div>
                <h3 className="font-semibold mb-2">Earn Badges</h3>
                <p className="text-sm text-foreground/70">Upload photos and unlock achievements</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/quiz" className="flex-1">
                <Button size="lg" className="w-full">
                  Start Your Quest
                </Button>
              </Link>
              <Link href="/profile" className="flex-1">
                <Button variant="outline" size="lg" className="w-full bg-transparent">
                  View My Profile
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </section>

      {/* Features Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-8 text-balance">How It Works</h2>
        <div className="space-y-4">
          <div className="flex gap-4 items-start">
            <div className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
              1
            </div>
            <div>
              <h3 className="font-semibold mb-1">Complete the Quiz</h3>
              <p className="text-foreground/70">Answer 3 simple questions about your temple preferences</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
              2
            </div>
            <div>
              <h3 className="font-semibold mb-1">Browse Matching Temples</h3>
              <p className="text-foreground/70">See temples filtered by your preferences in your city</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
              3
            </div>
            <div>
              <h3 className="font-semibold mb-1">Check In & Upload Photos</h3>
              <p className="text-foreground/70">Visit temples, check in, and upload photos to earn badges</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-accent text-accent-foreground w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
              4
            </div>
            <div>
              <h3 className="font-semibold mb-1">Collect Badges</h3>
              <p className="text-foreground/70">Unlock achievements and track your spiritual progress</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t mt-16 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center text-foreground/70 text-sm">
          <p>Temple Quest - Explore, Discover, Connect with Sacred Spaces</p>
        </div>
      </footer>
    </main>
  )
}
