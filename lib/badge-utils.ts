import type { Badge } from "@/types"
import badgeData from "@/data/badges.json"

export interface BadgeDefinition extends Badge {
  requiredCheckIns: number
}

export async function getAllBadges(): Promise<BadgeDefinition[]> {
  try {
    return badgeData.badges
  } catch (error) {
    console.error("Failed to load badges:", error)
    return []
  }
}

export function getUnlockedBadges(): number[] {
  if (typeof window === "undefined") return []
  const badges = JSON.parse(localStorage.getItem("badges") || "[]")
  return badges.map((b: any) => b.id)
}

export function getCheckInCount(): number {
  if (typeof window === "undefined") return 0
  const checkIns = JSON.parse(localStorage.getItem("checkIns") || "[]")
  return checkIns.length
}

export function getProgressToNextBadge(
  currentCheckIns: number,
  badges: BadgeDefinition[],
): {
  currentBadge: BadgeDefinition | null
  nextBadge: BadgeDefinition | null
  progress: number
  isMaxLevel: boolean
} {
  const sortedBadges = [...badges].sort((a, b) => a.requiredCheckIns - b.requiredCheckIns)

  let currentBadge: BadgeDefinition | null = null
  let nextBadge: BadgeDefinition | null = null

  for (const badge of sortedBadges) {
    if (currentCheckIns >= badge.requiredCheckIns) {
      currentBadge = badge
    } else {
      nextBadge = badge
      break
    }
  }

  if (!nextBadge) {
    return {
      currentBadge,
      nextBadge: null,
      progress: 100,
      isMaxLevel: true,
    }
  }

  const currentThreshold = currentBadge?.requiredCheckIns || 0
  const nextThreshold = nextBadge.requiredCheckIns
  const progress = Math.round(((currentCheckIns - currentThreshold) / (nextThreshold - currentThreshold)) * 100)

  return {
    currentBadge,
    nextBadge,
    progress: Math.min(progress, 100),
    isMaxLevel: false,
  }
}

export function getCheckInsPerTemple(): Record<number, number> {
  if (typeof window === "undefined") return {}
  const checkIns = JSON.parse(localStorage.getItem("checkIns") || "[]")
  const grouped: Record<number, number> = {}

  checkIns.forEach((checkIn: any) => {
    grouped[checkIn.templeId] = (grouped[checkIn.templeId] || 0) + 1
  })

  return grouped
}
