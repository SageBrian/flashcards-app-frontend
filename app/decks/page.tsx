"use client";

import { useState, useEffect } from "react";
import { Brain, Plus, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DeckCard } from "@/components/deck-card";
import api from "@/app/services/consume";

interface Deck {
  id: number;
  title: string;
  description: string;
  pdf_filename: string;
  card_count: number;
  mastered_count: number;
  created_at: string;
  updated_at: string;
  flashcards: any[];
}

export default function DecksPage() {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDecks = async () => {
      try {
        setLoading(true);
        const response = await api.get<Deck[]>("/flashcards/decks");
        setDecks(response.data);
      } catch (err: any) {
        setError(err.response?.data?.detail || err.response?.data?.error || "Failed to fetch decks");
      } finally {
        setLoading(false);
      }
    };

    fetchDecks();
  }, []);

  if (loading) {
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

        {/* Loading State */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-text-muted">Loading your decks...</p>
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

        {/* Error State */}
        <section className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto text-center py-16">
            <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-text mb-2">Error loading decks</h3>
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
                {decks.length} deck{decks.length !== 1 ? "s" : ""} ready to study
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
            {decks.map((deck) => (
              <DeckCard 
                key={deck.id}
                id={deck.id.toString()}
                title={deck.title}
                cardCount={deck.card_count}
                lastStudied={new Date(deck.updated_at).toLocaleDateString()}
                progress={deck.card_count > 0 ? Math.round((deck.mastered_count / deck.card_count) * 100) : 0}
              />
            ))}
          </div>

          {/* Empty State (show when no decks) */}
          {decks.length === 0 && (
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
  );
}