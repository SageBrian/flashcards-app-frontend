"use client"

import { useState } from "react"
import { Flashcard } from "@/components/flashcard"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle2 } from "lucide-react"

interface FlashcardData {
  id: string
  question: string
  answer: string
}

interface FlashcardDeckProps {
  flashcards: FlashcardData[]
}

export function FlashcardDeck({ flashcards }: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [masteredCards, setMasteredCards] = useState<Set<string>>(new Set())

  const currentCard = flashcards[currentIndex]
  const progress = ((currentIndex + 1) / flashcards.length) * 100

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setIsFlipped(false)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setIsFlipped(false)
    }
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setIsFlipped(false)
    setMasteredCards(new Set())
  }

  const handleMastered = () => {
    setMasteredCards(new Set([...masteredCards, currentCard.id]))
    if (currentIndex < flashcards.length - 1) {
      setTimeout(handleNext, 300)
    }
  }

  const masteredCount = masteredCards.size

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-muted">
            Card {currentIndex + 1} of {flashcards.length}
          </span>
          <span className="text-primary font-medium">{masteredCount} mastered</span>
        </div>
        <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Flashcard */}
      <Flashcard
        question={currentCard.question}
        answer={currentCard.answer}
        isFlipped={isFlipped}
        onFlip={() => setIsFlipped(!isFlipped)}
        isMastered={masteredCards.has(currentCard.id)}
      />

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <Button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          variant="outline"
          size="lg"
          className="flex-1 bg-transparent"
        >
          <ChevronLeft className="w-5 h-5 mr-2" />
          Previous
        </Button>

        {isFlipped && !masteredCards.has(currentCard.id) && (
          <Button
            onClick={handleMastered}
            className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
            size="lg"
          >
            <CheckCircle2 className="w-5 h-5 mr-2" />
            Got It!
          </Button>
        )}

        <Button
          onClick={handleNext}
          disabled={currentIndex === flashcards.length - 1}
          variant="outline"
          size="lg"
          className="flex-1 bg-transparent"
        >
          Next
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Reset Button */}
      {currentIndex === flashcards.length - 1 && (
        <Button onClick={handleReset} variant="outline" className="w-full bg-transparent" size="lg">
          <RotateCcw className="w-5 h-5 mr-2" />
          Start Over
        </Button>
      )}
    </div>
  )
}
