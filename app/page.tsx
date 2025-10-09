"use client";

import { useState } from "react";
import Link from "next/link";
import { Upload, Sparkles, BookOpen, Brain } from "lucide-react";
import api from "@/app/services/consume";

interface UploadResponse {
  deck_id: number;
  title: string;
  card_count: number;
  message: string;
}

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file || !title) {
      setMessage("⚠️ Please select a PDF and enter a title first.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post<UploadResponse>(
        `/flashcards/upload?title=${encodeURIComponent(title)}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMessage(
        `✅ Upload successful! "${response.data.title}" created with ${response.data.card_count} flashcards.`
      );

      // Reset form
      setFile(null);
      setTitle("");

      // Clear file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = "";
    } catch (err: any) {
      setMessage(
        `❌ Upload failed: ${
          err.response?.data?.detail ||
          err.response?.data?.error ||
          err.message ||
          "Unknown error."
        }`
      );
    } finally {
      setLoading(false);
    }
  };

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
          <div className="bg-surface-elevated border border-border/40 rounded-2xl p-8 shadow-xl max-w-lg mx-auto transition-all hover:shadow-2xl">
            <form onSubmit={handleUpload} className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Enter deck title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 rounded-lg bg-background border border-border text-text focus:ring-2 focus:ring-primary outline-none"
              />

              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full text-text-muted"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? "Uploading..." : "Upload & Generate"}
              </button>

              {message && (
                <p
                  className={`mt-2 text-sm text-center ${
                    message.startsWith("✅")
                      ? "text-green-400"
                      : message.startsWith("⚠️")
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  {message}
                </p>
              )}
            </form>
          </div>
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
  );
}

// FeatureCard component (unchanged)
function FeatureCard({
  icon,
  title,
  description,
  gradient,
}: {
  icon: JSX.Element;
  title: string;
  description: string;
  gradient: string;
}) {
  return (
    <div
      className={`p-6 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-md flex flex-col items-center text-center hover:scale-105 transition-transform`}
    >
      <div className="mb-3">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm opacity-90">{description}</p>
    </div>
  );
}
