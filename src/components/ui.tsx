import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "@/lib/config";

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.3-4.5a8.5 8.5 0 1 1 16.2-4Z" />
      <path d="M8.5 7.5c-.8 0-1 1.5-.5 2.8 1 2.7 3 4.5 5.7 5.1 1.3.3 2.2-.5 2.3-1.4l-2.7-1.3-.9 1c-1.5-.7-2.6-1.8-3.2-3.1l.9-.9-1-2.2Z" />
    </svg>
  );
}

export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand${footer ? " footer-brand" : ""}`}
      href="/#inicio"
      aria-label="FAO Rastreamento — início"
    >
      <Image
        src="/images/logo-fao.webp"
        width={700}
        height={309}
        alt="FAO Rastreamento Veicular"
        loading={footer ? "lazy" : "eager"}
        sizes="(max-width: 600px) 145px, 190px"
      />
    </Link>
  );
}

export function ContactLink({
  children,
  message,
  secondary = false,
  className = "",
  arrow = true,
}: {
  children: React.ReactNode;
  message?: string;
  secondary?: boolean;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <a
      className={`button ${secondary ? "button-outline" : "button-gold"} ${className}`}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {arrow && <ArrowUpRight size={18} aria-hidden="true" />}
    </a>
  );
}

export function SectionHeading({
  label,
  children,
  description,
  center = false,
}: {
  label?: string;
  children: React.ReactNode;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={`section-heading${center ? " centered" : ""}`}>
      {label && (
        <span className="eyebrow">
          <span />
          {label}
        </span>
      )}
      <h2>{children}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
