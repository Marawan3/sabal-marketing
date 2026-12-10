import { expect, test, type Page } from "@playwright/test";
import { copy } from "../src/lib/copy";
import { contactForms } from "../src/lib/contact";
import { solutionHref, solutions } from "../src/lib/catalog";

/**
 * The owner's 2026-12-10 brief, part 1: what WunTab costs, said in three
 * cards; three more pricing questions; step 2 says where orders go; and the
 * call form asks for the phone first. Runs in Chromium and in WebKit on an
 * iPhone (playwright.config.ts). The form tests answer /api/contact in the
 * browser, so nothing is sent; the handler's own checks are in
 * tests/upgrade.spec.ts, beside the stand-in email API.
 */

const c = copy.contact;

/** The owner's words, 2026-12-10, as he wrote them. A test, not copy.ts, holds them so an edit there can't drift unseen. */
const ownerCards = [
  { stat: "$0", line: "WunTab is free for the restaurant." },
  { stat: "No commission", line: "Nothing taken from your sales." },
  { label: "Paid by your customer", stat: "5%", line: "Shown at checkout, before they pay." },
];
const ownerFaq = [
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
const ownerStep2 = "Orders go into your POS and print on your kitchen printer.";

test("copy: the three cards, the three questions and step 2 are the owner's words", () => {
  expect(copy.pricing.cards).toEqual(ownerCards);
  expect(copy.pricing.faq).toEqual(ownerFaq);
  expect(copy.steps.items[1].line).toBe(ownerStep2);
  // Nothing about card processing rates (owner).
  expect(JSON.stringify(copy.pricing)).not.toMatch(/processing|interchange|card rate/i);
});

/** The section that holds the fee cards, on the homepage and on /pricing. */
const feeSection = (page: Page) => page.locator("section", { has: page.locator("[data-fee-cards]") });

/** Every box in the fee cards inside its card, every word inside its box, and nothing in the section wider than the screen. */
async function feeCards(page: Page) {
  return feeSection(page).evaluate((section) => {
    const list = section.querySelector("[data-fee-cards]")!;
    const cards = [...list.querySelectorAll("[data-fee-card]")];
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
      // The section, not the page: this test is about the cards.
      wider: [...section.querySelectorAll("*")].filter((el) => el.getBoundingClientRect().right > window.innerWidth + 0.5).map((el) => el.outerHTML.slice(0, 80)),
    };
  });
}

for (const path of ["/", "/pricing"]) {
  test(`${path}: three fee cards, $0, No commission, 5%, stacked on phones and in a row from 768, with the receipt under them`, async ({ page }) => {
    await page.goto(path);
    const cards = feeSection(page).locator("[data-fee-card]");
    await expect(cards).toHaveCount(3);
    for (const [i, card] of ownerCards.entries()) {
      const el = cards.nth(i);
      await expect(el.locator("p").first()).toHaveText(card.stat);
      await expect(el).toContainText(card.line);
      if (card.label) await expect(el).toContainText(card.label);
    }
    // The 5% card says who pays it, in small type under the figure.
    await expect(cards.nth(2).locator("p").nth(1)).toHaveText(ownerCards[2].label!);
    await expect(cards.nth(2).locator("p").nth(1)).toHaveClass(/text-small/);
    // The receipt is still there, under the cards.
    const receipt = feeSection(page).locator('[data-visual="receipt"]');
    await expect(receipt).toHaveCount(1);
    for (const width of [320, 375, 390, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const m = await feeCards(page);
      expect(m.spill, `${path} at ${width}`).toEqual([]);
      expect(m.wider, `${path} at ${width}`).toEqual([]);
      if (width < 768) {
        // Stacked, each the full width of the column.
        for (const r of m.rects) {
          expect(Math.abs(r.width - m.list.width), `${path} at ${width}`).toBeLessThan(1);
          expect(Math.abs(r.left - m.list.left)).toBeLessThan(1);
        }
        expect(m.rects[0].bottom).toBeLessThanOrEqual(m.rects[1].top);
        expect(m.rects[1].bottom).toBeLessThanOrEqual(m.rects[2].top);
      } else {
        // One row: same top, left to right.
        expect(Math.abs(m.rects[0].top - m.rects[2].top), `${path} at ${width}`).toBeLessThan(1);
        expect(m.rects[0].right).toBeLessThanOrEqual(m.rects[1].left);
        expect(m.rects[1].right).toBeLessThanOrEqual(m.rects[2].left);
      }
      const r = await receipt.boundingBox();
      expect(r!.y, `${path} at ${width}: the receipt under the cards`).toBeGreaterThan(Math.max(...m.rects.map((x) => x.bottom)));
    }
  });
}

test("/pricing: the three new questions, word for word, on the page and in its FAQ data", async ({ page }) => {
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
