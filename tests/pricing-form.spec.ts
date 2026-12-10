import { expect, test, type Page } from "@playwright/test";
import { copy } from "../src/lib/copy";
import { contactForms } from "../src/lib/contact";
import { solutionHref, solutions } from "../src/lib/catalog";

/**
 * The owner's 2026-12-10 pricing: two plans, Standard and Plus, each card its
 * price, one line and what's included, and one line under both; the pricing
 * questions; step 2 says where orders go; and the call form asks for the phone
 * first. Runs in Chromium and in WebKit on an iPhone (playwright.config.ts).
 * The form tests answer /api/contact in the browser, so nothing is sent; the
 * handler's own checks are in tests/upgrade.spec.ts, beside the stand-in email API.
 */

const c = copy.contact;

/** The owner's plans, 2026-12-10. A test, not copy.ts, holds them so an edit there can't drift unseen. */
const ownerPlans = [
  {
    name: "Standard",
    price: "$99",
    period: "a month",
    summary: "Your website, online ordering, and marketing, built and run for you.",
    items: [
      "Your website on your own web address, with SEO",
      "Online ordering: pickup, scheduled orders, and delivery",
      "Catering requests",
      "Rewards program",
      "POS connection, with orders printing on your kitchen printer",
      "Reports",
      "Email campaigns to your guest list",
      "500 marketing texts a month",
    ],
  },
  {
    name: "Plus",
    price: "$199",
    period: "a month",
    summary: "Standard, with your own app for your customers.",
    lead: "Everything in Standard, plus:",
    items: ["Your own app in the App Store and Google Play", "Push notifications to people who use your app", "2,000 marketing texts a month"],
  },
];
const ownerNote = "Customers pay a 5% service fee at checkout, shown before they pay. No setup fee. No commission. Cancel anytime.";
const ownerFaq = [
  {
    question: "What's the difference between Standard and Plus?",
    answer: "Plus adds your own app in the App Store and Google Play, push notifications to people who use it, and 2,000 marketing texts a month instead of 500.",
  },
  {
    question: "What counts as one text?",
    answer:
      "One text up to 160 characters. A longer text counts as two, and a text with a picture counts as three. Unused texts don't carry over. If you run out, marketing texts pause until next month. Order updates to your customers never count.",
  },
  {
    question: "Do I need to buy hardware?",
    answer: "No. We don't supply a tablet, and you don't need to buy one. WunTab connects to your POS, and your online orders print on your kitchen printer like any other order.",
  },
  { question: "Can customers pay in cash?", answer: "Not today. Orders on your website are paid online at checkout." },
  {
    question: "What if an order is cancelled or refunded?",
    answer: "If an order is cancelled, the customer isn't charged. If you refund an order in full, the customer gets everything back, including the 5%.",
  },
];
const ownerTerms = {
  question: "What exactly are the terms?",
  answer: "Standard is $99 a month and Plus is $199 a month. There is no setup fee and no commission on your orders. Your customers pay a 5% service fee, shown at checkout before they pay.",
};
const ownerMonthly = {
  question: "Is there a monthly fee or a contract?",
  answer: "There is a monthly fee: $99 for Standard or $199 for Plus. There is no contract. You pay month to month and can cancel anytime.",
};
const ownerStep2 = "Orders go into your POS and print on your kitchen printer.";

test("copy: the two plans, the line under them, the pricing questions and step 2 are the owner's words", () => {
  expect(copy.pricing.plans).toEqual(ownerPlans);
  expect(copy.pricing.note).toBe(ownerNote);
  expect(copy.pricing.faq).toEqual(ownerFaq);
  expect({ question: copy.pricing.termsQuestion, answer: copy.pricing.body }).toEqual(ownerTerms);
  expect(copy.faq.items).toContainEqual(ownerMonthly);
  expect(copy.steps.items[1].line).toBe(ownerStep2);
  // Nothing about card processing rates, yearly billing or a "most popular" plan (owner).
  expect(JSON.stringify(copy.pricing)).not.toMatch(/processing|interchange|card rate|year|popular|recommended/i);
});

