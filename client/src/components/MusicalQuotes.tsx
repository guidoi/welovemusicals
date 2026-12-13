/**
 * MusicalQuotes-Komponente
 * Zeigt Pressequotes in einer eleganten Drei-Spalten-Anordnung
 */

import React from "react";
import { MusicalQuote } from "@/lib/data";
import { Quote } from "lucide-react";
import "./MusicalQuotes.css";

interface MusicalQuotesProps {
  quotes: MusicalQuote[];
}

export default function MusicalQuotes({ quotes }: MusicalQuotesProps) {
  if (!quotes || quotes.length === 0) return null;

  return (
    <section data-visual-surface="quotes" data-testid="musical-quotes" className="musical-quotes py-16 md:py-20 px-4">
      <div className="container max-w-6xl">
        <h2 className="text-3xl font-bold mb-12 text-center text-foreground">
          Stimmen zur Show
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {quotes.slice(0, 3).map((quote, idx) => (
            <div
              key={idx}
              data-testid="musical-quote-card"
              className="musical-quote-card border border-transparent rounded-lg p-8"
            >
              <div className="flex items-start gap-4">
                <Quote className="mt-1 h-8 w-8 shrink-0 text-foreground" />
                <div className="flex-1">
                  <p className="text-foreground italic mb-4 leading-relaxed">
                    "{quote.text}"
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    — {quote.source}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
