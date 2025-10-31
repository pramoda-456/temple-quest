import { Card } from "@/components/ui/card"

interface BadgeProps {
  id: number
  name: string
  description: string
  icon: string
  isUnlocked: boolean
}

const BADGE_ICONS: Record<number, string> = {
  1: "🌟",
  2: "🗺️",
  3: "🏆",
  4: "🔥",
  5: "👑",
}

export function BadgeDisplay({ id, name, description, isUnlocked }: BadgeProps) {
  const icon = BADGE_ICONS[id] || "🏅"

  return (
    <Card
      className={`p-6 text-center transition-all ${
        isUnlocked ? "bg-gradient-to-br from-accent/20 to-accent/10 border-accent" : "opacity-50 grayscale"
      }`}
    >
      <div className="text-5xl mb-3">{icon}</div>
      <h3 className="font-bold text-lg mb-1">{name}</h3>
      <p className="text-sm text-foreground/70">{description}</p>
      {!isUnlocked && <p className="text-xs text-muted-foreground mt-2">Locked</p>}
    </Card>
  )
}
