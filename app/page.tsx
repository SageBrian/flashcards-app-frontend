import { Upload, Sparkles, BookOpen, Brain } from "lucide-react"
import Link from "next/link"
import { UploadSection } from "@/components/upload-section"
import { FeatureCard } from "@/components/feature-card"

export default function HomePage() {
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
            <Link href="/decks" className="text-text-muted hover:text-text transition-colors">
              My Decks
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-elevated border border-border mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-text-muted">AI-Powered Learning</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight text-text">
            Transform Your Notes Into
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              {" "}
              Smart Flashcards
            </span>
          </h2>

          <p className="text-xl text-text-muted mb-12 text-pretty leading-relaxed max-w-2xl mx-auto">
            Upload your PDF notes and let AI create personalized flashcards. Study smarter, retain more, and ace your
            exams.
          </p>

          {/* Upload Section */}
          <UploadSection />
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <FeatureCard
            icon={<Upload className="w-6 h-6" />}
            title="Upload PDFs"
            description="Simply drag and drop your study notes or lecture PDFs"
            gradient="from-primary to-primary/60"
          />
          <FeatureCard
            icon={<Sparkles className="w-6 h-6" />}
            title="AI Generation"
            description="Advanced AI extracts key concepts and creates smart flashcards"
            gradient="from-accent to-accent/60"
          />
          <FeatureCard
            icon={<BookOpen className="w-6 h-6" />}
            title="Practice Mode"
            description="Interactive study sessions with progress tracking"
            gradient="from-primary to-accent"
          />
        </div>
      </section>
    </div>
  )
}