/** The section that holds the plan cards, on the homepage and on /pricing. */
const plansSection = (page: Page) => page.locator("section", { has: page.locator("[data-plans]") });

/** Every box in the plan cards inside its card, and nothing in the section wider than the screen. */
async function planCards(page: Page) {
  return plansSection(page).evaluate((section) => {
    const list = section.querySelector("[data-plans]")!;
    const cards = [...list.querySelectorAll("[data-plan]")];
    const spill = cards.flatMap((card) => {
      const box = card.getBoundingClientRect();
      return [...card.querySelectorAll("*")]
        .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > box.right + 0.5 || el.getBoundingClientRect().left < box.left - 0.5)
        .map((el) => el.textContent);
    });
    return {
      rects: cards.map((card) => card.getBoundingClientRect().toJSON() as DOMRect),
      list: list.getBoundingClientRect().toJSON() as DOMRect,
      spill,
      wider: [...section.querySelectorAll("*")].filter((el) => el.getBoundingClientRect().right > window.innerWidth + 0.5).map((el) => el.outerHTML.slice(0, 80)),
      page: document.documentElement.scrollWidth,
    };
  });
}

for (const path of ["/", "/pricing"]) {
  test(`${path}: Standard and Plus, stacked on phones (Standard first) and side by side from 768, the line under them, then the receipt`, async ({ page }) => {
    await page.goto(path);
    const cards = plansSection(page).locator("[data-plan]");
    await expect(cards).toHaveCount(2);
    for (const [i, plan] of ownerPlans.entries()) {
      const el = cards.nth(i);
      await expect(el.locator("h2, h3").first()).toHaveText(plan.name);
      await expect(el).toContainText(plan.price);
      await expect(el).toContainText(plan.summary);
      await expect(el.locator("li")).toHaveText(plan.items);
    }
    // Plus's list starts with the owner's lead line.
    const lead = cards.nth(1).getByText(ownerPlans[1].lead!);
    await expect(lead).toBeVisible();
    expect((await lead.boundingBox())!.y).toBeLessThan((await cards.nth(1).locator("li").first().boundingBox())!.y);
    // No "most popular" label, no comparison table in the section.
    await expect(plansSection(page)).not.toContainText(/popular|recommended/i);
    await expect(plansSection(page).locator("table")).toHaveCount(0);
    const note = plansSection(page).locator("[data-plans-note]");
    await expect(note).toHaveText(ownerNote);
    const receipt = plansSection(page).locator('[data-visual="receipt"]');
    await expect(receipt).toHaveCount(1);
    for (const width of [320, 375, 390, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const m = await planCards(page);
      expect(m.spill, `${path} at ${width}`).toEqual([]);
      expect(m.wider, `${path} at ${width}`).toEqual([]);
      expect(m.page, `${path} at ${width}: no sideways scroll`).toBeLessThanOrEqual(width);
      if (width < 768) {
        // Stacked, Standard first, each the full width of the column.
        for (const r of m.rects) {
          expect(Math.abs(r.width - m.list.width), `${path} at ${width}`).toBeLessThan(1);
          expect(Math.abs(r.left - m.list.left)).toBeLessThan(1);
        }
        expect(m.rects[0].bottom).toBeLessThanOrEqual(m.rects[1].top);
      } else {
        // Side by side: same top, Standard on the left, the same width.
        expect(Math.abs(m.rects[0].top - m.rects[1].top), `${path} at ${width}`).toBeLessThan(1);
        expect(m.rects[0].right).toBeLessThanOrEqual(m.rects[1].left);
        expect(Math.abs(m.rects[0].width - m.rects[1].width)).toBeLessThan(1);
      }
      // Readable on a phone: nothing in a card smaller than the small size (14px).
      const sizes = await cards.evaluateAll((els) => els.flatMap((el) => [...el.querySelectorAll("p, li, span, h2, h3")].map((t) => parseFloat(getComputedStyle(t).fontSize))));
      expect(Math.min(...sizes), `${path} at ${width}`).toBeGreaterThanOrEqual(14);
      const n = (await note.boundingBox())!;
      expect(n.y, `${path} at ${width}: the line under the cards`).toBeGreaterThanOrEqual(Math.max(...m.rects.map((x) => x.bottom)));
      if (path === "/" && width < 768) {
        // The homepage shows the receipt from 768 only, to stay under the phone height cap.
        await expect(receipt, `${path} at ${width}`).toBeHidden();
      } else {
        const r = (await receipt.boundingBox())!;
        expect(r.y, `${path} at ${width}: the receipt under the cards`).toBeGreaterThan(Math.max(...m.rects.map((x) => x.bottom)));
      }
    }
  });
}

test("/pricing: the FAQ in the owner's order, word for word, and its FAQPage data is exactly the visible text", async ({ page }) => {
  await page.goto("/pricing");
  // The FAQ is in main; the header's menus are <details> too.
  const questions = await page.locator("main details summary").allTextContents();
  expect(questions.slice(0, 4).map((q) => q.trim())).toEqual([ownerTerms.question, ownerMonthly.question, ownerFaq[0].question, ownerFaq[1].question]);
  for (const item of [ownerTerms, ownerMonthly]) {
    const details = page.locator("details").filter({ has: page.locator("summary", { hasText: item.question }) });
    await details.locator("summary").click();
    await expect(details.locator("p")).toHaveText(item.answer);
  }
  const visible = await page.locator("main details").evaluateAll((els) =>
    els.map((d) => ({ name: d.querySelector("summary")!.textContent!.trim(), text: [...d.querySelectorAll("p")].map((p) => p.textContent).join(" ") })),
  );
  const data = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((el) => JSON.parse(el.textContent ?? "null")));
  const faq = data.flat().find((d) => d?.["@type"] === "FAQPage");
  expect(faq.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => ({ name: q.name, text: q.acceptedAnswer.text }))).toEqual(visible);
});

