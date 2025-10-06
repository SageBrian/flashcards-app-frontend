import { FlashcardDeck } from "@/components/flashcard-deck"
import { ArrowLeft, Download, Share2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

// Mock data - replace with actual data fetching
const mockFlashcards = [
  {
    id: "1",
    question: "What is the capital of France?",
    answer: "Paris is the capital and most populous city of France.",
  },
  {
    id: "2",
    question: "What is photosynthesis?",
    answer:
      "Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to produce oxygen and energy in the form of sugar.",
  },
  {
    id: "3",
    question: "Who wrote Romeo and Juliet?",
    answer: "William Shakespeare wrote Romeo and Juliet in the early part of his career, between 1594 and 1596.",
  },
  {
    id: "4",
    question: "What is the Pythagorean theorem?",
    answer:
      "The Pythagorean theorem states that in a right triangle, the square of the hypotenuse equals the sum of squares of the other two sides: a² + b² = c²",
  },
]

export default function DeckPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-background to-primary/20">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-text-muted hover:text-text transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Deck Info */}
      <section className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold mb-3 text-balance text-text">Your Study Deck</h1>
            <p className="text-text-muted">{mockFlashcards.length} flashcards • Ready to practice</p>
          </div>

          {/* Flashcard Deck */}
          <FlashcardDeck flashcards={mockFlashcards} />
        </div>
      </section>
    </div>
  )
}
