/**
 * MusicalShowFacts-Komponente
 * Zeigt Fakten-Karten und FAQ unter einer gemeinsamen Headline
 */

import React from "react";
import { MusicalShowFact, MusicalFAQ } from "@/lib/data";
import { getMusicalInfoThemeStyle } from "@/lib/musical-info-theme";
import { Clock, Globe, Calendar, Mic2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import "./MusicalShowFacts.css";

interface MusicalShowFactsProps {
  musicalId?: string;
  facts: MusicalShowFact[];
  provider?: string;
  faqItems?: MusicalFAQ[];
}

const iconMap: Record<string, React.ReactNode> = {
  "Showdauer": <Clock className="w-8 h-8" />,
  "Sprache": <Globe className="w-8 h-8" />,
  "Auf Tour": <Calendar className="w-8 h-8" />,
  "Veranstalter": <Mic2 className="w-8 h-8" />,
};

export default function MusicalShowFacts({ musicalId, facts, provider, faqItems }: MusicalShowFactsProps) {
  const hasFacts = facts && facts.length > 0;
  const hasFaq = faqItems && faqItems.length > 0;

  if (!hasFacts && !hasFaq) return null;

  // Präzisere redaktionelle Veranstalterangaben haben Vorrang vor dem Anbieter-Fallback.
  const hasOrganizerFact = facts.some((fact) => fact.label.trim().toLocaleLowerCase("de-DE") === "veranstalter");
  const allFacts = provider && !hasOrganizerFact ? [...facts, { label: "Veranstalter", value: provider }] : facts;

  return (
    <section data-visual-surface="facts" data-testid="musical-show-facts" className="musical-show-facts py-16 px-4" style={getMusicalInfoThemeStyle(musicalId)}>
      <div className="container max-w-6xl">
        <h2 className="text-3xl font-bold mb-12 text-center text-foreground">
          Alles, was du wissen musst
        </h2>

        {/* Fakten-Karten */}
        {hasFacts && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {allFacts.map((fact, idx) => (
              <div
                key={idx}
                data-testid="show-fact-card"
                className="musical-show-facts-card rounded-3xl p-8 text-center"
              >
                <div data-testid="show-fact-icon" className="mb-4 flex justify-center text-foreground" aria-hidden="true">
                  {iconMap[fact.label] || <Calendar className="w-8 h-8" />}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {fact.label}
                </h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* FAQ */}
        {hasFaq && (
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqItems.map((faq, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`} className="musical-show-facts-card rounded-3xl border-0 px-6">
                  <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline focus-visible:ring-foreground/50 [&>svg]:text-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </div>
    </section>
  );
}
