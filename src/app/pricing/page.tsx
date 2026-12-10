import type { Metadata } from "next";
import { CompareTable } from "@/components/compare-table";
import { Container } from "@/components/container";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { PriceCard } from "@/components/price-card";
import { Section, SectionHead } from "@/components/section";
import { Ground } from "@/components/visuals/ground";
import { Receipt } from "@/components/visuals/receipt";
import { copy } from "@/lib/copy";
import { faqSchema } from "@/lib/schema";

export const dynamic = "error";

export const metadata: Metadata = {
  title: "Pricing: plans from $99 a month",
  description:
    "Standard is $99 a month and Plus is $199 a month. No setup fee, no commission, no contract. Customers pay a 5% service fee, shown at checkout before they pay.",
  alternates: { canonical: "/pricing" },
};

/** A shared question from the homepage FAQ, by its exact text. */
function shared(question: string) {
  const item = copy.faq.items.find((i) => i.question === question);
  if (!item) throw new Error(`No FAQ item "${question}"`);
  return item;
}

/**
 * The terms and the plan questions first (owner, 2026-12-10), then the shared
 * answers about the 5%, the money and ownership, then /pricing's own questions
 * (hardware, cash, cancelled or refunded orders), then the last one. The
 * FAQPage JSON-LD is built from this same list, so it matches the page.
 */
const [difference, texts, ...pricingOwn] = copy.pricing.faq;
const pricingFaq = [
  { question: copy.pricing.termsQuestion, answer: copy.pricing.body },
  shared("Is there a monthly fee or a contract?"),
  difference,
  texts,
  shared("Do my customers see the 5%?"),
  shared("Who gets the money?"),
  shared("What do I own?"),
  ...pricingOwn,
  { question: copy.pricing.moreQuestion, answer: copy.pricing.more },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqSchema(pricingFaq)} />
      <section>
        <Container className="pt-12 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-14">
          <h1 className="max-w-[15ch] text-display">{copy.pricing.heading}</h1>
        </Container>
      </section>
      <Section>
        <PriceCard
          nameAs="h2"
          pricingLink={false}
          visual={
            <Ground>
              <Receipt />
            </Ground>
          }
        />
      </Section>
      {/* Under the plan cards: WunTab next to a delivery app, every cell sourced in COPY.md. */}
      <Section id="compare">
        <SectionHead heading={copy.pricing.compare.heading} />
        <div className="mt-8 lg:mt-12">
          <CompareTable />
        </div>
      </Section>
      <Section className="pb-8 sm:pb-10 lg:pb-14">
        <Faq heading="Pricing questions" items={pricingFaq} />
      </Section>
    </>
  );
}
