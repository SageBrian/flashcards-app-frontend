"use client";

import { useState, useEffect } from "react";
import { FlashcardDeck } from "@/components/flashcard-deck";
import { ArrowLeft, Download, Share2, Brain } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import api from "@/app/services/consume";

interface Flashcard {
  id: number;
  question: string;
  answer: string;
}

interface Deck {
  id: number;
  title: string;
  description: string;
  pdf_filename: string;
  card_count: number;
  mastered_count: number;
  created_at: string;
  updated_at: string;
  flashcards: Flashcard[];
}

export default function DeckPage({ params }: { params: { id: string } }) {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDeck = async () => {
      try {
        setLoading(true);
        const response = await api.get<Deck>(`/flashcards/decks/${params.id}`);
        setDeck(response.data);
      } catch (err: any) {
        setError(err.response?.data?.detail || err.response?.data?.error || "Failed to fetch deck");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchDeck();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-background to-primary/20">
        {/* Header */}
        <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/decks" className="flex items-center gap-2 text-text-muted hover:text-text transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Decks</span>
              </Link>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm" disabled>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Loading State */}
        <section className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-text-muted">Loading deck...</p>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-background to-primary/20">
        {/* Header */}
        <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/decks" className="flex items-center gap-2 text-text-muted hover:text-text transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Decks</span>
              </Link>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm" disabled>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Error State */}
        <section className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center py-16">
            <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">Error loading deck</h3>
            <p className="text-text-muted mb-6">{error}</p>
            <Button 
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
            >
              Try Again
            </Button>
          </div>
        </section>
      </div>
    );
  }

  if (!deck) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-background to-primary/20">
        {/* Header */}
        <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/decks" className="flex items-center gap-2 text-text-muted hover:text-text transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Decks</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Not Found State */}
        <section className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center py-16">
            <div className="w-16 h-16 rounded-full bg-surface-elevated flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">Deck not found</h3>
            <p className="text-text-muted mb-6">The deck you're looking for doesn't exist.</p>
            <Link href="/decks">
              <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
                Back to Decks
              </Button>
            </Link>
          </div>
        </section>
      </div>
    );
  }

  // Transform the API flashcards to match the FlashcardDeck component's expected format
  const transformedFlashcards = deck.flashcards.map(flashcard => ({
    id: flashcard.id.toString(),
    question: flashcard.question,
    answer: flashcard.answer
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-background to-primary/20">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/decks" className="flex items-center gap-2 text-text-muted hover:text-text transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Decks</span>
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
            <h1 className="text-3xl md:text-4xl font-bold mb-3 text-balance text-text">{deck.title}</h1>
            <p className="text-text-muted">
              {deck.card_count} flashcards • 
              {deck.description && ` ${deck.description} •`}
              Created {new Date(deck.created_at).toLocaleDateString()}
            </p>
          </div>

          {/* Flashcard Deck */}
          <FlashcardDeck flashcards={transformedFlashcards} />
        </div>
      </section>
    </div>
  );
}