test("/pricing: the owner's pricing questions, word for word, on the page and in its FAQ data", async ({ page }) => {
  await page.goto("/pricing");
  for (const item of ownerFaq) {
    const details = page.locator("details").filter({ has: page.locator("summary", { hasText: item.question }) });
    await expect(details).toHaveCount(1);
    await details.locator("summary").click();
    await expect(details.locator("p")).toHaveText(item.answer);
  }
  const data = await page.locator('script[type="application/ld+json"]').evaluateAll((els) => els.map((el) => JSON.parse(el.textContent ?? "null")));
  const faq = data.flat().find((d) => d?.["@type"] === "FAQPage");
  for (const item of ownerFaq) {
    expect(faq.mainEntity).toContainEqual({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } });
  }
  await expect(page.locator("main")).not.toContainText(/processing|interchange/i);
});

test("step 2 reads the same wherever the steps are: the homepage and the solution pages", async ({ page }) => {
  for (const [path, id] of [["/", "how-it-works"], [solutionHref(solutions[0].slug), "how"]]) {
    await page.goto(path);
    await expect(page.locator(`#${id} ol > li`).nth(1), path).toContainText(ownerStep2);
  }
});

/** /contact draws its form in the browser; type into React's form, not the placeholder (see tests/inputs.spec.ts). */
async function openContact(page: Page, query: string) {
  await page.goto(`/contact${query}`);
  await page.waitForFunction(() => {
    const box = document.querySelector('input[name="phone"]');
    return !!box && Object.keys(box).some((key) => key.startsWith("__reactProps"));
  });
}

