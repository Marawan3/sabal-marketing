import type { ReactNode } from "react";
import { CtaLink, TextLink } from "./cta-link";
import { copy } from "@/lib/copy";
import { demoHref } from "@/lib/site";

/**
 * What it costs you, on the homepage and /pricing: three fee cards (owner,
 * 2026-12-10), $0, no commission and the customer's 5%, stacked full width on
 * phones and in one row from md. Same terms as SERVICE_FEE_CLAUSE in
 * src/lib/legal.ts (/terms), in short; the full clause is in the pricing FAQ.
 * Under the cards: the short terms, the button, and the receipt showing where
 * the 5% goes. On the homepage the short terms show from lg only, beside the
 * receipt: on a phone the cards already say it, and the page keeps its height.
 * Each card is white with a 1px ink border and no shadow.
 */
export function PriceCard({
  lines,
  linesFromLg = false,
  pricingLink = true,
  visual,
}: {
  lines?: readonly string[];
  /** Show the short terms from lg only (the homepage). */
  linesFromLg?: boolean;
  pricingLink?: boolean;
  visual?: ReactNode;
}) {
  return (
    <div>
      {/* From md the row shares the width equally, except that no column gets narrower than its longest word:
          "commission" at h2 size is wider than a third of the row at every width up to the 1120px container. */}
      <ul className="grid gap-3 md:gap-4 md:grid-cols-[repeat(3,minmax(min-content,1fr))]" data-fee-cards="">
        {copy.pricing.cards.map((card) => (
          <li key={card.stat} className="rounded-[20px] border border-ink bg-paper p-4 sm:p-8 md:p-5 lg:p-8" data-fee-card="">
            {/* The big figure first, so the three line up across the row; the 5%'s label sits under it. */}
            <p className="text-h2 tabular-nums">{card.stat}</p>
            {"label" in card ? <p className="mt-2 text-small font-medium">{card.label}</p> : null}
            <p className="mt-3 text-body text-ink-muted">{card.line}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-8 sm:mt-8 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={visual ? "lg:col-span-5" : "lg:col-span-12"}>
          {lines ? (
            <ul className={linesFromLg ? "mb-6 hidden lg:block" : "mb-6"}>
              {lines.map((line) => (
                <li key={line} className="border-t border-rule py-3 text-body text-ink-muted first:border-t-0 first:pt-0">
                  {line}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <CtaLink href={demoHref}>{copy.cta.primary}</CtaLink>
            {pricingLink ? <TextLink href="/pricing">See pricing</TextLink> : null}
          </div>
        </div>
        {visual ? <div className="lg:col-span-7">{visual}</div> : null}
      </div>
    </div>
  );
}
