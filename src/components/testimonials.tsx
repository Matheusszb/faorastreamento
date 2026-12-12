"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { testimonials } from "@/lib/config";
import { SectionHeading } from "./ui";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  if (!testimonials.length) return null;
  const item = testimonials[index];
  return (
    <section className="section reviews-section">
      <div className="container">
        <SectionHeading center>
          Segurança que gera <span>confiança.</span>
        </SectionHeading>
        <div
          className="testimonial"
          aria-roledescription="carrossel"
          aria-label="Avaliações reais de clientes"
        >
          <div
            className="testimonial-content"
            aria-live="polite"
            aria-atomic="true"
          >
            {item.photo && (
              <Image
                src={item.photo}
                width={64}
                height={64}
                alt={`Foto autorizada de ${item.name}`}
              />
            )}
            <span aria-label={`${item.stars} de 5 estrelas`}>
              {Array.from({ length: item.stars }, (_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill="currentColor"
                  aria-hidden="true"
                />
              ))}
            </span>
            <blockquote>{item.comment}</blockquote>
            <strong>{item.name}</strong>
          </div>
          <div className="testimonial-controls">
            <button
              className="icon-button"
              aria-label="Avaliação anterior"
              disabled={testimonials.length < 2}
              onClick={() =>
                setIndex(
                  (index + testimonials.length - 1) % testimonials.length,
                )
              }
            >
              <ArrowLeft size={19} />
            </button>
            <span>
              {index + 1} / {testimonials.length}
            </span>
            <button
              className="icon-button"
              aria-label="Próxima avaliação"
              disabled={testimonials.length < 2}
              onClick={() => setIndex((index + 1) % testimonials.length)}
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
