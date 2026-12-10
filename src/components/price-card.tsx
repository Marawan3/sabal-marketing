import type { ReactNode } from "react";
import { CtaLink, TextLink } from "./cta-link";
import { copy } from "@/lib/copy";
import { demoHref } from "@/lib/site";

/**
 * What it costs you, on the homepage and /pricing: the two plans, Standard and
 * Plus (owner, 2026-12-10). Each card has its name, its monthly price, a
 * one-line summary and what it includes; Plus starts with "Everything in
 * Standard, plus:". On phones the cards stack full width, Standard first;
 * from md they sit side by side. There is no comparison table on phones and
 * no "most popular" label. Under both cards: the one line about the
 * customer's 5%, the button, and the receipt showing where the 5% goes.
 * Each card is white with a 1px ink border and no shadow. On the homepage the
 * receipt shows from 768px (`visualFromMd`), so the page stays inside its
 * height budget at 375; /pricing shows it at every width.
 */
export function PriceCard({
  nameAs: Name = "h3",
  pricingLink = true,
  visual,
  visualFromMd = false,
}: {
  /** The plan name's heading level: h2 on /pricing (under its h1), h3 on the homepage (under the section's h2). */
  nameAs?: "h2" | "h3";
  pricingLink?: boolean;
  visual?: ReactNode;
  /** Hide the visual below 768px (the homepage's height budget at 375). */
  visualFromMd?: boolean;
}) {
  return (
    <div>
      <ul className="grid gap-3 md:grid-cols-2 md:gap-4" data-plans="">
        {copy.pricing.plans.map((plan) => (
          <li key={plan.name} className="rounded-[20px] border border-ink bg-paper p-5 sm:p-8 md:p-6 lg:p-8" data-plan={plan.name}>
            <Name className="text-h3">{plan.name}</Name>
            <p className="mt-2">
              <span className="text-h2 tabular-nums">{plan.price}</span>{" "}
              <span className="text-body text-ink-muted">{plan.period}</span>
            </p>
            <p className="mt-2 text-body text-ink-muted">{plan.summary}</p>
            {"lead" in plan ? <p className="mt-4 text-small font-semibold">{plan.lead}</p> : null}
            <ul className={"lead" in plan ? "mt-2" : "mt-4"}>
              {plan.items.map((item) => (
                <li key={item} className="flex gap-2.5 py-0.5 text-small sm:py-1">
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[0.3em] h-3.5 w-3.5 shrink-0" fill="none">
                    <path d="M2.5 8.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-4 max-w-[62ch] text-body text-ink-muted sm:mt-6" data-plans-note="">
        {copy.pricing.note}
      </p>
      <div className="mt-6 grid gap-8 sm:mt-8 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={visual ? "lg:col-span-5" : "lg:col-span-12"}>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <CtaLink href={demoHref}>{copy.cta.primary}</CtaLink>
            {pricingLink ? <TextLink href="/pricing">See pricing</TextLink> : null}
          </div>
        </div>
        {visual ? <div className={visualFromMd ? "hidden md:block lg:col-span-7" : "lg:col-span-7"}>{visual}</div> : null}
      </div>
    </div>
  );
}
