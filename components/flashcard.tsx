"use client"
import { CheckCircle2 } from "lucide-react"

interface FlashcardProps {
  question: string
  answer: string
  isFlipped: boolean
  onFlip: () => void
  isMastered: boolean
}

export function Flashcard({ question, answer, isFlipped, onFlip, isMastered }: FlashcardProps) {
  return (
    <div className="perspective-1000 min-h-[400px]">
      <div
        onClick={onFlip}
        className={`relative w-full h-full cursor-pointer transition-transform duration-500 preserve-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front of card (Question) */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl p-8 md:p-12 bg-gradient-to-br from-surface to-surface-elevated border border-border shadow-2xl flex flex-col items-center justify-center min-h-[400px]"
          style={{ backfaceVisibility: "hidden" }}
        >
          {isMastered && (
            <div className="absolute top-4 right-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
            </div>
          )}
          <div className="text-center space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              Question
            </div>
            <p className="text-2xl md:text-3xl font-semibold text-text text-balance leading-relaxed">{question}</p>
            <p className="text-sm text-text-muted">Click to reveal answer</p>
          </div>
        </div>

        {/* Back of card (Answer) */}
        <div
          className="absolute inset-0 backface-hidden rounded-2xl p-8 md:p-12 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30 shadow-2xl flex flex-col items-center justify-center min-h-[400px]"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {isMastered && (
            <div className="absolute top-4 right-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
            </div>
          )}
          <div className="text-center space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
              Answer
            </div>
            <p className="text-xl md:text-2xl text-text text-balance leading-relaxed">{answer}</p>
            <p className="text-sm text-text-muted">Click to see question</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  )
}