/** The visible boxes in order, with what each is called and whether it is required. */
const boxes = (page: Page) =>
  page.locator("main form").evaluate((form) =>
    [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")]
      .filter((el) => el.type !== "hidden" && !el.closest("[aria-hidden]"))
      .map((el) => {
        // The label's own words, without the box inside it (a textarea's text is its prefilled value).
        const label = el.labels?.[0]?.cloneNode(true) as HTMLLabelElement | undefined;
        label?.querySelectorAll("input, textarea").forEach((box) => box.remove());
        return { name: el.name, label: label?.textContent?.trim(), required: el.required };
      }),
  );

test("the call form is phone-first: name, phone, restaurant required; email and message optional; the message line stays", async ({ page }) => {
  await openContact(page, "?intent=call");
  expect(await boxes(page)).toEqual([
    { name: "name", label: c.fields.name, required: true },
    { name: "phone", label: c.callIntent.phone, required: true },
    { name: "restaurant", label: c.fields.restaurant, required: true },
    { name: "email", label: `${c.fields.email} (optional)`, required: false },
    { name: "message", label: `${c.fields.message} (optional)`, required: false },
  ]);
  expect(contactForms.call.order).toEqual(["name", "phone", "restaurant", "email", "message"]);
  await expect(page.getByLabel(`${c.fields.message} (optional)`)).toHaveValue(c.callIntent.message);
});

test("plain /contact is unchanged: email and message required, phone optional", async ({ page }) => {
  await openContact(page, "");
  expect(await boxes(page)).toEqual([
    { name: "name", label: c.fields.name, required: true },
    { name: "restaurant", label: c.fields.restaurant, required: true },
    { name: "phone", label: `${c.fields.phone} (optional)`, required: false },
    { name: "email", label: c.fields.email, required: true },
    { name: "message", label: c.fields.message, required: true },
  ]);
});

test.describe("the call form's phone", () => {
  let posts: unknown[];
  test.beforeEach(async ({ page, context, browserName }) => {
    posts = [];
    if (browserName === "chromium") await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.route("**/api/contact", async (route) => {
      posts.push(route.request().postDataJSON());
      await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });
    await openContact(page, "?intent=call&restaurant=Palm%20%26%20Stone");
    await page.getByLabel(c.fields.name).fill("Test Owner");
  });

  test("digits only, 10 at most, shown as (305) 555-0123; a pasted +1 (305) 555-0123 becomes the same", async ({ page }) => {
    const phone = page.getByLabel(c.callIntent.phone, { exact: true });
    await expect(phone).toHaveAttribute("type", "tel");
    await expect(phone).toHaveAttribute("inputmode", "numeric");
    await phone.pressSequentially("abc305555012399");
    await expect(phone).toHaveValue("(305) 555-0123");
    await phone.fill("");
    await phone.focus();
    const wrote = await page.evaluate((t) => navigator.clipboard.writeText(t).then(() => true), "+1 (305) 555-0123").catch(() => false);
    if (wrote) await page.keyboard.press("ControlOrMeta+V");
    if (!(await phone.inputValue())) await page.keyboard.insertText("+1 (305) 555-0123");
    await expect(phone).toHaveValue("(305) 555-0123");
  });

  test("left empty, the form doesn't send", async ({ page }) => {
    await page.getByRole("button", { name: c.send }).click();
    const phone = page.getByLabel(c.callIntent.phone, { exact: true });
    expect(await phone.evaluate((el: HTMLInputElement) => el.validity.valueMissing)).toBe(true);
    await expect(page.locator("[data-sent]")).toHaveCount(0);
    expect(posts).toEqual([]);
  });

  test("part of a number says Enter all 10 digits and doesn't send; all 10 send, with no email", async ({ page }) => {
    const phone = page.getByLabel(c.callIntent.phone, { exact: true });
    await phone.pressSequentially("30555");
    await page.getByLabel(c.fields.restaurant).focus();
    await expect(page.locator("[data-phone-error]")).toHaveText(c.phoneIncomplete);
    await expect(phone).toHaveAttribute("aria-invalid", "true");
    await page.getByRole("button", { name: c.send }).click();
    expect(posts).toEqual([]);
    await phone.pressSequentially("50123");
    await expect(page.locator("[data-phone-error]")).toHaveCount(0);
    await page.getByRole("button", { name: c.send }).click();
    await expect(page.locator("[data-sent]")).toHaveText(c.sent);
    expect(posts).toHaveLength(1);
    expect(posts[0]).toMatchObject({ intent: "call", name: "Test Owner", phone: "(305) 555-0123", restaurant: "Palm & Stone", email: "", message: c.callIntent.message });
  });
});
