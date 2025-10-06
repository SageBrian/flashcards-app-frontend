import Link from "next/link"
import { BookOpen, Clock } from "lucide-react"

interface DeckCardProps {
  id: string
  title: string
  cardCount: number
  lastStudied: string
  progress: number
}

export function DeckCard({ id, title, cardCount, lastStudied, progress }: DeckCardProps) {
  return (
    <Link href={`/deck/${id}`}>
      <div className="group p-6 rounded-2xl bg-surface border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <BookOpen className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-text">{cardCount}</div>
            <div className="text-xs text-text-muted">cards</div>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-text mb-3 text-balance">{title}</h3>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Clock className="w-4 h-4" />
            <span>Studied {lastStudied}</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-text-muted">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-surface-elevated rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
