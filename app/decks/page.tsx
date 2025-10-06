import { Brain, Plus, BookOpen } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { DeckCard } from "@/components/deck-card"

// Mock data - replace with actual data fetching
const mockDecks = [
  {
    id: "1",
    title: "Biology Chapter 5",
    cardCount: 24,
    lastStudied: "2 hours ago",
    progress: 65,
  },
  {
    id: "2",
    title: "World History - Renaissance",
    cardCount: 18,
    lastStudied: "1 day ago",
    progress: 40,
  },
  {
    id: "3",
    title: "Calculus Formulas",
    cardCount: 32,
    lastStudied: "3 days ago",
    progress: 85,
  },
]

export default function DecksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-background to-primary/20">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              FlashGenius
            </h1>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-text-muted hover:text-text transition-colors">
              Home
            </Link>
            <Link href="/decks" className="text-text hover:text-text transition-colors font-medium">
              My Decks
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8 animate-fade-in">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-text">My Decks</h2>
              <p className="text-text-muted">
                {mockDecks.length} deck{mockDecks.length !== 1 ? "s" : ""} ready to study
              </p>
            </div>
            <Link href="/">
              <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
                <Plus className="w-5 h-5 mr-2" />
                New Deck
              </Button>
            </Link>
          </div>

          {/* Decks Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
            {mockDecks.map((deck) => (
              <DeckCard key={deck.id} {...deck} />
            ))}
          </div>

          {/* Empty State (show when no decks) */}
          {mockDecks.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-surface-elevated flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">No decks yet</h3>
              <p className="text-text-muted mb-6">Upload your first PDF to create flashcards</p>
              <Link href="/">
                <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
                  <Plus className="w-5 h-5 mr-2" />
                  Create Your First Deck
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
