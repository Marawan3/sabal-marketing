# Marketing site report log

One entry per PR or report, newest first, in plain language. Each entry says what changed, why, who merged it, and how it was checked.

---

## Platform findings for owner

Recorded 2026-10-02 from the read-only audit of sabal-ros at `92b07e6`. These are for the record only; no action has been taken on them. File:line for each is in `REGISTER.md`.

1. **There is no 5% service fee in checkout.** The total is subtotal − discount + tax + delivery fee + tip (`packages/domain/ordering/order-pricing.ts:352`). The storefront tells diners "No service fee" (`packages/ui/storefront/clean/checkout.tsx:383, 401`). No code bills restaurants either, so in code the platform earns nothing per order.
2. **Card payments run on one platform NMI merchant account.** Money doesn't settle to the restaurant's own account; the dashboard's Payments page says so (`apps/ros/app/(dashboard)/settings/payments/page.tsx:12-15`).
3. **Delivery is DoorDash Drive, sandbox by default.** It works only with platform credentials and a per-location switch that defaults to off (`packages/services/delivery/config.ts:16`, `packages/db/schema/tenancy.ts:175`). Production access isn't provable from code. The diner pays DoorDash's quote unchanged.
4. **Kitchen printing works only through Clover.** Other kitchens get a one-line text message and no printed ticket (`packages/services/printing/kitchen-fulfillment.ts:14-25`).
5. **Catering, careers and contact submissions are stored, but the restaurant isn't told and can't see them.** Only platform admins can (`packages/services/websites/submissions.ts:71-85`).
6. **Possible defect:** on a site with more than one location, storefront checkout always uses the primary location (`apps/sites/app/%5Fsites/[siteId]/(ordering)/order/actions.ts:64, 100`). A test order on a two-location site would confirm it.
7. **The kitchen display works but isn't linked from the dashboard menu.** Staff reach it at `/kds`.
8. **Cancelling an order can text any 10-digit number on the order.** Recorded 2026-10-05 (sabal-ros `815ca6d`). Cancellation sends the customer a text (`apps/ros/server/services/order-cancellation-service.ts:431-433`). The phone check accepts any 10-digit number, including fictional 555 numbers (`packages/services/messaging/customer-sms.ts:42-47`). This doesn't affect the demo seed: it runs on a database branch with a preview that has no Twilio credentials. It would matter if demo data were ever seeded on production, where a staff member cancelling a seeded order would trigger a real send. Fix skipped on the owner's instruction.
9. **Preview and production share one blob storage key.** Recorded 2026-10-05. On the sabal-ros Vercel project, `BLOB_READ_WRITE_TOKEN` is a single variable set for Development, Preview and Production together. An image uploaded from any preview deployment (menu photo, logo, gallery) is written to the same store production serves from. Uploads can also go through a second route, a Vercel OIDC token plus `BLOB_STORE_ID` (`apps/ros/server/storage/gallery-blob.ts:17-22`). Preview has its own `BLOB_STORE_ID` variable, but whether it names a different store wasn't checked, because values weren't decrypted. For the demo seed preview only, both variables are blanked on branch `demo/seed-orders`, so uploads there fail closed. Other previews are unchanged.

---

## Follow-ups

Open items the owner asked to be recorded. Newest first. Strike one through when it's done, with the PR that did it.

