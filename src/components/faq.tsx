"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/config";
import { ContactLink, SectionHeading } from "./ui";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section faq-section" id="perguntas">
      <div className="container faq-layout">
        <div className="reveal">
          <SectionHeading label="Perguntas frequentes">
            Respostas que
            <br />
            trazem <span>tranquilidade.</span>
          </SectionHeading>
          <p>
            Tire suas principais dúvidas sobre o rastreamento veicular da FAO e
            escolha sua proteção com confiança.
          </p>
          <ContactLink secondary>Converse com a equipe</ContactLink>
        </div>
        <div className="faq-items">
          {faqs.map(({ question, answer }, i) => (
            <div
              key={question}
              className={`faq-item${open === i ? " open" : ""}`}
            >
              <h3>
                <button
                  id={`faq-button-${i}`}
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span>{question}</span>
                  <Plus size={19} aria-hidden="true" />
                </button>
              </h3>
              <div
                className="faq-answer"
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-button-${i}`}
                aria-hidden={open !== i}
              >
                <div>
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
