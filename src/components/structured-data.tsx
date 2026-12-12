import { company, faqs, plans } from "@/lib/config";

export function StructuredData() {
  const organization = {
    "@type": "Organization",
    "@id": company.siteUrl
      ? `${company.siteUrl}/#organization`
      : "#organization",
    name: company.name,
    slogan: company.slogan,
    telephone: "+55-92-98128-3802",
    sameAs: [company.instagram],
    ...(company.siteUrl
      ? {
          url: company.siteUrl,
          logo: `${company.siteUrl}/images/logo-fao.webp`,
        }
      : {}),
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      ...plans.map((plan) => ({
        "@type": "Service",
        name: `${company.shortName} — ${plan.name}`,
        serviceType:
          plan.id === "caminhao"
            ? "Telemetria veicular"
            : "Rastreamento veicular GPS",
        provider: { "@id": organization["@id"] },
        description: plan.benefits.join(". "),
        offers: {
          "@type": "Offer",
          name: plan.name,
          price: plan.price.replace(",", "."),
          priceCurrency: "BRL",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: plan.price.replace(",", "."),
            priceCurrency: "BRL",
            unitText: "mês",
          },
          ...(company.siteUrl
            ? { url: `${company.siteUrl}/#plano-${plan.id}` }
            : {}),
        },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