1. ~~**Hot Honey Soppressata photo.**~~ Done in PR #50 (2026-10-19): the owner sent the photo, and it's in `public/demo/photos/hot-honey-soppressata-360.webp`. The pizza shows in the Pizzas rows and takes the website's first Featured card. Recorded 2026-10-19 (PR #48).
2. **/about founder section.** Recorded 2026-10-13 (PR #30). Fill `src/lib/founder.ts`: the name, a photo in `public/about/` with its pixel size, and four sentences. It renders nothing until then.
3. ~~**Demo storefront link.**~~ Done in PR #54 (2026-10-19): the owner said demo.wuntab.com is live and ready, so "See a live restaurant" now shows by default. It hides only if `NEXT_PUBLIC_SHOW_DEMO_LINK` is set to `false` (it isn't set in Vercel). Recorded 2026-10-13 (PR #30).
4. **/pricing comparison sources.** Recorded 2026-10-13 (PR #30). The delivery-app cells for customer fees and customer data cite the largest app's help pages. These were read through search results, because help.doordash.com doesn't resolve from the session. Owner to open them and confirm.
5. **Contact form: switch on sending.** Recorded 2026-10-13 (PR #29). /contact works, but it can't send until `CONTACT_EMAIL_API_KEY` (a Resend key for this site only) is set in Vercel. Until then it shows hello@wuntab.com instead. The steps and the DNS records for Namecheap are in the PR #29 description. Careful with Namecheap's Custom MX switch if hello@ uses Namecheap forwarding.
6. ~~**/integrations and the payment account.**~~ Closed in PR #31 (2026-10-13). The owner chose to describe the intended model: each restaurant has its own merchant account with our payment partner and is paid through it, and WunTab takes 5% from the customer at checkout. /integrations' line and the FAQs stay. Per-restaurant merchant accounts are a build commitment in REGISTER.md, next to the 5% fee.
7. ~~**Homepage height at 390: 8,070 px, target under 7,000.**~~ Done in PR #28 (2026-10-13): the outcomes are tabs on phones too, and the homepage is 6,770 px at 390. A test keeps it under 7,000.
8. ~~**Catering visual vs. the product.**~~ Done in PR #26 (2026-10-13): /catering and the homepage row describe the request form. WunTab staff forward every request to the restaurant (owner, 2026-10-13). The homepage tab and /how-it-works say "catering requests".
9. ~~**Receipt visual.**~~ Closed 2026-10-13: the owner is fine with it as an illustration.
10. ~~**Delivery phone examples.**~~ Closed 2026-10-13: the owner is fine with the example fee and address, and with "Tip".
11. ~~**/how-it-works stage visuals.**~~ Done in PR #30 (2026-10-13): "Build the relationship" shows the loyalty reward card, and "Bring them back" shows the customer's confirmation text in the product's own words. The product sends no "ready" text, so the visual doesn't claim one.
12. ~~**Hero: the checkout shows no 5% service fee, while the pricing section says customers pay 5% at checkout.**~~ Done in PR #23 (2026-10-13). The owner decided to add a "Service fee (5%)" line to the phone's checkout, between the subtotal and the total, at 5% of the subtotal ($0.60). The total is now $15.78 everywhere it appears. The live checkout still has no fee (platform finding 1).
13. ~~**Hero: replace the dish photo with the original.**~~ Done in PR #48 (2026-10-19): the meatballs photo is gone with the old menu, and every dish the visuals show has its own photo from the owner's asset zip. Recorded 2026-10-13 (PR #22). The meatballs photo is a 174px crop of the menu-editor screenshot and looks soft in the item sheet. The 1024px original is in the demo's photo storage, which the session couldn't reach. The owner decided on 2026-10-13 to keep the current photo until they send the original. Then swap `public/hero-demo/spiced-lamb-meatballs.webp` and `photoSize` in `src/lib/demo-order.ts`.
14. ~~**Hero: wording.**~~ Closed 2026-10-13. The owner decided to keep the product's own labels ("Add item", "Pay", "Order received", "Ready by").
15. ~~**Retake `order-drawer` once the 5% service fee is in checkout.**~~ Closed by PR #24 (2026-10-13): the site no longer shows screenshots.
16. ~~**The multi-location diagram on `/how-it-works` is cramped on phones.**~~ Done in PR #24 (2026-10-13): the locations stack on phones.
17. ~~**3x retakes of all batch-1 screenshots.**~~ Closed by PR #24 (2026-10-13): screenshots replaced with built visuals; PR #20 closed as superseded.
18. ~~**`analytics.png` retake pending.**~~ Closed by PR #24 (2026-10-13): no screenshots on the site.

---

## 2026-12-10 · PR #72: Two plans, Standard $99 and Plus $199 (merged)

**Merged by:** Claude, on the owner's instruction ("Approved, merge all of 72"). The owner approved in writing the new service fee clause in /terms and /privacy (commit `bd417c4`, "LEGAL DRAFT, needs owner approval") before the merge. Squash commit `0dafc73` on `main`, from branch `claude/wuntab-plans-49dbha`. It carries #71's commit too. CI was green on the merged head (`f353db1`): Vercel, and WebKit iPhone 104 of 104, with and without reduced motion.

**Why:** the owner's pricing decision of 2026-12-10: WunTab is no longer free for the restaurant. Standard is $99 a month and Plus is $199 a month, with no setup fee and no commission. Customers still pay a 5% service fee at checkout.

**What changed:**
- **Two plan cards** on the homepage ("What it costs you") and /pricing, in place of #71's three fee cards (#71's cards never shipped; this branch is built on #71's commit and replaces them). Standard lists everything both plans include and 500 marketing texts a month. Plus starts with "Everything in Standard, plus:" and lists your own app in the App Store and Google Play, push notifications, and 2,000 texts. One note line under both: "Customers pay a 5% service fee at checkout, shown before they pay. No setup fee. No commission. Cancel anytime." Stacked, Standard first, below 768px; side by side from 768px. The homepage shows the receipt from 768px only, to keep the page under the phone height cap; /pricing keeps it at every width.
- **Hero trust line:** "Plans from $99 a month · No commission · No setup fee".
- **Calculator footnote:** "Third-party apps charge 15–30% commission; WunTab charges no commission."
- **/pricing FAQ:** the owner's exact answers to the terms, monthly fee, Standard vs Plus and text-counting questions, in the page's FAQ data too.
- **/pricing metadata:** "Pricing: plans from $99 a month", new description. No $0 anywhere in titles, descriptions or share cards.
- **Every "free for the restaurant" claim replaced**, including the compare row, the beliefs page body and the catalog line. The full list is in the PR.
- **Honesty check:** $99, $199, 500, 2,000, 5%, 160 and two/three are allowed, citing the owner decision; "free for the restaurant", "$0" pricing and "no monthly" are now refused.
- **Legal (separate commit, draft):** the service fee clause now states the two plan prices, month to month, and the 5% customer fee. Before and after are in the PR.

**Checked:** lint, honesty, copy-lint, boundary-check, tsc and the full Chromium suite locally (only the known local legal.spec:52 failure); WebKit iPhone 104 of 104 in CI. No sideways scroll from 320 to 1280. Homepage 6,465px at 375 and 6,424px at 390. Screenshots in `evidence/plans/`.

---

## 2026-12-10 · PR #71: Pricing in three cards, three new pricing questions, and a phone-first call form (closed, shipped inside #72)

**Status:** closed by the owner on 2026-12-10 without merging. Its commit shipped inside PR #72 (`0dafc73`), and #72 replaced its three fee cards with the two plan cards. Before #72: The owner merges with "merge 71". It changes `tests/marketing.spec.ts`, the test that keeps the pricing copy matched to the service fee clause in /terms, so it needs the owner's OK on that test.

**Why:** the owner's brief of 2026-12-10, from a review of other restaurant-software sites: make the price impossible to misread on a phone, say plainly that WunTab supplies no hardware, and make the call form ask for a phone first.

**What changed:**
- **Three fee cards** on the homepage ("What it costs you") and /pricing, in place of the one $0 card: **$0** · WunTab is free for the restaurant. · **No commission** · Nothing taken from your sales. · **5%** *Paid by your customer* · Shown at checkout, before they pay. They stack full width on phones and sit in one row from 768px. White, a 1px ink border, 20px corners, no shadow. The receipt stays, now under the cards.
- **/pricing FAQ:** three new questions, word for word: **Do I need to buy hardware?**, **Can customers pay in cash?**, **What if an order is cancelled or refunded?** They are in the page's FAQ data too.
- **Step 2,** wherever the steps show (homepage and the solution pages): "Orders go into your POS and print on your kitchen printer."
- **No hardware implied:** the kitchen visual's screen-reader text says "on a screen" (was "on a tablet"), and /kitchen-display's **What do I need to run it?** now says "Your own tablet or screen … We don't supply one."
- **Call form (/contact?intent=call):** Your name, **Phone (for the call)**, Restaurant, **Email (optional)**, **Message (optional)**, with the message's prefilled line kept. Name, phone and restaurant are required. The phone works as in PR #69 (digits only, 10 at most, (305) 555-0123, a pasted "+1 (305) 555-0123" becomes 10 digits, **Enter all 10 digits** for part of one).
- **Server:** a call request without 10 US digits is refused with 400 and nothing is sent. Without an email, the email to hello@ says "Email: (not given)" and has no reply-to.
- **Plain /contact is unchanged:** email and message required, phone optional.
- **One place for the rules:** `src/lib/contact.ts` holds `contactForms`, the field order and the required fields for each kind of request. The form and the handler both read it.
- **Docs:** COPY.md, and section 0g of the wuntab-design skill.

**Decisions made:**
1. **Three cards on the homepage.** The skill said the $0 card was the homepage's only card. The three fee cards are now the only cards there (skill section 0g).
2. **"No commission", never "commission-free",** as the skill already says.
3. **The small "Paid by your customer" label sits under the 5%,** so the three big figures line up across the row. The card reads 5%, Paid by your customer, then its line.
4. **The receipt moved out of the card,** under the three cards (beside the two short lines from 1024px). The card's edge-to-edge bleed went with it.
5. **On the homepage, the two short lines under the cards show from 1024px only.** At 375 the three stacked cards made the homepage 6,677px, over the 6,496px cap that `tests/phone.spec.ts` keeps at 375. The cards already say the same. /pricing always shows the lines. The phone cards also have 16px padding and 12px gaps. The homepage is now 6,480px at 375 (main: 6,425).
6. **The row from 768px uses `minmax(min-content, 1fr)`,** so "No commission" never spills out of its card at 768.
7. **The phone label stays "Phone (for the call)".** The email and the message get " (optional)".
8. **An empty phone uses the browser's own required check;** **Enter all 10 digits** is for part of a number, as in PR #69.
9. **Without an email, no reply-to,** and the email text says "(not given)".
10. **Left as they are:** the kitchen band and the POS-fallback lines on /how-it-works and /integrations ("If your POS isn't compatible, orders go to a kitchen printer"). They don't imply we supply hardware.
11. **The 4px sideways overflow of the header at 320** is older than this PR. The Spanish PR fixes it, with the overflow test the owner asked for.

**How it was checked:**
- **New tests** (`tests/pricing-form.spec.ts`, in Chromium and WebKit iPhone): the copy is the owner's words; the three cards at 320, 375, 768, 1024 and 1280 (stacked, then in a row, nothing spilling, the receipt under them) on both pages; the three questions on /pricing and in its FAQ data; step 2 on the homepage and the solution pages; the field order and required fields of both forms; the call form's phone, empty, partial and whole, sending with no email.
- **New tests in `upgrade.spec.ts`,** against the stand-in email server: a call request needs a name, a restaurant and 10 US digits, and may leave email and message empty; a plain message still needs the email and the message; the form and the handler read the same rules.
- **Changed tests:** `design.spec.ts` (three fee cards), `fill.spec.ts` (title), `marketing.spec.ts` (the /terms match: the cards are the owner's three, the short lines are unchanged, and every card and line is in the HTML of `/` and `/pricing`).
- **Locally:** `npm run lint`, honesty, copy-lint, boundary-check, `tsc --noEmit` and `next build` pass. The full suite in Chromium, with and without reduced motion: 200 passed, 1 skipped, 1 failed. The failure is `legal.spec.ts:52`, which fails the same way on `main` locally: it needs the production indexing setting, and CI doesn't run it. WebKit iPhone runs in CI.
- **Screenshots** in `evidence/pricing-clarity/`, before and after, at 375 and 1280: the homepage pricing, the /pricing cards, the /pricing FAQ and the call form with its phone error.

---

## 2026-11-19 · PR #69: Every input is type-validated: the phone, the calculator, the hero's name (merged)

**Merged by:** Claude, on the owner's instruction ("merge 69"). Squash commit `1f7493a` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green on the merged head (`570f40a`): Vercel, and WebKit iPhone 93 of 93, with and without reduced motion.

**Why:** the owner's standing rule (2026-11-18): every input is type-validated. The browser enforces the rule as people type or paste, and the server checks again with the same rule. A tester found that the /contact phone field took letters, and the handler took any 40 characters as a phone.

**What changed:**
- **Shared rules** (`src/lib/input-rules.ts`). The forms, the contact handler and the tests all import this file. Each rule has `filter` (what a keystroke, paste or autofill leaves), `parse` (the stored value, or null) and `format` (how it shows):
  - **US phone:** digits only, at most 10. A pasted "+1 (305) 555-0123" or "13055550123" is the same 10 digits, shown as (305) 555-0123.
  - **Whole number** (min, max) and **dollar amount** (digits and one point, at most two decimals, min, max).
  - **Bounded text:** a maximum length, with control characters taken out.
- **One box for all of them** (`src/components/rule-input.tsx`). `RuleInput` and `RuleTextarea` run the rule on every change. The caret stays among the characters that stayed, and the box's text is only rewritten when the rule changed it.
- **/contact:**
  - **Phone:** formatted while you type, with `type="tel"`, `inputMode="numeric"` and `autoComplete="tel"`. Left with part of a number, **Enter all 10 digits** shows under the box, with `aria-invalid` and `aria-describedby`, and the message isn't sent.
  - **Handler** (`readContact`): it refuses a phone that isn't 10 US digits, and stores and emails it as (305) 555-0123. Name, restaurant and message have control characters taken out and keep their limits. The email keeps its current check.
  - **maxLength:** every box carries it, from `contactLimits`.
- **Savings calculator:**
  - **Orders a week:** a whole number, digits only, 4 digits at most.
  - **Average order:** up to $999.99 with two decimals, and a keypad with a decimal point (`inputMode="decimal"`).
  - The example (60 at $30) and the result logic are unchanged.
- **Hero:** the restaurant name box holds 80 characters at most, and control characters come out in the box and again before the name goes into the link (`demoHrefWithName`).
- **Guard** (`tests/inputs.spec.ts`): it fails on any `<input>` or `<textarea>` in `src/` with neither a maxLength nor a shared rule, and on any `type="number"`. It reads the source, and it also visits every page in a browser. The hidden `intent` field and the `website` trap are exempt by name. WebKit iPhone runs this file on every pull request, so CI runs the guard.
- **wuntab-design skill:** the rule is in the do/don't list.
- **Unchanged:** copy, layout and colors, apart from the new error line.

**Decisions made:**
1. **A leading 1 is the country code.** No US area code starts with 1, so the box and the server drop it. Typing "1" first leaves the box empty, and "1305..." shows (305...
2. **The server refuses a phone with any letter in it,** even one with 10 digits left over ("abc3055550123"). It allows only digits, spaces, ( ) - . and +. The box never sends letters, so only a hand-made request meets this.
3. **The phone box's maxLength stays 40.** The box itself never holds more than 14 characters ("(305) 555-0123"). The 40 is room for a pasted "+1 (305) 555-0123" to arrive whole: a maxLength of 14 would cut that paste before the rule reads it. The server refuses more than 40 characters before it reads the digits.
4. **While typing, the phone shows what it has:** "(3", "(305", "(305) 5", "(305) 555-0". Backspace or Delete over a ( ) - or space also takes the digit beside it, so the box never looks stuck.
5. **When the error line shows:** when you move on to another box with part of a number, or press Send. It doesn't show when you tap Send straight from the phone box. If it did, the line would push Send down under your finger and the press could be lost; Send's own check shows the line and puts the cursor back in the phone box instead. Tapping blank space doesn't show it either; Send will.
6. **The error line is ink, weight 500, 14px.** No new color: the palette has no red, and the retired tomato fails AA contrast at 14px.
7. **Calculator bounds:**
   - **Orders a week:** whole, 0 to 9,999.
   - **Average order:** $0 to $999.99.

   The range still shows only when both are above 0, as before.
8. **The calculator boxes have no maxLength;** the rules cap them. A maxLength would cut a paste like "$1,250.00" before the rule reads it. When a box is full, a digit typed at the end is dropped. A digit typed earlier pushes the last one off, as in the phone.
9. **Text:**
   - **On one line,** a pasted line break or tab becomes a space ("Palm[tab]Stone" becomes "Palm Stone", not "PalmStone"). Other control characters are dropped.
   - **In the message,** line breaks stay. A Windows line break (\r\n) becomes one \n, so the 4,000 limit counts each line break once. Before, a message near the limit with many line breaks could be refused.
   - **Too long:** text over its limit after the control characters come out is still refused, not cut.
10. **The hero's link** now holds 80 characters of the name (it was 120), the box's own limit. /contact's `?restaurant` goes through the Restaurant box's rule (control characters out, 160 at most).
11. **Mid-composition** (accents, another language's keyboard), the box is left alone, and the rule runs when the composition ends. Text typed before the page's script loads gets the rule as soon as it does.
12. **The email's check is unchanged,** as asked. Its pattern only refuses spaces and @, so a control character would pass it; see the PR for a question on that.

**How it was checked:**
- **Red first:** the new tests ran against `main`'s code (`306921d`) before the fix. 11 of the 12 in `tests/inputs.spec.ts` failed, and so did the 2 new or changed tests in `upgrade.spec.ts`. The one that passed tests only the new rules file.
- **New tests** (`tests/inputs.spec.ts`, in Chromium and WebKit iPhone):
  - **Phone:** typing "abc305555012399" shows (305) 555-0123. Pasting "+1 (305) 555-0123" or "13055550123" shows the same. Letters alone leave the box empty.
  - **Caret:** the caret stays put when typing and deleting in the middle, and over the ( ) - and space.
  - **Error line:** shown when the box is left with part of a number, with `aria-invalid`, `aria-describedby` and the description read out. It goes when the number is whole or the box is empty. Send with part of a number posts nothing and puts focus back on the box.
  - **Calculator:** typing "6a0.5e" in orders gives 605, and "30.999" in average order gives 30.99. "-12345" gives 1234, and "1000" gives 100. The result follows.
  - **Hero:** maxLength 80, and control characters stay out of the link.
  - **Guard:** the source scan and every page in a browser.
  - **Rules:** unit checks of every rule, and of the handler's check.
- **New test in `upgrade.spec.ts`,** against the stand-in email server:
  - phones "abc1234567", "305555012", "30555501234" and "305-555-0123 ext 4" are refused with 400 and nothing is sent;
  - "3055550123" and "+1 (305) 555-0123" are emailed as (305) 555-0123;
  - control characters come out of the name, restaurant and message.
- **Local suite:** 188 passed, 1 skipped. Lint, `tsc`, honesty, copy-lint and boundary-check pass.
- **First WebKit run:** 2 of the phone tests failed, with an empty box after typing.
  - **Cause:** /contact's form is drawn in the browser once the page's script reads the address. React takes away the placeholder form the server sent and draws its own, and the WebKit runner had typed into the placeholder.
  - **Fix:** the tests now wait for React's form before typing.
  - **The older issue it shows:** anything typed on /contact before the page's script has run is lost. That has been true on `main` since 2026-10-19, when /contact started reading `?intent` and `?restaurant`. It's raised on the PR, not fixed here.
- **WebKit iPhone:** 93 of 93 on the merged head, with and without reduced motion, all 12 input tests included. The paste test there used the real clipboard.
- **POST probe on the PR's Preview** (`570f40a`, 2026-11-19 at about 02:18 UTC):
  - phone "abc1234567": refused with 400 (`field: phone`), and nothing was sent;
  - phone "3055550123": accepted with 200. One real email went to hello@wuntab.com, subject "Website message: PR 69 probe, WunTab test", with hello@ as the reply-to. The session can't read the inbox; the owner checks that its Phone line reads (305) 555-0123.
- **Evidence:** `docs/marketing-site/evidence/inputs/`, before beside after:
  - the contact form at 390 and 1280 with "abc305555" typed in the phone;
  - the calculator at 390 with "6a0.5e" and "30.999" typed.

---

## 2026-10-21 · PR #67: Menu names, round 2: "Your website", "Your orders", "Your kitchen", and Loyalty Program (merged)

**Merged by:** Claude, on the owner's instruction ("merge 67"). Squash commit `a7ccc3c` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green on the merged head (`53a214d`): Vercel, and WebKit iPhone 81 of 81, with and without reduced motion.

**Why:** the owner thought the 2026-10-20 headings read too much like a competitor's: "Run the restaurant" against their "Run your restaurant", and the same verb-plus-outcome format (2026-10-21).

**What changed:**
- **New groups,** in `productGroups` (`catalog.ts`), the one list the desktop menu, the phone menu and both footers read:
  - "Your website": Restaurant Websites, Online Menu, Restaurant SEO, Loyalty Program;
  - "Your orders": Online Ordering, Delivery, Catering, Recommended Add-ons, Payments;
  - "Your kitchen": Order Management, Kitchen Display, Menu Management, Integrations.

  The footer is those three, then Solutions and Company.
- **Loyalty & Rewards is now Loyalty Program** wherever its name shows: the menus, the footers, the page's title ("Loyalty Program: Give regulars a reason to come back.") and Works with. The URL stays /loyalty, and every other page name is unchanged.
  - **The H1:** /loyalty's H1 is its headline, "Give regulars a reason to come back.", as on every product page. It never showed the name, so it didn't change.
  - **SPEC.md** keeps the old name; it's the original spec.
- **Desktop Product panel:**
  - **Descriptions:** under each name, the page's one line from the catalog, in the small size (14px), ink-muted.
  - **Icons:** each sits on its name's first line.
  - **Wrapping:** names never wrap from 1024 to 1440, and a description takes one or two lines. The descriptions don't count toward a column's width, so the names alone set it.
  - **Gaps:** below 1200px the columns sit 16px apart instead of 24px. At 1024, "Built so search engines read your menu." needs 152px for two lines and had 149px.
  - **Unchanged:** the demo card and the bottom row.
  - **Height at 1280:** 562px, up from 421px. It's the same at 1024 and 1440.
- **Phone menu:** the three new headings, with names only and no descriptions. Otherwise unchanged.
- **Kept:** the icons, the text sizes (every menu text is on the five sizes) and the close-on-navigation fix from #65.

**How it was checked:**
- **Updated tests:**
  - the groups and their order;
  - every row's name and its one line from the catalog;
  - the panel test from 1024 to 1440: names on one line, descriptions on one or two, 14px in ink-muted under the name, and icons on the name's first line within 1px;
  - the phone menu, phone header, navigation and footer tests that named the old headings;
  - the phone-menu tests from #65, which now open "Your website" and "Your orders".
- **New test:** /loyalty's title starts "Loyalty Program:".
  - **The four links to /loyalty** (desktop menu, phone menu, both footers) say "Loyalty Program", and so does /online-ordering's Works with link.
  - **The old name** is in none of /, /loyalty, /online-ordering, /pricing and /how-it-works.
- **Local suite:** 175 passed, 1 skipped. Lint, `tsc`, honesty, copy-lint, boundary-check and `motion --check` pass.
- **WebKit iPhone:** 81 of 81, with and without reduced motion.
- **Evidence:** `docs/marketing-site/evidence/menu-names/`:
  - before over after: the Product menu at 1024, 1280 and 1440, and the footer at 1280;
  - before beside after: the phone menu and the footer at 375.

---

## 2026-10-21 · PR #65: Menus close when you pick a page (merged)

**Merged by:** Claude, on the owner's instruction ("merge 65"). Squash commit `3f6d317` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green on the merged head (`8031a30`): Vercel, and WebKit iPhone 81 of 81, with and without reduced motion.

**The bug** (owner, 2026-10-21, reproduced on wuntab.com): menus stayed open after you picked a page.
- **Phones:** tapping a page in the menu changed the URL and loaded the page, but the menu stayed over it (`details.mobile-nav` still open). The page couldn't scroll (`html` stayed `overflow: hidden`) until you tapped X.
- **Desktop:** clicking an item in Product changed the page, but the panel stayed open (`aria-expanded="true"`) until the mouse left. On touch screens from 1024px it stayed open.
- **Cause:** the header stays mounted across client-side navigation, and nothing closed either menu when a link was chosen or the route changed.

**What changed:**
- **Phone menu** (`src/components/mobile-menu.tsx`): a small client wrapper around the same `<details>`, so the menu still opens and closes without JavaScript. It closes the menu, and any group left open:
  - when a link inside it is chosen: another page, the page you're on, a #hash, or the demo restaurant in a new tab;
  - when the route changes, which covers the browser's back and forward buttons;
  - on Escape, which also puts focus on the menu button, as the desktop menus do.

  The page scrolls again straight away, because the scroll lock in `globals.css` only holds while the `<details>` is open.
- **Desktop menus** (Product, Solutions, Company): the open panel closes when an item is clicked or tapped, and when the route changes. Focus isn't handed back to the menu button after a link; that's only for Escape.
- **Unchanged:** how the menus look, hover to open, and the Escape fix from #63.

**How it was checked:**
- **Red first:** each new test failed on `main` (`f4fe791`) before the fix. In every case the menu was still open, or `aria-expanded` was still "true".
- **New tests in `tests/phone.spec.ts`** (WebKit iPhone runs these, with and without reduced motion):
  - **Tapping a product page in the menu:** the URL changes, the menu and its groups are closed, and the page isn't locked. The new page's H1 is what's on screen, and in Chromium a wheel scrolls the page.
  - **On /pricing, tapping Pricing:** the menu closes. Tapping the demo restaurant, which opens a new tab, closes it too. The test blocks that tab's request, so it doesn't leave this site.
  - **Back after a menu tap,** with the menu opened again on the new page: it's closed on the page before.
  - **Escape:** it closes the menu and focus lands on the menu button.
- **New tests in `tests/menu.spec.ts`:**
  - clicking an item in each of Product, Solutions and Company closes the panel; `aria-expanded` is "false" on the new page, and focus isn't on the menu button;
  - on a touch screen at 1024, tapping an item closes the panel.
- **Local suite:** 174 passed, 1 skipped. Lint, `tsc`, honesty, copy-lint, boundary-check and `motion --check` pass.
- **WebKit iPhone:** 81 of 81, with and without reduced motion, all four new phone-menu tests included.

---

## 2026-10-20 · PR #63: Header menus, option A: every product page with an icon, under three outcome headings (merged)

**Merged by:** Claude, on the owner's instruction ("merge 63"), after the owner reviewed the preview at 1280 and 375 and asked for the second round below. Squash commit `d27afbc` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green on the merged head (`c8c2c56`): Vercel, and WebKit iPhone 73 of 73, with and without reduced motion.

**Why:** the owner chose option A from the "WunTab submenu options" canvas (2026-10-20).

**What changed:**
- **One list:** `productGroups` in `catalog.ts` replaces `megaMenu` and the four pillars in the menus.
  - **The groups, in order:**
    - "Sell directly": Online Ordering, Online Menu, Delivery, Catering, Recommended Add-ons;
    - "Get found and come back": Restaurant Websites, Restaurant SEO, Loyalty & Rewards;
    - "Run the restaurant": Order Management, Menu Management, Kitchen Display, Payments, Integrations.
  - **All 13 built pages:** the six secondary pages joined the menu. This reverses the 2026-10-13 rule, with the owner's approval.
  - **Who reads it:** the desktop Product menu, the phone menu, the desktop footer and the phone footer, so they can't drift. The footer is now five groups: the three, then Solutions and Company.
  - **Unbuilt pages** stay out everywhere.
  - **Removed as unused:** `megaMenu`, `byPillar`, the `pillars` record and each product's `inMenu`. The products keep their spec `pillar`.
- **Icons:** the owner's 17, as JSX in `src/components/nav-icon.tsx`.
  - **How they're drawn:** no icon library, no `dangerouslySetInnerHTML`. viewBox 0 0 24 24, stroke 1.75, round caps and joins, `aria-hidden`.
  - **Colour:** navy, never saffron.
  - **Size:** 20px on desktop, 22px on phones.
  - **Which:** one per product page, and storefront, stopwatch, fork and knife, and two pins for the solutions.
- **Desktop Product panel:**
  - **Layout:** the three groups as columns, then the demo card. The card is 300px from 1200px and narrows to 240px from 1024 to 1199, where 300 would leave the columns too narrow. Each column is at least as wide as its longest name.
  - **Rows:** 44px, with the icon 20px, a 12px gap, and the name in the small size (14px) at weight 500. No descriptions.
  - **Headings:** the small size, weight 600, ink-muted.
  - **Card:** warm #F7F3EC, radius 16.
    - The demo photo at 300×150, lazy.
    - "Demo restaurant", "Palm&Stone Pizza", "Order like a guest and see what your customers get. Orders here aren't real.", and "See a live restaurant" with the new-tab icon.
    - It opens in a new tab, and it's absent when the demo link is off.
  - **Bottom row:** under a hairline, "New to WunTab?", then "See how it works" and "Pricing", with drawn arrows.
- **Solutions menu:** each page with its icon and its one line.
- **Phone menu:** the three headings as accordions, icons at 22px, 48px rows. Before Get Started, a compact demo row replaces the plain link: an 88px thumbnail, "Demo restaurant · Palm&Stone Pizza" and "See a live restaurant ↗". Below a 394px screen that first line is two lines, with the dot hidden.
- **Keyboard fix:** Escape from inside an open menu used to hand focus back to its button, which opened the menu again. It now stays closed. This was the case before this change too, but no test pressed Escape from inside the panel.

**Second round (owner's review on the preview at 1280 and 375, 2026-10-20):**
- **Type sizes:** every piece of menu text is now on the five sizes. The first version used 15px for names and 13px for headings, from the brief, and both were outside the scale.
  - **Names and headings:** item names and group headings are the small size (14px); headings are weight 600, ink-muted.
  - **The card:** "Demo restaurant" and the link are 14px. The title stays the body size (18px at desktop), which was already on the scale.
  - **Solutions names** are 14px too.
  - **The check:** a new test opens each menu at 1024, 1280 and 1440, and every phone group at 375, and checks every visible text against the scale. It failed on the first version, on "Sell directly" at 13px, and passes now.
  - **No wrapping:** no label wraps from 1024 to 1440 after the change.
- **No arrow keys:** the menu never had them. The owner said Tab and Escape are enough.
- **The Escape fix and its test** stay.
- **Solutions and Company on phones** stay as they were, with no icons, as the brief says ("everything else stays as today").

**Footer heights:** 533px at 1280 (unchanged); 441px at 375, down from 490px (five groups instead of six).

**How it was checked:**
- **New tests** (`tests/menu.spec.ts`):
  - the three groups hold the 13 built pages once each, in order, and the Product menu, the phone menu, the desktop footer and the phone footer show the same groups and pages;
  - every menu item has exactly one icon, the right page link, and the owner's shapes and attributes, in navy;
  - from 1024 to 1440 (1024, 1100, 1199, 1200, 1280, 1440) no name wraps, rows are 44px, the card is 300 or 240px, and the panel fits the window;
  - the demo card's photo, text, link and new tab;
  - the keyboard, from inside the panel.
- **The demo-off path:** run on a build with `NEXT_PUBLIC_SHOW_DEMO_LINK=false`. The card and every demo.wuntab.com link are gone, and the panel's columns still fit.
- **Phone menu test** (`tests/phone.spec.ts`, so WebKit on an iPhone profile runs it too), at 320, 360, 375, 390 and 430:
  - the accordions, the 22px icons and the 48px rows;
  - the demo row's photo and its place above Get Started;
  - its first line never breaks inside the name or ends on the dot.
- **Updated tests:**
  - `fill.spec` (the secondary pages are now in the menu);
  - the menu's link count;
  - the phone menu's headings;
  - the footer's five groups;
  - the screenshot run's group name.
- **One test changed how it runs:** the contrast scan's planted probe now goes in after React has hydrated `<main>`. Before that, hydration replaced `<main>` and dropped the probe; the page itself logs no hydration error.
- **Local suite:** 164 passed, 1 skipped, after the second round. Lint, `tsc`, honesty, copy-lint, boundary-check and `motion --check` pass.
- **Evidence:** `docs/marketing-site/evidence/menu/`, before over after:
  - the Product and Solutions menus open at 1024, 1280 and 1440;
  - the phone menu at 375, closed and with the first group open;
  - the footer at 375 and 1280;
  - after only: the Product menu with the demo link off.

---

## 2026-10-20 · PR #62: "Restaurant OS" leaves the orders-dashboard picture, and its mark reads "WunTab" (the owner merges)

**What changed.**
- The orders-dashboard picture drew a second line, "Restaurant OS", under the WUNTAB mark in its sidebar (`src/components/visuals/orders-dashboard.tsx:37`). That line is gone, so the mark stands alone, as it now does in the product's own sidebar (sabal-ros #552).
- The mark's text reads "WunTab", as the real logo does (owner, 2026-10-20: "the mock's logo text 'WUNTAB' → 'WunTab', matching the real logo"). The 0.08em tracking that suited the capitals is dropped. This settles the 2026-10-20 note below that the visual's "WUNTAB" would follow the product's sidebar.
- **Where a visitor sees it.** The sidebar draws only when the picture has 900px or more (`visuals.module.css`, the `@container (max-width: 899px)` rule). Measured on every sitemap page at 2560px wide: only `/order-management` and `/solutions/quick-service` (960px) show it; the homepage (336px) and `/how-it-works` (513px) hide it.

**Why.** Owner, 2026-10-20: "Remove 'Restaurant OS' from everything users can see … the marketing site … I'll merge."

**Guard.** `scripts/copy-lint.mjs` now bans `/restaurant[\s-]?os\b/i` across `src/`. It failed on this line before the change and passes after.

**Checks.** `npm run copy-lint`, `npm run honesty`, `npm run boundary-check` and `tsc --noEmit` pass. Before/after of the mark on `/order-management` at 1280 and 1440 were taken against `next dev`. The published legal text (`src/lib/legal.ts`) never said "ROS". The `legal/*.md` drafts, the lawyer notes and `HANDOFF.md` aren't rendered and are unchanged.

**Done by** the sabal-ros UI agent, on the owner's instruction. One line, outside this site's usual lane, and stated here for that reason.

---

## 2026-10-20 · PR #60: The desktop footer becomes the six groups, with a bottom bar (merged)

**Merged by:** Claude, on the owner's instruction ("merge 60"). Squash commit `3676666` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green on the merged head (`6ca922a`): Vercel, and WebKit iPhone 71 of 71, with and without reduced motion.

**Why:** at 1280 the footer was 1,013px tall: one "Product" column of 15 links next to three short ones (owner, 2026-10-20).

**What changed:**
- **Six groups from 768px:** Sell, Grow, Operate, Scale, Solutions, Company, as on phones and in the mega-menu.
  - **One list:** the columns and the phone groups both come from one list in `site-footer.tsx` (`footerGroups`, which was `phoneGroups`). A new page lands in the same group on every screen, and the two can't drift.
  - **Company:** How it works, Pricing, About, Contact, then Live demo restaurant, in a new tab with the new-tab icon, as on phones. How it works and Pricing left Product, which is gone.
- **Layout:**
  - **From 1024px:** one row of six columns, one link per line.
  - **From 768 to 1023px:** two rows of three, Sell, Grow, Operate, then Scale, Solutions, Company.
- **Column widths:** from 1024px each column is as wide as its longest name, and the spare width goes between the columns.
  - **Why not equal columns:** six equal columns at 1024 would be 135px each. That's too narrow for "Recommended Add-ons" (157px), "Restaurant Websites" (138px), "Live demo restaurant" with its icon (about 159px) and "Multi-Location Restaurants" (180px).
  - **Result:** no name was shortened. The gaps are about 18px at 1024 and 37px from 1280.
- **Bottom bar, under a hairline:** the logo, hello@wuntab.com and **Send a message** (to /contact) on the left, and "Terms · Privacy · © 2026 WunTab" on the right. The Legal column is gone.
- **One label:** the footer's link said "Or send a message"; it now says "Send a message", as the owner wrote. It has its own copy key, `copy.footer.message`. The final band and /about keep "Or send a message", where it follows a button.
- **Terms and Privacy:** still one element in the page. The phone footer's last row is the same element as the bottom bar's right end from 768px, so `legal.spec.ts`'s count (one link to each in the footer, visible or not) didn't change.
- **Unchanged:**
  - navy, white links, headings white at 75%, 44px link rows;
  - the secondary pages, still linked once in view (`fill.spec.ts`).
- **The phone footer is identical, pixel for pixel.** Closed at 320, 375, 414 and 767, and at 375 with each of the six groups open, no pixel differs.

**Footer heights (Chromium):**

| Width | Before | After |
| --- | --- | --- |
| 1024, 1280, 1440 | 1,013px | **533px** |
| 768 | 638px | 742px |
| 375 | 490px | 490px |

At 768 it's taller: the old layout ran each column's links together in rows, and now they're one per line in two rows of three.

**How it was checked:**
- **New test** (`tests/phone.spec.ts`), at 768, 900, 1023, 1024, 1280 and 1440:
  - the six columns carry the phone groups' titles;
  - each column has its phone group's links, the same addresses and names in the same order;
  - the links that show are exactly those, plus Terms, Privacy, the address and the contact form;
  - headings are white at 75%, and links are white, 44px tall, one per line;
  - no name wraps, and no column runs into the next;
  - it's one row from 1024px, and two rows of three below;
  - Company ends with the demo restaurant in a new tab;
  - the bottom bar is under a hairline: the logo, address and "Send a message" on the left, the legal row on the right, all on one line;
  - nothing scrolls sideways;
  - the footer at 1280 is 560px or less.
- **The test can fail:** with six equal columns it fails at 1024, where "Recommended Add-ons" wraps.
- **Updated tests:**
  - the footer titles in the navigation test;
  - the footer's label in the final band test;
  - the phone footer test's "no Send a message on phones".
- **Local suite:** 156 passed, 1 skipped. Lint, `tsc`, honesty, copy-lint, boundary-check and `motion --check` pass.
- **WebKit iPhone:** 71 of 71, with and without reduced motion, including the new footer test.
- **No sideways scrolling:** all 24 pages at 375, 768, 1024, 1280 and 1440 scroll sideways nowhere (a one-off check of every page in the sitemap, plus /terms, /privacy and /contact).
- **Evidence:** `docs/marketing-site/evidence/desktop-footer/` has before over after at 768, 1024, 1280 and 1440, and before beside after at 375.

---

## 2026-10-20 · PR #58: Brand pass: navy and saffron, the WunTab wordmark, a calmer first phone screen (merged)

**Merged by:** Claude, on the owner's instruction ("merge 58"), after the owner reviewed the preview at 375 and 1280 and asked for the second round below. Squash commit `618b58c` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green on the merged head (`4b42df1`): Vercel, and WebKit iPhone 71 of 71, with and without reduced motion.

**Why:** the owner approved option B of the "WunTab brand and color audit" (2026-10-20):
- navy becomes the one dark and saffron the one accent;
- one warm neutral replaces the cool grey-blue panels;
- the wordmark is redrawn in the site's own font;
- the first phone screen is calmed down.

**What changed:**

**Colors.** Old and new tokens are in `brand.ts`, `globals.css` and the design skill's palette section (dated today).
- **Panels and toned sections:** the panels behind the visuals (mist #E6E9EF) and the calculator, /about and product "What's included" sections (warm #FAF7F2) are one warm neutral, `panel` #F7F3EC. Both old tokens are retired.
- **Lines:** hairlines and dividers are `rule` #E8E1D5.
- **Hover fills:** these were mist and are now the panel neutral (the menus' hover and open states).
- **Footer:** navy #13213C, was ink. Links are white, and secondary text is white at 75% (9.5:1).
- **Dark-filled buttons:** navy with white text (16.0:1), with a deeper navy (#0B1528) on hover. That's the final band's Get Started, and the organization box in the multi-location diagram.
- **Saffron** fills only buttons, the hero panel and the final band. These became navy:
  - the "How it works" step numbers, now navy outline circles with navy numerals, on the homepage and /how-it-works;
  - the product pages' flow diagram: its numbers are outlined, its lit nodes navy with white icons, its line navy;
  - the trust line's dot.
- **Saffron that stays:**
  - **Interactive elements:** the skip link (a button), the focus ring on navy (8.0:1) and the text-selection highlight.
  - **Logo:** the tile on navy.
- **The visuals' insides don't change.** The restaurant's and the dashboard's screens keep the old cool grey as their own `--vis-mist`. Only the panel behind them and the pause button's hover follow the new palette.

**Logo.** The tile is unchanged: geometry, navy, saffron, favicon and app icon. The wordmark changed:
- **New wordmark:** "WunTab" in Archivo, weight 750, width 110%, tracking -0.02em, outlined from the site's own Archivo file with its kerning by `scripts/wordmark.py` into `src/lib/wordmark.ts`. It replaces WUNTAB in Bricolage caps.
- **Size:** its capitals are 16px at logo size 28 and span exactly the W in the tile, peak to valleys, so they sit on the tile's optical centre (the W's centre, 12.75px down). It's 98px wide (WUNTAB was 94.5), with the same 14px gap.
- **Colors:** ink on light; on the navy footer it's white, with the saffron tile and navy W.
- **Where:** the header, the mobile menu (its header), the footer, and the OG images for /, /terms and /privacy (the image, not their wording).
- **Removed:** `public/logo-mark.png`, the old blue "S", is deleted, and /logo-mark.png now returns 404.

**The name.** Changed to "WunTab":
- the OG image's "WUNTAB";
- the logo's outlines;
- `public/logo.svg`'s label ("Wuntab");
- comments in `brand.ts` and `logo.tsx`.

Left as they are:
- **Legal pages:** the 28 "Wuntab" in `src/lib/legal.ts` are the approved entity wording and its defined name, and need the owner's written approval to change.
- **Dashboard visual:** "WUNTAB" in its sidebar depicts the product's own sidebar. The owner said to leave it for now (2026-10-20). It will follow the product's sidebar once the dashboard color pass lands.
- **Demo banner:** its "Wuntab" is in the product repo, not this one.

**First phone screen.**
- **The $0 card is gone.** It sat under the name box ("$0/month for the restaurant. Customers pay 5% at checkout.").
- **New trust line:** "$0 for the restaurant · Customers pay 5% at checkout · No lock-in", so the 5% stays in the hero and matches /terms. Each fact stays whole, and a dot never starts or ends a line (see the second round below).
- **"Your customers, your data."** It moved to the founding section as its fourth line. Its three lines are what a restaurant gets by joining early, and owning its customer list belongs with them. The section is four across from 1024px and two by two from 640px.
- **The H1** is still 4 lines at 360 and 375.

**Heights at 375 (Chromium):** the homepage went from 6,496 to 6,467px. At 1280 it went from 9,434 to 9,402px.

**Second round (owner's review on the preview at 375 and 1280, 2026-10-20):**
- **OG images:** the title on /, /terms and /privacy is set in Archivo at the H1's weight (750) and width (110%), at the H1's tracking (-0.025em).
  - The face is a static TTF, `assets/og/archivo-750-110.ttf` (41KB), instanced from the site's own Archivo file with fontTools by `scripts/og-font.py`, because the image renderer can't read WOFF2.
  - Archivo's license (SIL Open Font License) is next to it in `assets/og/OFL.txt`.
  - The saffron bar and the new lockup are kept.
- **Trust line on phones:**
  - **What changed:** "$0 for the restaurant" is on its own line, with the dot after it hidden, and "Customers pay 5% at checkout · No lock-in" is the second line. It's still one line on desktop.
  - **Where it splits:** the owner asked for the split below 480px. The whole line is 452px wide and needs a screen 484px wide with its margins, so the split runs to 519px, with one line from 520px.
  - **Narrowest screens:** below 340px the second line no longer fits beside its dot, so each fact gets its own line, with no dots.
  - **The rule:** a dot never starts or ends a line at any width from 320 to 1280.
- **Answers:** keep the -0.02em tracking on the wordmark; keep the warm hover fills; leave the dashboard visual's "WUNTAB" (above).

**How it was checked:**
- **New tests** (`tests/design.spec.ts`):
  - every text and background pair in the palette (`textPairs` in `brand.ts`) meets WCAG AA, 4.5:1, or 3:1 for large text;
  - a scan of every page at 375 and 1280 checks each visible text, outside the visuals, against the color behind it. It catches a planted saffron-on-white probe, at 2.0:1;
  - saffron fills only buttons, the hero panel and the final band, and is never text;
  - nothing is ink-filled;
  - the footer is navy and the final band's button navy with white text;
  - the wordmark is outlines, as tall as the tile and level with it, 14px from it, ink on light and white on navy;
  - /logo-mark.png returns 404;
  - the OG images for /, /terms and /privacy are 1200 by 630 PNGs, and the title's font file is a static TrueType at weight 750, width class 6 (the nearest to 110%).
- **Updated tests:**
  - the hero's trust line and the 5%, with no card. Every width from 320 to 1280 (every 10px, plus 339, 340, 479, 480, 519 and 520) checks that:
    - each fact is whole on one line;
    - every dot that shows has a fact on both sides of it on its line;
    - the line count is 3, 2 or 1;
    - nothing overflows.
    The test caught a first draft whose breakpoints were a pixel apart, at 339px. The sweep is shared (`tests/trust-line.ts`): `tests/phone.spec.ts` runs it too, so WebKit on an iPhone profile checks it, with and without reduced motion;
  - the H1 at most 4 lines at 360;
  - the step markers;
  - "only cards" (the step circles aren't cards);
  - the warm-neutral section count;
  - the homepage height in Chromium, now held at 6,496px.
- **Local suite:** 156 passed, 1 skipped, after the second round. Lint, `tsc`, honesty, copy-lint, boundary-check and `motion --check` pass.
  - **One failure along the way:** "no layout shift while the visuals play" measured a shift of 0.0063 on /delivery at 1440 in Chromium. It didn't come back in about 30 tries, nor in the next full run, and the round didn't touch /delivery.
  - **What changed:** the trace didn't say what moved, so the test now names each shifted element, with its box before and after, in its failure message. It's no less strict: any shift still fails.
- **Evidence:** `docs/marketing-site/evidence/brand-pass/`, with before and after:
  - at 375 and 1280: the first screen, the panels, the products, the calculator, How it works, the final band, the footer, and the header and footer logos;
  - the OG image, and the OG titles for /, /terms and /privacy (`og-title-*.png`, before and after the Archivo title);
  - after only: the founding section, the /delivery flow, and the trust line at 320, 375, 480, 520 and 1280 (`trust-line-*.png`).

**Notes:**
- **Tracking:** the brief says the H1 is -0.02em. The H1 is actually -0.025em, and the wordmark uses the brief's -0.02em, which the owner kept.

---

## 2026-10-20 · PR #56: An off-screen visual is held before its first step, not within 100 ms (merged)

**Merged by:** Claude, on the owner's instruction ("merge 56"). Squash commit `3e6814d` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green on the merged head (`5c7fab6`): Vercel, and WebKit iPhone 69 of 69, with and without reduced motion.

**Why:**
- **What the test checks:** `visuals.spec.ts:98` loads the flow visual on /delivery below the fold and checks it's held at the start.
- **The old limit:** the clock had to stop within 100 ms. That's the time from mount to the visibility observer's first report.
- **What failed:** on WebKit with reduced motion it measured 107 ms, then 115 ms on the re-run. This was on log PR #55, which only changed this file, and the same code was green elsewhere.
- **What happened to #55:** it couldn't go green before this fix, and both needed the one branch, so it was closed. Its entry (PR #54, below) is in this log PR instead.

**What changed:**
- The limit is the visual's first visible step, read from its own step times. That's 400 ms today, and it follows any retiming (owner, 2026-10-20).
- The next line still checks that the clock doesn't move while the visual is off screen.

**How it was checked:**
- **The test 20 times in a row on each project** (owner's ask):
  - **WebKit iPhone: 40 of 40.** Holds measured 0–36 ms, plus 227 ms on one cold first run. A temporary commit on the PR printed each time and was dropped before merge.
  - **Chromium: 40 of 40.**
- **Reading the numbers:** the old 100 ms limit would have failed the cold first run. Against the 400 ms first step, the worst run has 173 ms to spare.

---

## 2026-10-20 · PR #54: Mobile polish: footer, demo link, product cards, calculator (merged)

**Merged by:** Claude, on the owner's instruction ("merge 54"). Squash commit `ee46216` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green on the merged head (`2225479`): Vercel, and WebKit iPhone 69 of 69, with and without reduced motion. Opened 2026-10-19; the owner's two changes (the footer's top block out, the stills trimmed to their first screen) went in on 2026-10-20 after reviewing the preview.

**Why:** at 375px the footer was 766px on every page (25 links wrapped inline, like a tag cloud; 43% of /contact), the products section was a stack of underlined headings, the calculator showed nothing until both boxes were filled, and the live demo restaurant had no link. Item 5 of the request (the hero restart) was already merged as PR #52.

**What changed (below 768px only; from 768px everything is as it was):**
- **Footer:**
  - Top: the logo only.
    - On 2026-10-20 the owner took out the $0 line, Get Started and See a live restaurant: the final band right above has them.
    - /contact, which has no final band, keeps Get Started in its header.
  - Then the mobile menu's six groups (Sell, Grow, Operate, Scale, Solutions, Company), each a closed 48px row with a chevron that opens to one link per row (44px).
  - They're native disclosures, so the keyboard and screen readers work, and the links stay in the page when closed. How it works and Pricing sit in Company, so every page the footer linked to is still linked.
  - Company ends with "Live demo restaurant": demo.wuntab.com in a new tab, with the same new-tab icon (owner, 2026-10-20).
  - Bottom: hello@wuntab.com, then Terms · Privacy · © 2026 WunTab. "Or send a message" is gone on phones (Contact is in Company).
- **See a live restaurant:**
  - On by default. It opens demo.wuntab.com in a new tab, with a new-tab icon and "Demo restaurant" beside it.
  - Places: under the hero's $0 card (centred), in the mobile menu above Get Started, under the final band's button, and as "Live demo restaurant" in the phone footer's Company group. It's kept on the homepage products and /restaurant-websites.
- **Everything you need to sell direct:**
  - A row of four cards to swipe: scroll-snap, the next card peeking 24px, no scrollbar, no script.
  - Each card is one link: a 160px still of the product's own visual (the same component, held on its first frame, aria-hidden), the name, the line and Learn more →.
  - Each still renders only its first screen (owner, 2026-10-20). The website without the menu it opens; the delivery checkout without the confirmation or tracking; the catering form without its thank-you; the order list without the drawer, sidebar or top bar. Every still is pixel-identical to the full version, with and without reduced motion.
- **Calculator:**
  - It opens on the owner's example, 60 orders a week at $30, marked "Example — change these", so the range shows at once: Between $14,040 and $28,080.
  - Both boxes bring up the number keypad. The $ sits before the order value, and the result is in the larger, bolder type.
- **Hero name box:**
  - It's read when Get Started is pressed, not from the page's script state.
  - On this PR's first WebKit run, a name typed before the page's script took over didn't reach /contact.
  - Chromium never lost it, even with typing held before the script ran. WebKit can't run here, so its CI is the check.
  - A new test types before the scripts run, in both browsers.

**Heights at 375px (Chromium; before is `main` at `b766b61`, built and measured the same way):**

| | Before | After |
|---|---|---|
| Homepage | 6,728 px (wuntab.com: 6,692) | 6,496 px |
| Footer, closed | 810 px (wuntab.com: 766) | 490 px |
| /contact | 1,835 px | 1,515 px |
| /pricing | 3,317 px | 2,997 px |

The homepage at 390 is 6,501 px (the limit is 7,000). With Company open, the footer is 718 px.

**Page weight (gzipped HTML):**

| | `main` | With every still's whole visual | First screen only (now) |
|---|---|---|---|
| Homepage | 37.7 KB | 49.9 KB | 46.2 KB |
| /contact | 9.1 KB | 11.4 KB | 11.3 KB |

- Raw, the homepage is 398 KB (311 KB on `main`).
- What's left of the homepage's increase is the stills' first screens (the page sends each twice: once as HTML and once in the data React reads) plus the phone footer, which adds about 2.2 KB to every page.

**Footer target:**
- **The first target, 450 px, couldn't be met with the top block:** its rows came to 474 px on their own, and the footer measured 655 px.
- **After the owner removed the top block (2026-10-20),** the target is 520 px. The closed footer is 490 px, and the test holds it at 520.

**How it was checked:**
- **New `tests/phone.spec.ts`**, run in Chromium and in WebKit on an iPhone profile, with and without reduced motion:
  - the closed footer at 375 on /, /pricing and /contact (520 px or less), with only the logo above the groups, and Get Started in /contact's header;
  - each group opens and closes, with one link per row at 44px or more;
  - Enter and Space toggle a group (Chromium);
  - every link is still in the page when closed;
  - from 768px, the four columns;
  - the demo link in all six places, to https://demo.wuntab.com, `target="_blank"`, `rel="noopener"` (in the footer, Company's last link, with the icon);
  - the cards: snap, 24px peek, no scrollbar, the stills never running and holding no later screen;
  - the homepage at 375 no taller than 6,692.
- **The calculator test** checks the pre-filled result against the formula (60 × $30 × 52 × 15% and 30%), the keypads, the $ and the result's size.
- **The footer from 768px is pixel-identical to `main`** on /contact at 768, 1024, 1280 and 1440.
- **Tests changed:**
  - The old "demo link stays off" test is replaced.
  - "Nothing swipes sideways" now allows the one product row.
  - Tests that look at every visual skip the stills.
  - Footer link counts look at what shows.
- **Local suite: 150 passed, 1 skipped** (Chromium, and Chromium with reduced motion). Lint, `tsc`, honesty, copy-lint, boundary-check and `motion --check` pass.
- **WebKit iPhone:**
  - First run: 67 of 68 passed. Every new phone test passed, with and without reduced motion, including the homepage height. The one failure was the hero name box (above).
  - With the fix: 69 of 69.
  - On the owner's two changes of 2026-10-20 (the merged head): 69 of 69.
- **Evidence:** `docs/marketing-site/evidence/mobile-polish/`:
  - full pages of /, /contact and /pricing at 375 and 1280;
  - the footer before and after, closed and with Company open;
  - the footer at 1280;
  - the mobile menu;
  - the hero, the cards, the calculator and the final band at 375.

---

## 2026-10-19 · PR #52: The hero restarts with a crossfade, never a blank phone (merged)

**Merged by:** Claude, on the owner's instruction ("merge 52"). Squash commit `ee26f4a` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green: Vercel, and WebKit iPhone 56 of 56.

**Why:** after the confirmation, the hero phone faded to blank white for about a second, status bar and notch included, before the storefront came back. A white cover over the whole screen went up at the restart and lifted at the top of the next loop.

**What changed:**
- **The cover is gone.** The restart is now a direct crossfade from the confirmation to the menu: 300 ms with motion, 150 ms with reduced motion.
- **The status bar and the Dynamic Island stay on screen** the whole time.
- **The menu is ready under the confirmation.** From 10.0 s, while the confirmation covers the screen, everything under it goes back to where the loop starts:
  - the checkout slides away;
  - the cart bar and the dish's cart count go;
  - the menu scrolls back up (with reduced motion, these are fades and a dip, unseen).
- **The crossfade lands on the loop's first frame**, so the top of the next loop changes nothing you can see.
- **Loop lengths are unchanged:** 14.4 s on desktop, 12.5 s on phones. The confirmation still holds about 2.5 s on phones.
- **Desktop kitchen display:** at the restart its New count and "active" count now fade back with the leaving ticket. Before, they snapped back at the top of the loop.

**How it was checked:**
- **New test** (`hero-demo.spec.ts`), at 390 and 1280, with and without reduced motion. Through a whole loop, every 100 ms and every 25 ms across the restart and the top of the next loop:
  - the status bar strip (the time, the island, the icons) must match the loop's first frame;
  - at least 2% of the screen under it must show something.
  - The barest moment measured has 4–5% ink, and the status strip drifts under 0.1.
  - On the old restart the same test fails in all four, from 25 ms into the fade.
- **The 390 restart test** now checks the crossfade (half-faded at 150 ms, gone by 320 ms) and that the menu then stands exactly as at the top of the loop.
- **The reduced-motion hero test** counts the menu's second dip, back to the top under the confirmation.
- **Local suite: 138 passed, 1 skipped** (chromium, and chromium with reduced motion). Honesty, copy-lint, boundary-check, lint, `tsc` and `motion --check` pass.
- **WebKit iPhone: green, 56 of 56**, with and without reduced motion, including the four new never-blank checks.
- **Evidence:** `docs/marketing-site/evidence/hero-restart/restart-{390,1280}-{motion,reduced}.png`, before over after, the same six moments around the restart.

---

## 2026-10-19 · PR #50: Hot Honey Soppressata gets its photo (merged)

**Merged by:** Claude, on the owner's instruction ("merge 50"). Squash commit `f4254e6` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green: Vercel, and WebKit iPhone 52 of 52.

**Why:** PR #48 left Hot Honey Soppressata out of every visual because the asset zip had no photo for it (follow-up 1). The owner sent the photo.

**What changed:**
- **The photo:** `public/demo/photos/hot-honey-soppressata-360.webp`, a centred square of the owner's 1254×1254 image at 360×360, WebP quality 80, as the brief set out (41 KB, like the others). ASSETS.md lists it.
- **The menu** (`demo-order.ts`): the pizza has its photo, so it shows as the third Pizzas row in the hero, /online-menu and the website's menu.
- **The website's Featured cards** (`demo-data.ts`): Hot Honey Soppressata, White Pie, Buffalo Wings and Chicken Parm Sandwich, as the owner asked. Buffalo Chicken, which stood in, goes back to the menu rows only. The stand-in logic is gone, since every featured dish now has its photo.
- **Test** (`tests/demo-restaurant.spec.ts`): Hot Honey Soppressata is now expected among the dishes the visuals show, and its photo file must exist.
- **The hero's first paint on desktop:** the phone and the kitchen display now sit in two fixed grid columns, with the same sizes and positions as before.
  - Why: the full suite caught a 0.017 layout shift at 1440 under load. On a slow CPU the browser can paint before it has read the kitchen display's markup. The centred row put the phone in the middle, then moved it left when the display arrived.
  - The longer phone markup since PR #48 made that early paint more likely.
  - With the grid, the phone starts in its place. Measured with the CPU slowed 6× and 12×: the phone is at x 230 on the first frame, where it was a jump from x 570 before.

**How it was checked:**
- Local suite: 134 passed, 1 skipped (chromium, and chromium with reduced motion).
- Honesty, copy-lint, boundary-check, lint, `tsc` and `motion --check` pass.
- WebKit iPhone: green, 52 of 52, with and without reduced motion.
- Evidence: `docs/marketing-site/evidence/hot-honey/hot-honey-{390,1280}.png`, showing the hero menu, the website's Featured cards, the website's menu and /online-menu.

---

## 2026-10-19 · PR #48: The demo restaurant becomes Palm&Stone Pizza, with a photo on every dish (merged)

**Merged by:** Claude, on the owner's instruction ("merge 48"). Squash commit `509f8a6` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green: Vercel, and WebKit iPhone 52 of 52.

**Why:** every visual leaned on one 174px meatballs photo, shown up to five times its size, so it looked grainy. The website phone had grey boxes where photos should be, and the catering phone showed no food. The owner replaced the Mediterranean menu with a pizzeria and approved the menu, prices and logo on 2026-10-19, and sent the photos (`palmstone-pizza-assets.zip`). The photos are AI-generated for the fictional demo restaurant; ASSETS.md says so.

**What changed:**
- **Assets:**
  - The zip's `web/*.webp` are in `public/demo/photos/` and its logo SVGs in `public/demo/logo/`.
  - Deleted: the meatballs photo and the four unused `public/demo/*.jpg`.
  - Every picture is a plain `<img>` with its width and height set, `alt=""` (the visuals are aria-hidden) and `decoding="async"`. The hero phone's load eagerly; the rest are lazy.
- **Restaurant:** "Palm&Stone Pizza", Brickell, 48 Coral Lantern Way, Miami, FL; tax 6.5%; prep 20 minutes. The owner's twelve dishes in four tabs, with the prices and words as given (COPY.md, "The demo restaurant").
- **Hot Honey Soppressata:** the zip has no raw photo for it at its top level. Following the brief, no visual shows it, Buffalo Chicken is the fourth Featured card, and it's a follow-up above.
- **The hero's order:**
  - The diner taps 16-inch, then Hot-honey drizzle, and the Add item price follows: $16.00, $21.00, $22.50.
  - Cart bar: "View cart · 1 item", $23.96.
  - Checkout: $22.50 subtotal, $1.13 service fee, $1.46 tax, $4.50 tip, $29.59 total. All computed in code.
  - Ticket #1930 Priya: 1× Pepperoni Pizza, + 16-inch, + Hot-honey drizzle.
  - Loop length: the second tap came out of the kitchen ticket's hold, so desktop stays 14.4 s. Phones go from 12.2 s to 12.5 s, with the same 2.5 s hold on the confirmation.
- **Other orders:**
  - #1929 Leila: Margherita (12-inch).
  - #1925 Mateo: Buffalo Wings and Garlic Knots. The drawer's subtotal is $23.00.
  - #1924 Grace: 2× Chicken Parm Sandwich.
  - Delivery #1931: a 16-inch Margherita ($19.00) and Garlic Knots ($7.00), $26.00 subtotal, with the $4.99 example delivery fee.
- **Photos in each visual:**
  - Menu rows (hero, /online-menu, the website's menu): each has its photo on the right, with the + on its corner.
  - The dish sheet and /upsells: `pepperoni-pizza-900.webp` full width. "Goes well with" shows Garlic Knots and Loaded Fries.
  - The editor: Pepperoni Pizza.
  - The website: the oven photo above its heading, and Featured cards with photos.
  - Catering: the spread photo.
  - The loyalty reward card: the cannoli, "Your next cannoli is on us."
  - The search result: Pepperoni Pizza, Margherita, Garlic Knots and Buffalo Wings.
- **Logo:**
  - The mark (about 20px in the phone's own pixels) sits beside the name in the restaurant's own bars: website, menu, catering, the order confirmation.
  - It replaces the "P" on the tracking page and in the search result.
  - The orders dashboard's avatar reads PP, the account's initials.
- **Colours:**
  - Sand #f3ead9 replaces grey on the website's bands and cards.
  - Terracotta #c8693a marks the restaurant's pin on the map and the rule over the website's intro band.
  - Teal stays the action colour. WunTab's own panels are unchanged.
- **Steam:**
  - Three blurred white wisps rise and fade over the pepperoni photo in the hero's sheet and on /upsells.
  - The steam runs on its own loop, outside the story's steps, and the pace tests leave it out.
  - With reduced motion there is none.
- **Delivery map:**
  - A small drawn map on the tracking page: streets in light grey, the route in teal, the restaurant's pin and the address's. There is no map provider and there are no real streets.
  - During "On the way" the driver's dot crosses three equal legs (7.7 to 9.5 s), and the delivery story now ends at 10.0 s instead of 8.6 s.
  - With reduced motion the dot never moves: a still dot fades in at the end of each leg in turn.
- **Words:** the website, the menu page's title and description, catering, the text message, and every visual's screen-reader sentence in `copy.ts`. All are in COPY.md.
- **Provenance comments:** `demo-order.ts` and `demo-data.ts` now say this is the owner's Palm&Stone Pizza menu (2026-10-19), that the live demo restaurant is being updated to match, and that "See a live WunTab restaurant" stays off until it does.

**Calls I made that the brief didn't spell out:**
- **The hero's first scroll:** Pepperoni Pizza is first on the menu, so there was nothing to scroll down to. The menu screen now opens on the menu page's head (name · Miami, Open now, Pickup, the address and time), the same head the website phone's menu has. The step-1 scroll takes that head up under the bar, and the Pizzas come up.
- **Dish sheet photo:** 16:9, was 4:3, so the second tap (the first extra) sits above the sheet's footer instead of under it.
- **Size group label:** "Required", as the editor's "Size · Required · 2 options" says.
- **Menu editor prep:** the owner's menu gives no per-dish prep, so it shows the restaurant's 20 minutes.
- **The website's header:** the name sets at 15px with tighter padding, so "Palm&Stone Pizza" fits beside Order online on one line.
- **/online-ordering:** its hero is the same phone, so its pictures load eagerly too.

**How it was checked:**
- **Local suite: 134 passed, 1 skipped** (chromium, and chromium with reduced motion). It was built with the production indexing flags as before; without them the legal-pages indexing test fails locally on any branch. New tests:
  - **Old names:** none of the old dishes, the old cuisine or "Palm&Stone Kitchen" anywhere in `src/` or `tests/`. (The old `tests/visuals.spec.ts` check for "Hummus & Warm Pita" now looks for Buffalo Wings.)
  - **Photos:** every dish shown in any visual has its photo in `public/demo/photos/`, and every picture's file exists. Hot Honey Soppressata is shown nowhere.
  - **Hero:** the money above, both picks and the Add item price at each step, and the ticket's two mods.
  - **Reduced motion:** the steam is hidden with no animation, and the map dot has no transform animation, only three still dots fading in turn. With motion, the steam loops and the dot travels. The existing no-movement and pace rules pass.
  - **Pictures:** every one has its width and height, `alt=""`, `decoding="async"`, and is eager only in the hero phone.
  - **Homepage weight:** its pictures weigh 681,843 bytes, under the 1 MB limit.
- **Also run:** honesty, copy-lint, boundary-check, lint, `tsc` and `motion --check` all pass. The homepage is 6,688px at 390.
- **WebKit iPhone: green, 52 of 52**, with and without reduced motion. The new spec is in the `webkit-iphone` project.
- **Evidence** in `docs/marketing-site/evidence/pizza-refresh/`, at 390 and 1280:
  - `hero-*.png`: the menu, the dish sheet with steam, the kitchen ticket.
  - `phones-*.png`: the website's hero photo and Featured cards, /online-menu, /upsells, catering, loyalty, the tracking map with and without reduced motion.
  - `editor-search-*.png`: /menu-management and the search result.

---

## 2026-10-19 · PR #46: Get Started goes to the contact form (merged)

**Merged by:** Claude, on the owner's instruction ("merge 46"). Squash commit `050cf4f` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green: Vercel, and WebKit iPhone 45 of 45.

**Why:** every Get Started opened a mailto link to hello@wuntab.com. On phones without a mail app set up, the button looked like it did nothing. The /contact form sends for real now (`CONTACT_EMAIL_API_KEY` is set, and the owner has tested it).

**What changed:**
- **Destination:** `demoHref` defaults to `/contact?intent=call`; `NEXT_PUBLIC_DEMO_HREF` can still point it at a scheduling link. This covers every Get Started: header, mobile menu, hero, founding section, price card, product and solution pages, final band.
- **The hero's name:** what the visitor typed rides along as `&restaurant=`. "Palm & Stone" becomes `restaurant=Palm+%26+Stone` and arrives intact.
- **/contact as a call request:** with `?intent=call` it reads "Book a 20-minute call." and "Tell us how to reach you. We'll set up a time and show WunTab on your own menu."
  - The Restaurant field holds the typed name.
  - The Message starts as "I'd like a 20-minute call. Best time to reach me: " and stays editable.
  - The phone field reads "Phone (for the call)" and stays optional.
- **Plain /contact:** with no query (or an unknown intent) it is the same message form as before. It is read in the browser, so the page stays static.
- **The email:** a hidden "intent" field goes with the form. The handler accepts only "call" or "message", and anything else counts as "message". Call requests are headed "Call request: <name>, <restaurant>" and messages "Website message: <name>, <restaurant>". The body starts with an "Intent:" line.
- **Links removed:** /contact's "Rather talk? Book a 20-minute call." and the final band's "Or send a message", while Get Started itself goes to the form. The footer keeps hello@wuntab.com and "Or send a message".
- **Docs:** the doc comments, COPY.md and the design skill now describe the form instead of email.

**How it was checked:**
- **Tests:** 127 Playwright tests passed and 1 was skipped. The new ones check that:
  - every Get Started on every page (hidden ones included) links to `/contact?intent=call`;
  - the only mailto links left are visible email addresses;
  - at 390 and 1280, the hero → form path carries "Palm & Stone", posts `intent=call` and sends "Call request: …" to the stand-in email server (no real email);
  - an unknown intent is a message, and the plain /contact is unchanged;
  - nothing in /contact's page content links back to /contact.
- **WebKit:** a new `tests/get-started.spec.ts` (hero, header and final-band paths) also runs in the WebKit iPhone workflow.
- **Screenshots:** in `evidence/get-started-form/`, at 390 and 1280.

---

## 2026-10-19 · PR #44: the hero phone no longer turns over to the kitchen display (merged)

**Merged by:** Claude, on the owner's instruction ("merge 44"). Squash commit `6c73383` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. CI was green: Vercel, and WebKit iPhone with and without reduced motion.

**Why:** below 1024px the hero phone turned over after the confirmation and showed the kitchen display on its back. That read as if the display ran on a phone, and the kitchen band just below already shows it.

**What changed:**
- **Phones (below 1024px):** the hero never turns over. Menu → add item → checkout → confirmation, at the desktop's exact step times. The confirmation holds about 2.5 s (9.12 s to 11.6 s), then the cover fades in and the loop starts again at 12.2 s.
- **Deleted:** the flipper, the phone's back face (kitchen markup and CSS), the flip keyframes, the reduced-motion face crossfade and PR #34's edge-on fade. `KitchenHead`, `Column` and `Ticket` stay, because the desktop board uses them.
- **Desktop (1024px and up):** unchanged. 0 of 289 sampled frames differ (339 elements, every 50 ms, both modes, at 1280).
- **Reduced motion:** the same sequence and pace, with 150 ms crossfades and the scroll dips.
- **Tests:**
  - At 390: no `[data-flipper]`, and no ticket or kitchen text in the phone at any point of a full loop. The hold is 2.4–2.6 s and the clock is 12.2 s.
  - At 1440: the ticket lands on `[data-board]`.
  - Both widths are also tested with reduced motion.
- **Evidence:** one full loop at 390 and 1280, with motion and with reduced motion, is in `evidence/hero-no-flip/` (step sheets and GIFs). The phone screen never goes darker than 163/255; the kitchen screen was under 90.

---

## 2026-10-14 · PR #42: reduced motion, each scroll is a dip (merged)

**Merged by:** Claude, on the owner's instruction ("merge on green"). Squash commit `184def8` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. Chromium and WebKit iPhone CI were both green.

**Why:** with reduced motion the scrolls had nothing to fade, so the hero's first visible change came a second late. The owner chose a dip, with no duplicate screens.

**What changed:**
- **Scrolls are dips.** This covers the hero (menu at 0.9 s, checkout at 7.0 s), the storefront, delivery (both scrolls) and catering (down to the form and back up). At each one the content fades to 0 (75 ms), jumps while invisible (1 ms) and fades back (74 ms), starting when the normal-mode scroll starts.
- **Catering** now scrolls back up for its thanks, like the normal-mode version.
- **Tests:**
  - With reduced motion a transform may change only while its element is at opacity 0, sampled at each change's start, middle and end.
  - The pace test requires every reduced change to fall inside the 150 ms after a step or normal-mode change.
  - Two WebKit-only test assumptions were fixed: WebKit doesn't report a change between `var()` keyframes, and its slower hydration let the hero's 150 ms first-run hold finish before the check.
- **Recordings:** side-by-side recordings of the hero and storefront at 393×852 are in `evidence/reduced-motion-dip/`.

**Left as is:** the kitchen board's and settings card's button presses (a 2% shrink) have no reduced-motion equivalent.

---

## 2026-10-14 · PR #40: reduced motion keeps the motion pace (merged)

**Merged by:** Claude, on the owner's instruction ("merge on green"). Squash commit `9e99f34` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`. Chromium and WebKit iPhone CI were both green.

**Why:** on the owner's iPhone, reduced-motion mode felt slower than normal mode.

**What changed:**
- **Crossfades:** every reduced-motion crossfade is now 150 ms (was 200 ms), and starts when the normal-mode change starts. The tap ring fades out at the same moment as the normal-mode tap.
- **A real Safari bug, found by the new test in WebKit:**
  - WebKit read keyframes that carried an easing as the element's own value. The hero backdrop's and sheet's holds came out wrong, so in Safari they drifted across the whole hold, in both modes.
  - The generator now puts the easing on the animation instead. Chromium renders identically: 21,840 sampled frames match before and after.
- **New pace test:** per visual, at 393 and 1440, both modes must share the clock and the last step change (within 100 ms). Every crossfade must start on a normal-mode change and last at most 150 ms, and reduced motion must settle no later.
- **Test fix:** the player marks the observer's last report in `data-seen`. A test now waits for it instead of racing hydration in WebKit.
- **Recordings:** side-by-side recordings at 393×852 of the hero and kitchen board are in `evidence/reduced-motion-pace/`.

**Still for the owner:** the held scrolls have no fade, so the hero's first visible change in reduced mode is at 1.9 s instead of 0.9 s. The storefront, delivery and catering phones are the same. A fade can't show a scroll without moving something.

---

## 2026-10-14 · PR #34: the visuals in real WebKit on an iPhone profile; WebKit runs on every PR (merged)

**Merged by:** Claude, on the owner's instruction ("merge on green"). Squash commit `3fbb7cb` on `main`, from branch `claude/funny-euler-utwhob`. The WebKit iPhone job passed 41 of 41, across `webkit-iphone` and `webkit-iphone-reduced-motion`. The Vercel preview of the head `9bee54f` built READY, with no team-membership warning.

**Why:** the owner reported that after PR #32 the visuals still don't start in Safari on an iPhone 17 Pro. They had never been run in WebKit.

**Where it ran:** the WebKit download hosts were still refused in the build session. So WebKit 26.6 (Playwright's build) ran on a GitHub Actions runner, with an iPhone profile: 393×852, 3x, touch, and an iOS 26 Safari user agent.

**What WebKit showed before any change** (`evidence/webkit-iphone/before/report.json`):
- **Hydration:** React hydrated. There were no console errors and no page errors on load. The pause button toggled and the calculator computed. The mobile menu opened, but it is a native `<details>` and opens without React.
- **The hero** was running: 32 of 32 animations, its clock at 3,020 ms 3 seconds after load. The observer reported it intersecting.
- **The other visuals:** storefront, kitchen and receipt were paused while off screen. Each was paused at 806 ms, the time the observer took to send its first report. Scrolled into view, each one ran: storefront at 3,779 ms after 3 seconds, while kitchen and receipt had played through and held their last frame. The observer reported each one intersecting. Six other visuals on the page are hidden at phone width.
- **`?debug=motion`:** the panel on wuntab.com in WebKit agrees (`before/debug-panel-live-393x852.png`).
- **So "never starts" did not reproduce in WebKit.**

**What WebKit got wrong:**
1. **The hero's turn on phones.** After the confirmation the phone turns over to the kitchen. WebKit kept painting the front face after it had turned away, despite `backface-visibility: hidden`, so the phone showed the confirmation mirrored and never the kitchen ticket (`turn-before-webkit.png`). Five CSS variants were tried in WebKit. Giving the front face its own layer made the back face show through mirrored before the turn instead.
2. **Three timing tests.** WebKit keeps counting a paused visual's clock for 60 to 270 ms after a CSS pause, then settles back to where the pause was asked for. The tests read it in that window. The visuals do hold.

**What changed:**
- **The fix** (`scripts/motion-spec.mjs`, regenerated into `hero-order-demo.module.css`): on phones, each face goes out at the moment it passes edge-on. That is 295 ms into the turn's 800 ms ease, and 221 ms into the turn back. Opacity only. Chromium looks the same as before.
- **New test:** at 390, the phone is bright (the confirmation) before the turn and dark (the kitchen) after it, read from the pixels of a screenshot. It failed in WebKit before the fix (221.7 after the turn, limit 90) and passes after.
- **Tests:** `clock()` in `tests/motion.ts` applies styles and waits for a pending play or pause to land before reading.
- **CI:** `.github/workflows/webkit-iphone.yml` runs the `webkit-iphone` project (hero, visuals and motion tests) on every pull request and on `main`.
- **Script:** `scripts/webkit-evidence.mjs` writes the report, debug panel screenshots and GIFs.

**Evidence:** `evidence/webkit-iphone/`, with `before/` and `after/`. Each holds recordings of the hero, storefront and kitchen board at 393×852, the debug panel locally and on wuntab.com, and `report.json`. `turn-before-webkit.png` and `turn-after-webkit.png` show the turn frame by frame.

**Still open, owner to do:** WebKit doesn't reproduce "never starts" with motion on. PR #35, merged while this was in progress, covers the other case: with Reduce Motion on, the visuals now run as crossfades instead of showing stills. If anything is still frozen on the iPhone, open wuntab.com/?debug=motion and send a screenshot of the panel.

**Commit identity:** every commit on this branch was re-authored as `Marawan3 <90366029+Marawan3@users.noreply.github.com>`. The temporary evidence workflow, the only place `ci@users.noreply.github.com` was used, is deleted. Its five `webkit-evidence/*` branches still exist and still hold "ci" commits: the build session may push only to its own branch, so deleting them was refused. Owner to delete them on GitHub.

---

## 2026-10-14 · Commit identity: the repo owner, not "ci"

**Why:** the temporary WebKit evidence workflow on PR #34's branch committed as "ci", using GitHub's noreply address for the login `ci`. GitHub credits that address to an unrelated real account ("ci"), who is not on the Vercel team. Those evidence branches also hold only screenshots, so each of their Vercel previews failed to build (no `app` directory). Production deploys of `main` were never affected.

**What changed:**
- **Workflow:** on `claude/funny-euler-utwhob` (PR #34), `.github/workflows/webkit-evidence.yml` now commits as `Marawan3 <90366029+Marawan3@users.noreply.github.com>`. Commit `d1e3bef`, pushed with `[skip ci]` so it didn't start another run. No other file or branch in the repo has that address.
- **Build session git identity:** the session's local git config uses the same owner identity.
- **The cloud environment sets the author itself.** It sets `GIT_AUTHOR_NAME=Fable 5.1` and `GIT_AUTHOR_EMAIL=agent@wuntab.com`, which override git config. Build sessions clear them on each commit until they're removed from the environment's settings.
- **This entry** is the first commit authored as the owner, and its deploy is the check.

**Not done:** the five existing `webkit-evidence/*` branches still carry the old "ci" commits. They belong to PR #34's evidence runs; delete them when that PR is done.

---

## 2026-10-14 · PR #35: with reduced motion, the visuals run as crossfades (merged)

**Merged by:** Claude, on the owner's instruction ("merge on green"). Squash commit `5a419bf` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`.

**Why:** the owner's iPhone `?debug=motion` panel showed every visual as "still (reduced motion)" with no animations running. Safari reports reduce-motion as on, many iPhones have it set, and a still reads as a broken demo.

**What changed:**
- **The same stories run, as crossfades:**
  - With reduced motion, every story runs on the same timings, including the hero loop.
  - Every change is a 200 ms opacity crossfade, and nothing is animated with a transform.
  - Screens that slid in fade in where they land, and the hero phone's turn is a crossfade to the kitchen's side.
  - The spec says, for each moving part, what it becomes. The generator refuses one that doesn't say.
- **The old stills are gone.** The pause button, observer pause, clocks and debug panel work the same in both modes. The panel says "running (reduced motion)".
- **Motion-allowed keyframes are unchanged.**
- **Tests:** a reduced-motion Playwright project runs the visuals tests (WebKit too, once installed). Every visual must run and advance, and nothing may animate a transform.
- **Recordings:** 393×852 recordings with reduced motion on are in `evidence/reduced-motion/`.

**How it was checked:**
- **Tests:** 117 Playwright tests passed and 1 was skipped. The related specs passed 183 of 183 across three repeats.
- **Animations:** every visual, at 393 and 1440 with reduced motion emulated, had all its animations running and none on transform.
- **Frames:** every step was reviewed on contact sheets. That caught the catering thank-you sitting off screen, now fixed.
- **Height:** the homepage is 6,732px at 390 in both modes.

**Owner to do:** check on the iPhone with Reduce Motion on. `?debug=motion` should read "running (reduced motion)".

---

## 2026-10-14 · PR #32: the visuals play on the browser's own clock, for Safari on iPhone (merged)

**Merged by:** Claude, on the owner's instruction ("merge on green"). Squash commit `5da524f` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`.

**Why:** on an iPhone in Safari the visuals never started. The old player held each visual back until three things agreed: an IntersectionObserver reading (first entry only), a 100ms timer and a site-wide "now playing" lock. In WebKit a stale entry or an unreleased lock froze everything at step 0.

**What changed:**
- **Stories are CSS keyframes:**
  - Each visual's steps are generated by `scripts/motion.mjs` from `scripts/motion-spec.mjs` into the two CSS modules (`npm run motion`).
  - The browser runs them. There is no script tick and no lock.
  - Play-once visuals hold their last frame; the hero loops.
- **The player only pauses:**
  - It starts the visuals on mount.
  - It pauses one only while that visual is fully off screen, reading the last observer entry.
  - The pause button still holds a visual.
  - The demo clocks are set once, on mount.
- **Reduced motion:** unchanged. The stills are byte-identical to before.
- **`?debug=motion`:** on any page it shows each visual's play state, the observer's last `isIntersecting` and its current step.
- **WebKit tests:** an iPhone WebKit project is configured. It can't run in the build session until `cdn.playwright.dev` and `playwright.download.prss.microsoft.com` are allowed.
- **Recordings:** 393×852 recordings of the hero, storefront and kitchen board are in `evidence/safari-player/`.

**How it was checked:**
- **Frames against the old player:** every step of every visual at 390 and 1440 (186 frames) matches it within 0.23% of pixels, which is text antialiasing.
- **Tests:** 103 Playwright tests passed and 1 was skipped. The motion tests passed 108 of 108 across four repeats.
- **Checks:** honesty, copy-lint, boundary-check, lint and typecheck all pass.
- **Height:** the homepage is 6,933px at 390.

**Owner to do:** test on the iPhone. If anything is still frozen, open the page with `?debug=motion` and send a screenshot of the panel.

---

## 2026-10-13 · PR #31: payments, the intended merchant-account model (merged)

**Merged by:** Claude, on the owner's instruction. Squash commit `87080e8` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`.

**Why:** the owner decided the site describes the intended payments model. Each restaurant has its own merchant account with our payment partner and is paid through it, and WunTab takes 5% from the customer at checkout.

**What changed:**
- **/payments:** the flow ends at "Your account". The steps end with "The money goes to your own merchant account". The page adds a line on the 5% and a "Who gets paid?" FAQ. The verified card-data line stays.
- **/pricing:** the "Who gets paid" row is back: "You, through your own merchant account." The delivery-app side reads "The app collects the payment and pays you out, after its commission".
- **REGISTER.md:** per-restaurant merchant accounts are a build commitment, next to the 5% fee (Conflicts 1 and 2). Today's code still settles to one platform account.
- **Processor name:** a new test fails if the payment processor is named on any page or in `src`. The one exception is /privacy. The owner kept that exemption on 2026-10-13, because the published privacy policy names its subprocessors.
- **Follow-up closed:** "/integrations and the payment account". Its line and the FAQs stay, as the owner asked.

**How it was checked:**
- **Tests:** 100 Playwright tests passed and 1 was skipped.
- **Repo checks:** honesty, copy-lint, boundary-check, lint and tsc pass.
- **Evidence:** `docs/marketing-site/evidence/fill-dead-ends/merchant-account/`.

---

## 2026-10-13 · PR #30: filling the dead ends (merged)

**Merged by:** Claude, on the owner's instruction ("merge 30"). Squash commit `9c36113` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`.

**Why:** close the dead ends (Works with items that went nowhere), and add what a new company can honestly back: founding restaurants, a sourced comparison, and pages for what the product does.

**What changed:**
- **Six secondary product pages** on the template: /online-menu, /upsells (renamed "Recommended Add-ons"), /loyalty, /kitchen-display, /menu-management and /payments.
  - They're linked from the footer and their parents' Works with, not the mega-menu.
  - Every fact was checked in sabal-ros `main` at `a5418d4`; the file:line references are in COPY.md.
- **Loyalty:** not built. It's a build commitment in REGISTER.md, so the page uses outcome-level words only.
- **Works with:** every item links to a page. Restaurant Listings is gone.
- **Homepage:** "We're new. That works in your favor." takes the customer row's slot. The FAQ left the homepage to make room.
- **/pricing:** WunTab next to a delivery app, with four sourced rows and no app named.
- **/about:** the owner's three beliefs, and a founder section that renders nothing until filled.
- **Demo link:** "See a live WunTab restaurant" sits behind `NEXT_PUBLIC_SHOW_DEMO_LINK`, which is off.
- **/how-it-works:** the reward card, and the customer's real confirmation text.

**Left out, because the code contradicts it:**
- "→ your account" on /payments, and a "Who gets paid" row. Money settles to one platform account (REGISTER.md, Conflict 2).
- A "your order's ready" text. The product doesn't send one.
- A "Sold out" label. Sold-out dishes are removed from the menu instead.

**Verified and published:** the /payments security line. Card numbers are tokenized in the payment partner's hosted fields and never reach WunTab; only the card brand and last four are stored.

**Result:** homepage at 390 is 6,732 px with motion and 6,933 px with reduced motion, both under 7,000.

**How it was checked:**
- **Tests:** 99 Playwright tests passed and 1 was skipped. They include `tests/fill.spec.ts`.
- **Repo checks:** honesty, copy-lint, boundary-check, lint and tsc pass.
- **Evidence:** `docs/marketing-site/evidence/fill-dead-ends/`.

**Follow-ups:**
- **Founder section:** fill `src/lib/founder.ts`.
- **Demo link:** switch the flag on when the demo menu has photos.
- **Comparison table:** check its two sources from help.doordash.com.
- **Follow-up 5:** still open (the "own payment account" claims on /integrations and in the FAQ).

---

## 2026-10-13 · PR #29: competitive upgrade (merged)

**Merged by:** Claude, on the owner's instruction after the trust-line wording change. Squash commit `bbe90d1` on `main`, from branch `claude/wuntab-marketing-brief-49dbha`.

**Why:** the competitors lead with a trust line, offer a form on the page, and have pages for business types and integrations. This matches that, keeping built visuals, plain copy and short pages.

**What changed:**
- **Colours:** two greys only, `--ink` and `--ink-muted` (#6e6e6d, 64% ink: a true 60% fails contrast on warm). `--warm` (#faf7f2) is on at most two sections a page. 65 colours in use before, 33 after.
- **Homepage hero:** the trust line "$0 for the restaurant · No lock-in · Your customers, your data". The owner changed "No contract" to "No lock-in". There's also a small $0 card under the name field.
- **Savings calculator** between products and how it works. The 15–30% range is from the apps' published delivery commission; sources are in COPY.md.
- **Product pages:** one template. Hero → how it works (a built step diagram) → what's included in two columns → proof slot → works with → FAQ → final band.
- **New pages:** /integrations, four /solutions pages, /about (no longer redirects) and /contact. The form emails hello@ through `/api/contact`.
- **Navigation:** Solutions and Company menus.
- **Footer:** Product, Solutions, Company and Legal columns.
- **Final band:** "20-minute call. We show WunTab on your own menu. No pressure." and "Or send a message".
- **Proof:** the homepage row and the product pages read one list and stay empty until there's a real customer.
- **Hero:** starts playing at 20% visible (owner accepted), so it plays on a 1440×900 screen.

**Result:**
- **Homepage at 390:** 6,727 px with motion and 6,928 px with reduced motion, both under 7,000 and both tested.
- **Homepage at 1440:** 8,990 px.
- **What left the homepage to make room:**
  - The "More about" links
  - Four FAQ questions the page already answers
  - The footer blurb
  - The old line above the final button
  - Some phone padding

**How it was checked:**
- **Tests:** 92 Playwright tests passed and 1 was skipped. They include `tests/upgrade.spec.ts`, and its contact test submits through a stand-in email server.
- **Repo checks:** honesty, copy-lint, boundary-check, lint and tsc pass.
- **Contrast:** AA on every page at both widths.
- **Evidence:** `docs/marketing-site/evidence/competitive-upgrade/`.

**Follow-ups:**
- **Contact form:** switch on sending (follow-up 4).
- **Payment-account claim:** check it on /integrations (follow-up 5).

---

## 2026-10-13 · PR #28: outcome tabs on phones (merged)

**Merged by:** Claude, self-merge on green on the owner's instruction. Squash commit `45d064b` on `main`, from branch `marketing/outcome-tabs-phones`.

**Why:** the homepage was still 8,037 px at 390. The target is under 7,000.

**What changed:**
- **Tabs on phones:** the homepage outcomes are now tabs at every width. One panel shows at a time; tap a tab to switch.
  - The active tab is underlined.
  - No swiping: the three tabs share the width, with labels on two lines when needed.
- **Each panel on phones:** the lines, then the visual, at most 60% of the screen's height.
- **Desktop:** unchanged.

**Result:**
- **390:** 6,770 px, from 8,037 px.
- **1440:** unchanged at 8,462 px.

**How it was checked:**
- **Tests:** 79 Playwright tests passed and 1 was skipped (the existing legal skip).
- **Outcome test:** now covers phones and desktop.
- **Height test:** now requires under 7,000 px at 390.
- **Live:** confirmed on wuntab.com after the deploy.

---

## 2026-10-13 · PR #26: catering describes the request form the product has (merged)

**Merged by:** Claude, on the owner's instruction after their answer. Squash commit `366f49b` on `main`, from branch `marketing/catering-truth`.

**Why:** /catering promised a catering menu, lead times, minimums and paying online. The product has a catering request form only.

**What changed:**
- **/catering and the homepage row:**
  - The headline is now "Take catering requests on your own website."
  - The line: customers send the date, the headcount and what they need; you reply and confirm.
- **What's included, the steps and the FAQ** describe the request form. Each request goes to the restaurant, which replies and confirms. The owner confirmed WunTab staff forward every request today.
- **Removed until built:** the catering menu, lead times, minimums, online payment and catering delivery.
- **"catering requests" elsewhere:** the homepage "More direct orders" tab and the /how-it-works Order stage now say this, not catering orders.
- **Before-and-after copy:** in the PR description and `COPY.md`.

**How it was checked:**
- **Tests:** 79 Playwright tests passed and 1 was skipped (the existing legal skip).
- **Live:** confirmed on wuntab.com. /catering carries the new headline and none of the removed claims.

---

## 2026-10-13 · PR #27: orders dashboard and settings card; the kitchen board only where it belongs (merged)

**Merged by:** Claude, on the owner's "merge 27". Squash commit `ac73b34` on `main`, from branch `marketing/orders-dashboard`.

**Why:** the kitchen board was standing in for the whole order management dashboard, which is a different screen.

**What changed:**
- **New visual, the orders dashboard.** Built from batch 1's orders-board and order-drawer captures, in text and shapes:
  - The sidebar; the Active, Scheduled and Completed tabs with counts; and the order list (time, customer, items, prep time, status, total).
  - Then the order drawer for #1925 opens, with its items, add-ons, totals and Mark ready.
  - It uses the kitchen board's own orders, so the two agree.
  - On phones it shows a cropped view of the order list, with text at 9px or more.
  - Its totals include the 5% service fee, like the hero and the receipt. The real dashboard has no fee line yet.
- **New visual, the online ordering settings card.** Accepting orders, prep time, the ASAP quote, closing time, and the pause and prep-time controls. Prep time goes from 20 to 25 minutes as it scrolls in.
- **Placement:**
  - **The orders dashboard:** the homepage "Less busywork" tab and its Order management row, the /order-management hero, and /how-it-works Fulfill.
  - **The kitchen board:** the homepage kitchen band and /order-management's "How an order moves through your kitchen", and nowhere else.
  - **The settings card:** /order-management's "What's included", beside the list.

**How it was checked:**
- **Tests:** 79 Playwright tests passed and 1 was skipped (the existing legal skip). The new ones include that the dashboard and the kitchen board show the same orders, and where the kitchen board may appear.
- **Script:** no new JavaScript.
- **Evidence:** `docs/marketing-site/evidence/orders-dashboard/`.
- **Live:** confirmed on wuntab.com after the deploy. /order-management serves the dashboard, the kitchen board and the settings card.

---

## 2026-10-13 · PR #25: homepage trim on phones (merged)

**Merged by:** Claude, self-merge on green on the owner's instruction. Squash commit `afa78d7` on `main`, from branch `marketing/homepage-trim`.

**Why:** the homepage had grown from 4,071 px to 9,799 px at 390 with the visuals. The owner set a target of under 7,000 px.

**What changed:**
- **Product rows, phones:** each row is now the title, one line and the link. The visuals still show from 768 px, at the small size.
- **Outcome tabs, phones:** each visual sits under its text and takes at most 60% of the screen's height.
  - The dashboard card is a little more compact on phones.
  - Its "Demo restaurant" caption moved to the top of the card.
- **Unchanged:** the kitchen band, the hero and the pricing receipt.

**Result:**
- **390:** 9,799 px → 8,070 px. That is still above the 7,000 target; see the follow-up above.
- **1440:** unchanged at 8,495 px.

**How it was checked:**
- **Tests:** 77 Playwright tests passed and 1 was skipped (the existing legal skip).
- **New tests:** the outcome visuals' height, and that the product rows have no visual on phones.
- **Hero test fix:** the hero's play-through test now allows for the browser reporting the hero on screen a moment late under load. It had failed once in four runs.
- **Live:** confirmed on wuntab.com after the deploy.

---

## 2026-10-13 · PR #24: built visuals site-wide, in place of screenshots and photos (merged)

**Merged by:** Claude, on the owner's "merge". Squash commit `0208562` on `main`, from branch `marketing/built-visuals`. PR #20 closed as superseded.

**Why:** the owner wanted every screenshot and photo replaced with visuals built like the hero phone: real text and shapes, sharp at any size. One visual per section, and short text.

**What changed:**
- **Eight new visuals**, in the hero phone's style with the demo restaurant's real dishes, prices and labels:
  - the delivery, catering and storefront phones;
  - a kitchen board on a tablet;
  - the dashboard card, captioned "Demo restaurant";
  - a search result;
  - a receipt;
  - the delivery flow diagram.
- **How they move:**
  - Each one plays once when it scrolls into view, then holds its last frame. Only the hero loops.
  - One thing moves at a time.
  - Anything over five seconds has a pause button.
  - With reduced motion, each shows its final state as a still.
- **Where they are:**
  - **Homepage:** the outcome tabs, the kitchen band (which is back), the product rows, and the pricing card, which gets the receipt.
  - **/how-it-works:** one visual per stage.
  - **Product pages:** one visual in each page's hero, plus the flow diagram on /delivery.
  - **/pricing:** the receipt.
  - The multi-location diagram now stacks on phones.
- **Copy:** every section is now a headline, at most two short lines and its visual. Longer text moved into the FAQs word for word; no fact or price changed (COPY.md).
- **Removed:** the screenshot pipeline: the shot list, SHOTS.md, the screenshot files, frames, crops, placeholders and their tests.

**How it was checked:**
- **Tests:** 76 Playwright tests passed and 1 was skipped (the existing legal skip), including the new visuals tests.
- **Script:** pages load less JavaScript than before, except /pricing (+2.5 KB). One shared 2.3 KB player runs everything.
- **Layout shift:** zero.
- **Evidence:** `docs/marketing-site/evidence/built-visuals/`.
- **Live:** confirmed on wuntab.com after the deploy. The homepage serves its 10 visuals and no screenshots.

**Open:** four follow-ups above (catering, receipt, delivery examples, two stage visuals).

---

## 2026-10-13 · PR #23: the hero's checkout shows the diner's 5% service fee (merged)

**Merged by:** Claude, self-merge on green on the owner's instruction. Squash commit `adb11a5` on `main`, from branch `marketing/hero-service-fee`.

**Why:** the owner's decision on the first PR #22 follow-up. Without the fee, the phone's checkout contradicted the pricing section on the same page.

**What changed:**
- **New line:** the phone's checkout shows "Service fee (5%) $0.60" between the subtotal (the "1 item $12.00" row) and the total. The fee is 5% of the subtotal. The wording and percentage are the same as /pricing and /terms.
- **New total:** $15.78 ($12.00 + $0.60 fee + $0.78 tax + $2.40 tip). It is the same on the checkout, the Pay button and the confirmation.
- **Calculated figures:** every amount is worked out from the subtotal, tax rate, fee and tip, so the figures can't disagree.
- **Unchanged:** the "View cart" bar still shows subtotal plus tax ($12.78), as the storefront calculates it.

**How it was checked:**
- **Tests:** 75 Playwright tests passed and 1 was skipped (the existing legal skip).
- **New test:** it checks the percentage against the terms clause, /pricing and /terms, checks where the line sits, and checks that the totals add up.
- **Live:** confirmed on wuntab.com after the deploy.

---

## 2026-10-13 · PR #22: the hero is a live phone that orders from the demo restaurant (merged)

**Merged by:** Claude, on the owner's "merge". Squash commit `119f62f` on `main`, from branch `marketing/hero-phone`.

**Why:** the owner wanted a moving hero: a phone drawn in HTML and CSS with real text, not a video or a screenshot.

**What changed:**
- **The hero, at every width, is now a phone on the saffron panel.** On the demo restaurant's storefront (Palm&Stone Kitchen), a diner:
  - opens Spiced Lamb Meatballs ($12.00);
  - picks spice level Hot;
  - adds it, checks out and pays $15.18;
  - sees "Order received" and "Ready by" a time 20 minutes after the visitor's own clock.
- **Then the order reaches the kitchen.** On desktop, ticket #1930 slides into the New column of the kitchen display beside the phone. On phones, the phone turns over to show that ticket. About 14 seconds, then it loops.
- **Everything on the screens is real.** The dishes, prices, options, tax, prep time and brand colour are the demo's own, read from its database. The layouts and labels are the storefront's and the kitchen display's. The only picture is the dish photo.
- **Behaviour:**
  - It plays only while on screen and while the tab is visible.
  - A pause/play button sits in the corner.
  - Only position and fade animate.
  - With reduced motion it shows the confirmation and the ticket as a still.
  - Screen readers hear one sentence.
- **The orders board screenshot** no longer appears in the hero. It stays in the catalog for `/order-management`.

**How it was checked:**
- **Tests:** 74 Playwright tests passed and 1 was skipped (the existing legal skip), including 10 new ones for the animation.
- **Script added:** 1,989 bytes (864 gzipped).
- **Layout shift:** zero at 390 and 1440 through a full loop.
- **Evidence** (recordings, stills, measurements): `docs/marketing-site/evidence/hero-phone/`.

**Open:** three follow-ups above: the 5% fee, the dish photo and the wording.

---

## 2026-10-12 · PR #21: hotfix, blurry screenshots held off wuntab.com until the 3x retakes (merged)

**Merged by:** Claude, self-merge on green on the owner's instruction. Squash commit `4cbe044` on `main`, from branch `marketing/hold-1x-shots`.

**Why:** the batch-1 screenshots are 1x captures. On phones and retina screens they are stretched up to about 3 times their pixel size and look blurry.

**What changed:**
- **The rule:** wuntab.com shows a screenshot only if its file has enough pixels for the frame it sits in, at a 390-wide phone (3x) and a 1440-wide desktop (2x). This is the check from PR #20. Today none of the eight files passes, so all eight are hidden.
- **No files deleted:** when a 3x file replaces a 1x file, it passes and shows again by itself; there is no flag to remember. Checked with temporary 3x copies, which were not kept.
- **Previews:** preview deployments still show the screenshots, so the layout stays visible.
- **The page without them:**
  - the hero is just the headline, the name field and Get Started;
  - the kitchen band is gone until its screenshot is back;
  - every other section keeps its text with no gaps;
  - the "Demo restaurant" caption goes with its image.
- **SHOTS.md:** reads 0 of 26 done, with 8 marked "Held: 1x, awaiting 3x retake".

**How it was checked:**
- **Tests:** 64 Playwright tests passed and 1 was skipped (the existing legal skip). New tests check that no held screenshot or empty container appears on production, and that previews still show them.
- **Homepage height on production:** 4,882px at 390 and 4,644px at 1440.

---

## 2026-10-11 · PR #19: layout pass, readable screenshots on phones, no beige (merged)

**Merged by:** Claude, on the owner's "merge 19". Squash commit `0566c6e` on `main`, from branch `marketing/layout-pass`.

**Why:** on phones the dashboard screenshots were shrunk so far that their text was 2.4–4.4px tall, which is unreadable. The owner also wanted the beige gone and a calmer, more deliberate layout.

**What changed:**
- **Readable screenshots on phones:** every screenshot now shows a close-up of its most important part instead of the whole screen. Screenshot text now renders at 9.3px or more on a 360-wide phone, and the kitchen display shows two tickets at near real size. The close-ups are set per screenshot in the catalog and cut from the same files when the page is shown; the files are not edited.
- **Colour and shape:**
  - The beige background is gone. The site now uses white, near-black text, the logo's navy and saffron, plus one pale cool grey for thin lines.
  - Cards and screenshots no longer have shadows.
  - Corners follow a hierarchy: screenshots and panels 20px, buttons and inputs 12px, list rows square.
- **Homepage, top to bottom:**
  - a wide orders board under the headline;
  - the three outcomes without a card, stacked on phones;
  - a new navy band with the kitchen display, the page's one bold moment ("Every order on one screen in your kitchen.");
  - the four products as simple rows, with small real crops for online ordering and order management;
  - the three steps joined by a line, a vertical list on phones;
  - pricing as the only card;
  - the FAQ;
  - a saffron band to finish.
  - Nothing on the page swipes sideways any more.
- **Product pages and `/how-it-works`:** the same close-ups and rules. Steps are a vertical list on phones, and "What's included" is a plain two-column list.
- **Step markers:** the numbers sit in saffron circles in ink, because saffron text on white is too faint to read.
- **New copy:** one line under the kitchen band's headline, restating the existing Kitchen Display description.

**How it was checked:**
- **Tests:** 62 Playwright tests passed and 1 was skipped (the existing legal skip). New tests cover each rule: readable phone screenshots, no sideways scrolling, no beige or shadows, the corner hierarchy, the step layout, the bands and the section order.
- **Homepage height at 390:** 4,335px became 6,778px. It's taller because the screenshots are now readable and the lists are vertical. It stays under the 10,000px limit.
- **Evidence:** before and after screenshots of the homepage, `/order-management` and `/online-ordering` at 360, 390 and 1440, with per-frame text sizes, in `docs/marketing-site/evidence/layout-pass/`.

---

## 2026-10-10 · PR #18: screenshots batch 1 on the site (merged)

**Merged by:** Claude, on the owner's "merge 18". Squash commit `5596dbb` on `main`, from branch `marketing/shots-batch1`.

**Why:** the owner supplied the first real product screenshots, already edited: the "Clover map" tab, the "Coming soon" button and the "Pay at store" chips were removed.

**What changed:**
- **Eight screenshots** went into `public/shots/` exactly as delivered: dash-overview, orders-board, order-drawer, kds, menu-editor, menu-editor-options, ordering-settings and promotions.
- **analytics.png was held back** because its top cards are cut off. A retake is coming (Follow-ups, item 3).
- **Where they show:**
  - the orders board in the homepage hero and the `/order-management` hero;
  - the order drawer, ordering settings and kitchen display on `/order-management`, with ordering settings also in the homepage's "Less busywork" tab;
  - the menu editor and the dashboard overview on `/how-it-works`;
  - promo codes and an item's availability and modifiers on `/online-ordering`.
- **Menu Management:** the item-options shot is set to appear there once that page exists, and it stays off `/order-management` (owner decision).
- **Images load fast:** browsers get AVIF or WebP versions sized to the screen, with the PNG as a fallback. Each frame keeps its space so nothing jumps. Only the hero loads straight away; the rest load as you scroll.
- **Scrollbar strip:** each capture has a 15px white strip down its right edge. The site hides it when showing the image; the files are untouched.
- **Demo figures:** frames that show the demo restaurant's sales figures carry a "Demo restaurant" caption, and a test makes sure no page copy quotes those figures (owner decision).
- **Phones:** in the homepage tabs, the swipe row now matches the height of the tab in view, so a short tab never sits over blank space.
- **SHOTS.md:** 8 of 26 done.

**Owner decisions on the PR:**
- Keep the order drawer without the 5% fee for now, with a retake reminder logged.
- Keep the demo figures, captioned.
- Leave both logos as they are for now.
- Log the cramped multi-location diagram as a follow-up.

**How it was checked:**
- **Tests:** 58 Playwright tests passed and 1 was skipped (the existing legal skip).
- **Frames:** 30 frames were checked at 360, 390 and 1440. Every image loads and shows in full except the hidden strip, and no page scrolls sideways.
- **Evidence:** before and after screenshots of the homepage, `/order-management`, `/online-ordering` and `/how-it-works`, in `docs/marketing-site/evidence/shots-batch1/`.

---

## 2026-10-07 · PR #17: site font switched from Bricolage Grotesque to Archivo (merged)

**Merged by:** Claude, on the owner's "merge 17". Squash commit `8a2a60d` on `main`, from branch `marketing/archivo`.

**Why:** the owner felt Bricolage Grotesque looked generic and chose Archivo, with exact settings.

**What changed:**
- **Font:** Archivo everywhere, with variable weight and its width axis. Bricolage is removed.
- **Headlines:** heavier (750) and 10% wider, and set smaller to suit: 34px on a phone, 70px on desktop.
- **Card titles:** 650 at 4% wider.
- **Body text, buttons, nav and FAQ:** normal width.
- **Text sizes:** still five site-wide.
- **Headline length:** every page headline is at most 4 lines at 360 wide and 3 lines on desktop. The product-page headline was given more room to get there.
- **Logo:** the WUNTAB wordmark is now drawn as outlines of its original lettering, so it looks the same as before whatever font the page uses.
- **Fallback fonts:** sized to Archivo for each kind of text, so the page doesn't jump when the font arrives. At desktop width nothing moves. At 390, two single lines re-wrap.
- **Mobile menu:** the Sell, Grow and Operate labels now use the nav style.

**How it was checked:**
- **Tests:** 56 Playwright tests passed and 1 was skipped (the existing legal skip). New tests cover:
  - the font settings for each kind of text;
  - no Bricolage left in the page or stylesheets;
  - headline line limits on every page;
  - no headline wider than its container;
  - the outlined logo.
- **Logo pixel comparison:** about 1.5% of inked pixels differ, all from edge anti-aliasing.
- **Evidence:** before and after screenshots of the homepage, `/online-ordering` and `/pricing` at 360, 390 and 1440, in `docs/marketing-site/evidence/archivo/`.

---

## 2026-10-07 · PR #16: design pass on the homepage, product pages, nav and footer (merged)

**Merged by:** Claude, on the owner's "merge" after reviewing the preview and the production screenshots. Squash commit `e33616f` on `main`, from branch `marketing/design-pass`.

**Why:** the owner asked for a calmer, more visual site with less text, built to their brief and their reference notes (owner.com itself wasn't reachable from the session). They gave the patterns only: no wording, images or customer content were taken.

**What changed:**
- **Homepage, in the owner's order:**
  - a hero with a "Your restaurant's name" field that opens Book a call with the name filled in;
  - outcome tabs (More direct orders, More repeat customers, Less busywork);
  - four product panels;
  - how it works in three steps;
  - one pricing card;
  - What we believe, which stays hidden until the owner writes it;
  - FAQ and the final call to action.
- **Moved off the homepage:** the six-step walkthrough, integrations and multi-location are on `/how-it-works`. A customer stories row is built but shows nothing until real customers are added.
- **Product pages:** the same panels and type. Capabilities are one-line chips. "Where it fits" was removed.
- **Look:** headlines at weight 600, five text sizes site-wide, near-black text, one warm panel colour, a saffron accent, rounded panels, 14px buttons, more space between sections. The logo keeps its navy.
- **Phones:** the header always shows the logo, Get Started and the menu. The menu opens full screen with an accordion for each of Sell, Grow and Operate. Card rows swipe sideways. Tap targets are 44px.
- **Shots:** four landscape photo slots were added. `SHOTS.md` now reads 0 of 24 done. `ASSETS.md` has a source and license table for the photos, which the owner will send with Unsplash links.

**Owner decisions on the PR:**
- The pricing honesty test change was accepted. The homepage shows two short points; `/pricing` keeps the full clause.
- The new styling on `/terms` and `/privacy` was accepted. No wording changed.
- The email fallback stays for the name field.
- The product-page chips stay.

**How it was checked:**
- **Tests:** 53 Playwright tests passed and 1 was skipped (the existing legal skip). The new `tests/design.spec.ts` covers:
  - text sizes and headline sizes;
  - tap targets;
  - the phone header and menu at 360, 390 and 430;
  - swipe rows and the tabs;
  - homepage section order and height;
  - the hidden sections;
  - with zero shots, no empty panel and no gap where an image would go.
- **Homepage height at 390:** 19,989px down to 4,784px with placeholders showing, and 14,472px down to 4,071px as wuntab.com shows it.
- **Sideways scroll at 360:** 14px before, none after.
- **Evidence:** `docs/marketing-site/evidence/design-pass/`.
- **Not run:** Lighthouse, because it isn't installed in the session.

---

## 2026-10-07 · PR #15: preview deployments show missing-shot placeholders; SHOTS.md generated (merged)

**Merged by:** Claude, self-merge on green on the owner's instruction. Squash commit `71bec8b` on `main`, from branch `marketing/shots-preview`.

**Why:** the owner wants to see where each missing screenshot goes without it showing on wuntab.com, and wants a shot list that can't drift from the site.

**What changed:**
- Preview deployments show a dashed box where a shot is missing, with what it should show, the file name and the size (for example `orders-board.webp · 1440×900`). wuntab.com still shows nothing, as after PR #14. The switch is Vercel's own `VERCEL_ENV` ("preview" vs "production"), so there's no flag to remember. Local builds behave like production.
- [`docs/marketing-site/SHOTS.md`](SHOTS.md) is generated from the same list the pages read (`src/lib/shot-placements.ts`). One row per shot gives the file, size, what it should show, every page and section, and Missing or Done. Status depends on whether the file is in `public/shots/`. The count at the top reads **0 of 20 done**. Four catalog shots belong to products without a page yet. They're listed separately and not counted.
- Every build regenerates it. On Vercel the build checks it instead, and fails if the committed copy is out of date. To refresh it, run `npm run shots`.

**How it was checked:**
- Locally, 41 Playwright tests passed and 1 was skipped (the existing legal-placeholder skip). New tests check three things: the production build contains no "Screenshot placeholder" text; a preview build shows a box for every missing shot on every page it belongs to, with its file name and size; and SHOTS.md matches the generator.
- tsc, eslint, honesty, copy-lint and boundary-check are clean.
- On the Vercel preview for the PR, the build log shows "shots-doc: SHOTS.md is up to date". `/order-management` showed the five boxes: orders-board, kitchen-ticket, order-drawer, ordering-settings and kds.

---

## 2026-10-07 · PR #14: hotfix, screenshot placeholders removed from the live site (merged)

**Merged by:** Claude, self-merge on green on the owner's instruction. Squash commit `b34195a` on `main`, from branch `marketing/hide-placeholders`.

**Why:** after PR #13, 15 dashed "Screenshot placeholder" boxes were live on the homepage and product pages.

**What changed:**
- A screenshot frame with no real file in `public/shots/` now renders nothing: no box, no label, no reserved space. The column or gallery around it goes too.
- Every section keeps its text.
- When a real file lands, its frame returns on its own.

**How it was checked:**
- **New test:** `tests/no-placeholders.spec.ts` fails if "Screenshot placeholder" appears in any built or served page. It fails against the old code and passes on the fix.
- **Full suite:** 37 passed, 1 skipped, built with production's indexing settings.
- **Visual check:** the homepage, `/online-ordering` and `/how-it-works` at 390 and 1440.

---

## 2026-10-07 · PR #13: phase 1 platform site (merged)

**Merged by:** Claude, on Marawan's instruction ("merge 13"). The PR was marked owner-review-only. Squash commit `51135a3` on `main`, from branch `marketing/phase-1`. CI was green (Vercel) and the branch merged cleanly.

What changed:
- **Nine pages:** `/`, `/how-it-works`, `/pricing`, and six product pages (`/online-ordering`, `/delivery`, `/catering`, `/restaurant-websites`, `/restaurant-seo`, `/order-management`).
- **Navigation:** a product mega-menu and an updated footer.
- **Screens:** every product screen is still a marked placeholder. The real screenshots aren't captured yet.

The site went live with two claims the PR flagged as not true in the platform today:
- **The 5% diner service fee:** checkout charges none.
- **The restaurant as merchant of record with its own payment account:** cards run on one platform account.

Both are owner findings 1 and 2 above. The full build list is in the PR description.

---

## 2026-10-05 · Demo order seed: dry run on a database branch (sabal-ros, not merged)

**Not merged.** Branch `demo/seed-orders` in sabal-ros (commit `1a6f5c5`) holds the seed scripts and migration 0085. There is no PR to main.

What it is: a guarded seed that gives the demo restaurant about 60 days of invented order history plus a live kitchen board, for product screenshots. It runs only on a Neon database branch (`demo-seed-dryrun`) made from production. Production was not written to. The demo's Clover connection on production was fingerprinted before and after the branch was set up, and it is unchanged.

How it was checked:
- 12 guard tests pass.
- The dry run went seed, reset, reseed, then live:
  - **Seed:** 1,459 orders.
  - **Reset:** 0 left.
  - **Reseed + live:** 1,467 orders.
- Other restaurants' rows stayed flat at every step.
- Every order total matches checkout's own pricing code.

Full counts and the side-effects table are in `apps/ros/scripts/demo-orders/README.md` on that branch. The cancel-text gap is logged above as finding 8.

---

## 2026-10-02 · PR #12: spec amended, the register becomes a build list (merged)

**Merged by:** Claude, self-merge on green (docs only). Squash commit `98ca3f2` on `main`, from branch `marketing/spec-amend-findings`.

What changed:
- `SPEC.md` sections 0, 2, 3 and 16 are amended on the owner's instruction:
  - The site showcases every product as available, with no Coming Soon labels.
  - The register is a build list, not a publishing gate.
  - The truth rules are reduced to seven: pricing (5% diner fee, $0 restaurant, matching `/terms`), payments (restaurant is merchant of record, WunTab never the processor), no invented proof, no SEO guarantees and no "Google can't read JavaScript", no review gating in copy, no delivery or POS provider names, and the cut list.
- The platform findings above are recorded.

## 2026-10-02 · PR #11: capability register proved against the platform code (merged)

**Merged by:** Claude, self-merge on green (docs only, approved by Marawan). Squash commit `6e02cfe` on `main`, from branch `marketing/register-proof`.

What changed: `REGISTER.md` now cites platform code (sabal-ros @ `92b07e6`, read-only) for every row that could be proved. Rows that depend on Sabal Signal stay Unknown ("needs Signal access"). The file adds four sections: Clover traced end to end, payments, the delivery fee, and the exact analytics metrics an operator sees.

What moved:
- 35 rows from Unknown to Live or Partial.
- 16 rows from Unknown to Not built.
- 12 rows stay Unknown: 8 need Signal access, and 4 are delivery rows waiting on confirmation that DoorDash production is live.
- 4 rows are new.
- The 12 Not built rows from the 09-27 brief were re-checked against the code: 11 are confirmed, and the kitchen display moved to Live (the brief was out of date).

What it found that the live site and legal documents get wrong (owner action, not fixed here):
- There is no 5% service fee in checkout.
- Card payments run on one platform merchant account, and money doesn't settle to the restaurant.
- Delivery is DoorDash sandbox by default.
- Printing works only through Clover.
- Form submissions don't reach the restaurant.

## 2026-10-02 · PR #10: marketing-site spec and capability register (merged)

**Merged by:** Claude, self-merge on green (docs only, approved by Marawan). Squash commit `6976b4e` on `main`, from branch `marketing/report`. Report only; nothing was built.

What it holds:
- `docs/marketing-site/SPEC.md`, committed unchanged. It's the source of truth for the redesign.
- `docs/marketing-site/REGISTER.md`: one row per capability, plus Marawan's decisions of 2026-10-02.

What it found:
- The platform repo couldn't be read from this session, so no capability has code proof yet. Every row is Unknown or, on Marawan's word, Not built, and nothing is cleared to publish.
- Clover order injection ships today, so it's a live POS integration, not "Coming".
- There's no analytics metric the site can name yet.
- Sabal Signal's copy describes review gating (only happy guests are asked for a Google review). Signal is off limits for now, and its rows stay Unknown.

Decisions recorded on 2026-10-02:
- The spec wins over the 09-27 brief: Coming Soon is for POS only, and the homepage doesn't lead with Google.
- Get Started stays "Book a call" until signup is proven end to end.
- PR #6 stays parked and is never merged whole.
- Sabal Signal is off limits.

## 2026-10-02 · PR #8: live homepage copy fix (merged)

**Merged by:** Claude, on Marawan's instruction ("merge 8"). Squash commit `5148325` on `main`.
**Live:** Vercel production deployment for `5148325` is READY. Not curled on wuntab.com, because this session's network policy blocks the domain.

What changed on wuntab.com:
- **New headline:** "Your restaurant's own website, with orders that print in your kitchen." The page no longer leads with Google.
- **Google wording:** removed every line that said or implied Google can't read or run JavaScript. They now say what we do: write the menu into the page itself, with labels that tell Google what each dish is.
- **Proof tickets removed:** the 220 vs 0 tickets, their intro and the "Measured September 2026" footnote are off the page, with nothing in their place. The measurement method was never documented in the repo, and an earlier commit called 220 illustrative.
- **Redirects:** `/platform-terms` now 301s to `/terms` (was 308). `/accessibility` no longer redirects to `/privacy` and returns 404, since nothing links to it.
- **Unchanged:** the "What Google sees" section heading and AI line, kept until the redesign. The Book a call mailto, which already went to hello@wuntab.com.

Checks: lint, honesty, copy-lint and boundary pass; Playwright 25 passed, 1 skipped. Two new tests: one for the two redirects, one that keeps the 220 vs 0 tickets off the page.

Still open: 19 unproven claims stay on the page until platform access lets each be checked against its register row. They're listed in the PR description.

## 2026-10-02 · PR #9: design skill and handoff docs (merged)

**Merged by:** Claude, self-merge on green (docs only, approved by Marawan). Squash commit `db29ee0` on `main`.

What changed: the design skill no longer allows "220 dishes Google can read, vs 0" or "One live restaurant in Orlando, measured head-to-head". It no longer calls the proof tickets the centerpiece, and its motion, image and do/don't sections were cleaned of them too. It records that the tickets come back only with a re-measurement whose method is committed, plus Marawan's approval. HANDOFF.md, ASSETS.md and COPY.md say the same. No site code changed.
