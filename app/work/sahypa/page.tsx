import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import ArrowNE from "@/components/ArrowNE";
import Footer from "@/components/Footer";
import SplitReveal from "@/components/SplitReveal";
import { AssetShelf, Counters, DriftShot, Filmstrip, PhoneRail, Reveal } from "@/components/case/kit";
import { PROJECTS } from "@/lib/projects";
import {
  AMBER,
  BLUSH,
  EDGE_DARK,
  EDGE_LIGHT,
  EMBER,
  FIRE,
  INK,
  LIME,
  LINE_DARK,
  LINE_LIGHT,
  OLIVE,
  PAPER,
  SAGE,
  SAND,
} from "./palette";
import { BotChat, Ecosystem, OfflineSwitch, OrderPath, ServerArt, type Product, type Step } from "./parts";

/**
 * sahypa.menu is not one product, and the case must not read like one. It
 * follows one order across the system first, then walks the products one at a
 * time, each on a colour of its own, and only then the parts no screen shows:
 * the bot, the AI, the server in the room. Every screen is the live demo's
 * Michelle Cafe, shot in English; the menus in the modern design, the waiter's
 * phone in the classic one at night, the way the owner runs them.
 */

const p = PROJECTS.find((x) => x.slug === "sahypa")!;
const TITLE = "SAHYPA.MENU — Vaflet LLC";

export const metadata: Metadata = {
  title: TITLE,
  description: p.desc,
  alternates: { canonical: "/work/sahypa" },
  openGraph: {
    type: "article",
    siteName: "Vaflet LLC",
    title: TITLE,
    description: p.desc,
    url: "/work/sahypa",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: p.desc },
};

const S = (n: string) => `/photos/sahypa/${n}.jpg`;

const PRODUCTS: Product[] = [
  {
    key: "Guest",
    name: "The table",
    who: "The guest",
    where: "their own phone, no app",
    line: "A camera on the code at the table opens the menu in the browser. Nothing to install, nobody to sign up — and one order for the whole table, from as many phones as sit at it.",
    plate: FIRE,
    ink: "#FFFFFF",
    screen: { src: S("g-cover"), alt: "Michelle Cafe's menu at table 5 in the modern design: reviews, the café's hours and the sections as photo tiles", kind: "phone" },
  },
  {
    key: "Tablet",
    name: "Table tablet",
    who: "Guests without a phone out",
    where: "the restaurant’s own tablet",
    line: "A tablet on the table that adds to the same order as the guests’ phones — and, because it talks to the server in the room, keeps taking orders when the internet is gone.",
    plate: SAGE,
    ink: INK,
    screen: { src: S("tb-home"), alt: "The table tablet at table 5: the café's banner, its rating and hours, and the menu's sections as large photo cards", kind: "desk" },
  },
  {
    key: "Waiter",
    name: "Waiter’s phone",
    who: "Waiters",
    where: "their own phones — browser or Android app",
    line: "The room on the waiter’s own phone: every table, the ones calling first. A round from a table rings one way and a call another, so a glance at the pocket is enough.",
    plate: AMBER,
    ink: INK,
    screen: { src: S("w-room"), alt: "The waiter's room in the dark theme: tables as tiles, with their orders and totals", kind: "phone" },
  },
  {
    key: "Till",
    name: "Till",
    who: "Cashier and manager",
    where: "any Windows computer",
    line: "An ordinary Windows computer becomes the till. Four ways to pay, a bill split as the table likes, bookings, debtors and delivery by phone — and a senior’s PIN wherever money comes off a bill.",
    plate: INK,
    ink: "#FFFFFF",
    screen: { src: S("t-room"), alt: "The till's room: tables by hall with their totals, bookings and the delivery and takeaway queues", kind: "desk" },
  },
  {
    key: "Kitchen",
    name: "Kitchen screen",
    who: "Cooks",
    where: "a tablet or a screen on the pass",
    line: "Tickets per station, oldest first, with a timer that turns when a dish runs long. A cook ticks a dish done and the waiter hears that this one is ready — not the whole round.",
    plate: EMBER,
    ink: "#FFFFFF",
    screen: { src: S("k-board"), alt: "The kitchen screen: tickets for tables and a delivery, each with its timer and dishes to tick off", kind: "desk" },
  },
  {
    key: "Stock",
    name: "Stock and recipes",
    who: "Owner and manager",
    where: "the panel, even with no internet",
    line: "A paid table writes its ingredients off by recipe, so every portion has a cost and a margin — and a dish whose ingredient has run out can take itself off every menu.",
    plate: SAND,
    ink: INK,
    screen: { src: S("p-costing"), alt: "The panel's costing: every dish with its price, its cost, its margin and the share the cost takes", kind: "desk" },
  },
  {
    key: "Panel",
    name: "Owner’s panel",
    who: "Owner and manager",
    where: "any browser, or installed on a phone",
    line: "The menu with photos, the floor and its QR codes, staff with a PIN and permissions each, revenue, what sells and what guests say — from any browser, or from the panel installed on a phone.",
    plate: LIME,
    ink: "#FFFFFF",
    screen: { src: S("p-summary"), alt: "The panel's summary: what needs attention, the hall now, the open shift, today's revenue and the period's figures", kind: "desk" },
  },
  {
    key: "Server",
    name: "Restaurant server",
    who: "Nobody — it runs itself",
    where: "the till’s own computer",
    line: "The restaurant’s own copy of the system, on the computer by the till. The orders, the till, the kitchen and the printers live on it, which is why a shift does not stop when the internet does.",
    plate: BLUSH,
    ink: INK,
    art: <ServerArt />,
  },
];

/** One order, from the table to the owner's pocket. */
const STEPS: Step[] = [
  {
    title: "The guest orders from the table",
    body: "Dishes leave the guest’s own phone as one round for the whole table — with the service charge worked out before anyone asks.",
    screen: { src: S("g-sent"), alt: "The guest's phone right after the order was sent to the waiter", kind: "phone" },
  },
  {
    title: "The waiter accepts it",
    body: "It lands on the waiter’s phone with its own ring, even with the screen off. One tap checks it and accepts it; a guest’s order is not fired until somebody on the floor has.",
    screen: { src: S("w-new"), alt: "The waiter's phone: a new round from a table waiting to be accepted", kind: "phone" },
  },
  {
    title: "The kitchen cooks it",
    body: "On the kitchen screen of the station that cooks it, or on a paper ticket where the restaurant keeps paper — what to cook, and not a single price.",
    screen: { src: S("k-board"), alt: "The kitchen screen with the round's dishes on a ticket of their own", kind: "desk" },
  },
  {
    title: "The till closes the table",
    body: "Cash, card, transfer or on account, split however the table likes. A sum below the bill cannot be taken — not by the screen, not by the server.",
    screen: { src: S("t-pay"), alt: "The till's payment screen: the table's check, the ways to pay and the change", kind: "desk" },
  },
  {
    title: "Stock writes itself off",
    body: "The moment the table is paid, every ingredient in its dishes leaves the shelf by recipe. Nobody counts lamb in a notebook at midnight.",
    screen: { src: S("p-stock"), alt: "The panel's stock: what is on the shelves and what is running low", kind: "desk" },
  },
  {
    title: "The owner hears about it",
    body: "The day’s revenue and what sold in the panel — and anything that was not routine, a discount, a late round, a till gone quiet, in Telegram.",
    screen: { src: S("p-phone"), alt: "The owner's panel on a phone: today's summary", kind: "phone" },
  },
];

const GUEST = [
  { src: S("g-cover"), caption: "The table — reviews, hours and the sections as photos" },
  { src: S("g-section"), caption: "A section — every dish with its photo and price" },
  { src: S("g-dish"), caption: "A dish — its options, a note, how many" },
  { src: S("g-cart"), caption: "The cart — the whole table’s round in one place" },
  { src: S("g-sent"), caption: "Sent — the round under the table’s orders, the bill closed by the waiter" },
  { src: S("g-bill"), caption: "The bill — dishes, service, and what to pay" },
  { src: S("g-reviews"), caption: "Reviews — each one says where it was written" },
  { src: S("g-about"), caption: "The place — open now, the hours, and a route there" },
];

const TABLET = [
  { src: S("tb-section"), caption: "A section — four dishes across, the sections along the top" },
  { src: S("tb-dish"), caption: "A dish — its options, sized for a finger across the table" },
  { src: S("tb-cart"), caption: "The order — what is new on top, what the kitchen already has below" },
];

const WAITER = [
  { src: S("w-room"), caption: "The room — my tables, the calling ones first" },
  { src: S("w-new"), caption: "A new round — checked and accepted in one tap" },
  { src: S("w-table"), caption: "A table — its rounds, its check and tonight’s booking" },
  { src: S("w-move"), caption: "Move — dishes to another table, the free ones marked" },
  { src: S("w-handover"), caption: "Hand over — a table, its calls and its bill to a colleague" },
  { src: S("w-room-all"), caption: "The whole room — every table, and whose it is" },
  { src: S("w-stop"), caption: "The stop list — a dish off every guest’s menu at once" },
  { src: S("w-settings"), caption: "Settings — classic or new, vibration, the night theme" },
];

const TILL = [
  { src: S("t-room"), caption: "The room — every table by hall, bookings in place, delivery and takeaway beside" },
  { src: S("t-order"), caption: "A table — the dish grid on the left, the round building on the right" },
  { src: S("t-void"), caption: "Cancel a dish — a reason, and whether the stock is written off" },
  { src: S("t-approval"), caption: "A senior’s PIN — before anything comes off a bill" },
  { src: S("t-split"), caption: "Split — one bill, paid by as many as like" },
  { src: S("t-pay"), caption: "Payment — cash, card, transfer or on account, and the change counted" },
  { src: S("t-bookings"), caption: "Bookings — a time, a name, a phone and how many" },
  { src: S("t-delivery"), caption: "Delivery by phone — an address, a name, the dishes, and it’s on its way" },
  { src: S("t-takeaway"), caption: "Takeaway — a sale at the counter, no table needed" },
  { src: S("t-till"), caption: "The shift — cash in the drawer, money in and out, an X report and the close" },
];

/** The owner's Telegram: worded as the bot's own English catalogue words it. */
const BOT = [
  {
    from: "bot" as const,
    title: "Discount on a bill",
    lines: ["Michelle Cafe", "whole bill — 46.50 TMT", "By: Aýna", "Reason: “regular guest”", "Table 7"],
    tone: FIRE,
  },
  {
    from: "bot" as const,
    title: "A guest’s order was not accepted",
    lines: ["Order #124, table 3 has been waiting 5 min", "The waiter may not be looking at the phone — worth going over."],
    tone: AMBER,
  },
  {
    from: "bot" as const,
    title: "Michelle Cafe · stock",
    lines: ["Running low:", "• Lamb — 1.8 kg (min 5 kg)", "Ran out:", "• Ayran — “Ayran” on the stop list"],
    buttons: ["Shopping list", "Open stock"],
    tone: "#7FB06A",
  },
  { from: "owner" as const, lines: ["How much did we take on Friday?"] },
  {
    from: "bot" as const,
    lines: ["Friday: 10,239.80 TMT from 68 paid checks, an average of 150.59. Lamb kebab sold the most."],
  },
];

/** What the bot will tell the owner about, without being asked. */
const NOTICES = [
  "Every void, discount and price change — who, how much and why",
  "A table calling a waiter for more than three minutes",
  "A guest’s order nobody accepted",
  "The restaurant’s server or a printer gone quiet",
  "The shift closed, with the takings — or not closed at all",
  "A bad review",
  "Stock below its minimum, or run out, with a shopping list",
  "A debtor at their limit",
  "A large write-off",
  "Every Monday, the week in one picture",
];

/** The AI the platform can switch on for a restaurant, one function at a time. */
const AI = [
  ["Translate the menu", "Fixes the spelling and puts every dish into all four languages as one job. The owner reviews it before it is saved."],
  ["Read an invoice", "A supplier’s invoice from a photo, a PDF or a spreadsheet becomes a stock delivery — posted only once the owner says so."],
  ["Describe a dish", "Reads the dish’s recipe card and writes its description in every menu language from the real ingredients, with calories, protein, fat and carbs per portion. On one restaurant’s whole menu: 368 of 370 dishes described."],
  ["Ask about sales", "A question in plain words, in Telegram — “how much on Friday?” — answered from the restaurant’s own figures."],
  ["Advise", "On prices, on what to buy and on the menu itself: which dishes earn their place and which do not."],
  ["Reviews", "A reply drafted for each review, and what the reviews keep saying, read across all of them."],
  ["Explain", "A weekly digest, and a button on the panel’s charts that says in words what a chart is showing."],
];

/** Where the line is drawn, in the product's own words. */
const KNOWS = [
  [
    "No account, ever",
    "No sign-up, no phone number, no app. A phone mints its own token, the server keeps it in a cookie it set, and it never travels in a link — a token in a query string is a credential in every proxy log.",
  ],
  [
    "One restaurant’s own guests",
    "«First seen» means here, not on the platform: a restaurant is never shown where else a guest eats. Ask for somebody else’s guest and the answer is that there is no such guest.",
  ],
  [
    "Nothing reaches the till",
    "Guest history, events and reviews stay in the cloud and never replicate to the restaurant’s computer. The machine on the floor has no question they answer.",
  ],
  [
    "The funnel counts itself honestly",
    "Menu opened, section opened, dish opened, cart opened — measured by the product itself, with no third-party script on a guest’s phone, and sent only after the screen has already drawn. The fifth step is read from the orders, so the surface being measured cannot inflate its own figure.",
  ],
  [
    "A review comes from a seat",
    "Only from a table the restaurant’s own staff closed, once per seat, within a fortnight — from the guest’s phone or the tablet at the table, and it says which. The restaurant may answer it or report it, and only the platform can take it down.",
  ],
  [
    "The AI does not count",
    "Every figure the AI talks about is worked out by the product’s own code first; the model is only allowed to put it into words. Even a portion’s calories are the code’s sum — the model only knows what a hundred grams of each ingredient holds. A digest cannot invent a revenue.",
  ],
];

/** The decisions that let a restaurant run it without us. */
const RUNS = [
  [
    "Four languages",
    "Turkmen, Russian, English and Turkish on every screen — the guest’s, the tablet’s, the waiter’s, the kitchen’s, the till and the panel — and in the bot, where each chat picks its own.",
  ],
  [
    "People",
    "Owner, manager, waiter, cashier and cook, each with a PIN for the floor and permissions that can be set person by person. The till draws only the doors a job needs, and every door still checks on its own.",
  ],
  [
    "The staff’s app",
    "One Android app for waiters, table tablets and the kitchen, handed out by the restaurant’s own computer over its own Wi-Fi — no store, no internet, set up by scanning one code. It rings with the screen off and updates itself when nobody is holding it.",
  ],
  [
    "Updates",
    "A few megabytes, fetched ahead of time and installed only once the shift is closed and no table has guests. If the new version does not come up healthy within ten minutes, it rolls itself back. A second till and every phone and tablet take theirs from the server in the room.",
  ],
  [
    "Backups",
    "Every six hours, checked for integrity, kept on the computer itself — so the restaurant’s own data does not depend on the line out of it either.",
  ],
  [
    "Support without a visit",
    "Every till, phone and tablet reports its own network from the inside. We can see what is wrong, restart a server, resync it or install its update from our own panel — nobody drives across Ashgabat to reboot a router.",
  ],
  [
    "Who owns what",
    "There is no merge: every kind of record has one owner. The price of a dish is the cloud’s, having run out of it is the kitchen’s, and a ticket is born in the cloud when a guest scans and becomes the machine’s the moment the floor accepts it. A new kind of record does not compile until somebody has decided.",
  ],
  [
    "A code that outlives us",
    "A table’s address is derived, not stored: six characters with no 0 or O, no 1 or l, drawn once for the restaurant and never changed. Printed codes outlive deployments, so nothing on the wall has to be reprinted.",
  ],
  [
    "Two plans",
    "The free one runs the floor: the menus, the waiters, the till, the kitchen and the server. The full one adds stock, costing and the deeper analytics.",
  ],
];

const para = "text-[17px] leading-relaxed opacity-80 md:text-[19px]";

function Pill({ children }: { children: string }) {
  return <p className="sh-pill">{children}</p>;
}

/** One landscape screen with a shadow, for the shots that stand on their own in a section. */
function Shot({ src, alt, ratio = "aspect-[16/10]", edge, sizes = "(min-width: 768px) 60vw, 100vw" }: { src: string; alt: string; ratio?: string; edge?: string; sizes?: string }) {
  return (
    <div
      className={`relative ${ratio} w-full overflow-hidden rounded-[1rem] md:rounded-[1.25rem]`}
      style={{ boxShadow: `0 30px 60px -24px rgba(0,0,0,0.35)${edge ? `, inset 0 0 0 1px ${edge}` : ""}` }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

export default function SahypaPage() {
  const next = PROJECTS[(PROJECTS.findIndex((x) => x.slug === "sahypa") + 1) % PROJECTS.length];
  const paper = { backgroundColor: PAPER, color: INK };
  const ink = { backgroundColor: INK, color: "#FFFFFF" };

  return (
    <main className="sh-case" style={paper}>
      {/* ---- the name --------------------------------------------------- */}
      <section className="pt-32 md:pt-44" style={paper}>
        <div className="shell">
          <Link
            href="/work"
            className="text-xs font-bold uppercase tracking-[0.2em] underline underline-offset-4 hover:bg-[#13161C] hover:text-white hover:no-underline"
          >
            ← All work
          </Link>
          <div className="mt-10">
            <Pill>Restaurant system · Turkmenistan</Pill>
          </div>
          {/* the wordmark's rule: the product after the dot is quieter than the name */}
          <SplitReveal as="h1" onLoad className="display-1 sh-title mt-6">
            sahypa<span className="opacity-45">.menu</span>
          </SplitReveal>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-3">
            <p className="max-w-[52ch] text-[17px] leading-relaxed opacity-85 md:text-[19px]">{p.desc}</p>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-60">
              {p.services.split(" · ").map((s, i) => (
                <Fragment key={s}>
                  {i > 0 && " · "}
                  <span className="whitespace-nowrap">{s}</span>
                </Fragment>
              ))}
            </p>
          </div>
        </div>

        <div className="mt-12 px-5 md:mt-16 md:px-10">
          <DriftShot
            src={S("l-hero")}
            alt="sahypa.menu's front page: the whole restaurant in one system, with the live demo one click away"
            className="aspect-[16/10] w-full"
            priority
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[inherit]"
              style={{ boxShadow: `inset 0 0 0 1px ${EDGE_LIGHT}` }}
            />
          </DriftShot>
        </div>
      </section>

      {/* ---- the brief --------------------------------------------------- */}
      <section className="shell py-24 md:py-36" style={paper}>
        <Pill>The brief</Pill>
        <SplitReveal className="display-2 mt-8 max-w-[16ch] leading-[1.06]">
          One system instead of a zoo of apps
        </SplitReveal>
        <Reveal>
          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
            <p className={para}>
              A restaurant in Ashgabat usually runs on a zoo: a QR menu from
              one vendor, a till from another, orders carried to the kitchen by
              hand, stock in a notebook, and the day’s takings added up at
              midnight.
            </p>
            <p className={para}>
              Every one of them stops when the internet does, and here it does
              — the provider drops, a storm passes, somebody reboots the router
              in the middle of a Friday.
            </p>
            <p className={para}>
              So we built the whole restaurant as one system: the table and the
              tablet on it, the waiter’s phone, the till, the kitchen, the
              stock, the owner’s panel — and a server in the room that keeps the
              floor working on its own.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ---- the family -------------------------------------------------- */}
      <section className="shell pb-24 md:pb-36" style={paper}>
        <Pill>The system</Pill>
        <SplitReveal className="display-2 mt-8 max-w-[15ch] leading-[1.06]">
          Eight products, one system
        </SplitReveal>
        <p className="mt-8 max-w-[46ch] text-[15px] leading-relaxed opacity-70 md:text-[17px]">
          Each on a colour of its own. Point at one to see who holds it and what
          it runs on.
        </p>
        <div className="mt-14 md:mt-20">
          <Ecosystem products={PRODUCTS} line={LINE_LIGHT} />
        </div>
        <p className="mt-14 max-w-[60ch] text-[15px] leading-relaxed opacity-70 md:mt-20 md:text-[17px]">
          Around them: a bot that keeps the owner told, eleven AI functions, an
          Android app for the staff, and a platform panel of our own, where
          restaurants are brought on, looked after and supported without a
          visit. Next on the same core is <span className="font-bold">sahypa.delivery</span>,
          in development — one basket across several restaurants, a bonus
          wallet, delivery zones drawn on a map.
        </p>
      </section>

      {/* ---- one order, through the system ------------------------------- */}
      <section className="shell py-24 md:py-0" style={ink}>
        <div className="md:pt-32">
          <Pill>The path of one order</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[16ch] leading-[1.06]">
            Nobody rewrites anything
          </SplitReveal>
          <p className="mt-8 max-w-[46ch] text-[15px] leading-relaxed opacity-70 md:text-[17px]">
            One order crosses the whole system on its own — and ends on the
            shelf and in the owner’s pocket. Scroll it along.
          </p>
        </div>
        <div className="mt-14 md:mt-0">
          <OrderPath steps={STEPS} />
        </div>
      </section>

      {/* ---- the table --------------------------------------------------- */}
      <section style={{ backgroundColor: FIRE, color: "#fff" }}>
        <div className="shell pt-24 md:pt-36">
          <Pill>Guest</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[15ch] leading-[1.06]">
            The table orders for itself
          </SplitReveal>
          <Reveal>
            <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
              <p className={para}>
                A camera on the code at the table, and the menu opens in the
                browser — in Turkmen, Russian, English or Turkish, with no app
                and no sign-up.
              </p>
              <p className={para}>
                Every phone at the table adds to one order, and the bill reads
                the same way. A waiter or the bill is one tap away; the way to
                the place opens on its real map, not on a pin.
              </p>
              <p className={para}>
                The owner picks the menu’s look and sees it live before a guest
                does. It keeps the menu readable with no signal, and it is the
                only place a review can be written — by somebody who sat there.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="shell flex flex-wrap items-baseline justify-between gap-4 pt-16 md:pt-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-80">Michelle Cafe, table 5 · the modern design</p>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-80">390 px · a phone over a plate</p>
        </div>
        <PhoneRail shots={GUEST} />
        <div className="shell pb-24 md:pb-36">
          <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-14">
            <div>
              <Pill>Places</Pill>
              <p className="sh-display mt-6 max-w-[14ch] text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.08]">
                Found before anybody sits down
              </p>
              <p className="mt-6 max-w-[44ch] text-[17px] leading-relaxed opacity-85">
                Every restaurant on the system also gets a public page in the
                directory at sahypa.menu — 162 of them now — with its menu, its
                hours and its reviews, sorted by name, by rating, or by who is
                open now.
              </p>
            </div>
            <Shot src={S("l-places")} alt="The places directory: search, sorting, and restaurant cards with their photos" sizes="(min-width: 768px) 55vw, 100vw" />
          </div>
        </div>
      </section>

      {/* ---- the tablet -------------------------------------------------- */}
      <section style={{ backgroundColor: SAGE, color: INK }}>
        <div className="shell pt-24 md:pt-36">
          <Pill>Tablet</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[16ch] leading-[1.06]">
            A menu that stays on the table
          </SplitReveal>
          <Reveal>
            <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
              <p className={para}>
                For the guest who would rather not take out a phone, the
                restaurant puts its own tablet on the table. It adds to the
                very same order as the phones at that table.
              </p>
              <p className={para}>
                It calls a waiter, asks for the bill, and takes a review at the
                end of the visit — and a review written on it says so, beside
                the ones from phones.
              </p>
              <p className={para}>
                A guest’s phone orders over the internet. The tablet orders
                through the server in the room, so when the line drops it goes
                on taking orders, and a cart it could not send waits for it.
              </p>
            </div>
          </Reveal>
          <div className="mt-16 md:mt-24">
            <Shot src={S("tb-home")} alt="The table tablet at table 5 in the modern design: the café, its rating and hours, the sections as photo cards, and the buttons for the order, a waiter and the bill" ratio="aspect-[1180/820]" edge={EDGE_LIGHT} sizes="(min-width: 768px) 80vw, 100vw" />
          </div>
        </div>
        <Filmstrip shots={TABLET} ratio="aspect-[1180/820]" edge={EDGE_LIGHT} />
      </section>

      {/* ---- the waiter -------------------------------------------------- */}
      <section style={{ backgroundColor: AMBER, color: INK }}>
        <div className="shell pt-24 md:pt-36">
          <Pill>Waiter</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[15ch] leading-[1.06]">
            The whole floor in a pocket
          </SplitReveal>
          <Reveal>
            <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
              <p className={para}>
                Waiters use their own phones, in a browser or in the staff’s
                Android app. The room comes from the restaurant’s own server, so
                nothing on the floor needs the internet.
              </p>
              <p className={para}>
                A new round rings in two rising runs, a call in three pulses —
                told apart without looking. Dishes move to another table, a
                table is handed to a colleague, and the kitchen’s «ready» comes
                dish by dish.
              </p>
              <p className={para}>
                The stop list sits in the header: a dish marked out there leaves
                every guest’s menu at once. And at night the phone goes dark
                with the room, instead of lighting a waiter’s face.
              </p>
            </div>
          </Reveal>
        </div>
        <div className="shell flex flex-wrap items-baseline justify-between gap-4 pt-16 md:pt-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-80">Batyr’s phone · the classic design, the night theme</p>
        </div>
        <PhoneRail shots={WAITER} edge={EDGE_DARK} />
      </section>

      {/* ---- what the scan leaves behind ---------------------------------- */}
      <section className="shell py-24 md:py-36" style={paper}>
        <Pill>What it knows</Pill>
        <SplitReveal className="display-2 mt-8 max-w-[16ch] leading-[1.06]">
          A scan leaves more than an order
        </SplitReveal>
        <Reveal>
          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
            <p className={para}>
              A restaurant has never had a way to count the people who walk in.
              Here every phone that scans is counted — as a device, not as a
              person, which is a distinction the panel makes in writing.
            </p>
            <p className={para}>
              Some of it is service, this minute: a table whose phones are about
              to die shows the waiter a figure, because a dead phone is a table
              that has to be served by hand.
            </p>
            <p className={para}>
              The rest is the restaurant’s own trade: who came back, what they
              order every time, and the dishes guests open again and again but
              almost never order — a photo or a price that is not working.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 md:mt-24 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-10">
          <figure>
            <div
              className="relative aspect-[1170/2532] w-full overflow-hidden rounded-[1.1rem] md:rounded-[1.6rem]"
              style={{ boxShadow: `0 30px 60px -28px rgba(19,22,28,0.4), inset 0 0 0 1px ${EDGE_LIGHT}` }}
            >
              <Image
                src={S("w-battery")}
                alt="The waiter's room in the dark theme: table 5 carries a 9 per cent battery chip beside its guest count"
                fill
                sizes="(min-width: 768px) 32vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-[13px] leading-relaxed opacity-75">
              <span className="font-bold">9% at table 5.</span> It shows at twenty
              per cent and below, takes the lowest phone at the table, and is
              forgotten after half an hour — a healthy battery is not news, and
              an icon on every table is an icon nobody sees.
            </figcaption>
          </figure>

          <div className="grid gap-8 md:gap-10">
            {[
              {
                src: S("p-guests"),
                alt: "The panel's guests board: devices, new ones, who came back, and rounds that came from a phone",
                bold: "Devices, not people.",
                note: "The board says so under its own table: a cleared browser, a private tab, a second phone or a shared one each start a new guest, and returns are undercounted. A screen that promised «regulars» would be claiming more than the row holds.",
              },
              {
                src: S("p-orders"),
                alt: "The panel's orders board: rounds by where they came from — a waiter, the QR menu, the tablets, delivery and takeaway",
                bold: "Where each round came from.",
                note: "The orders board counts a waiter’s rounds, the QR menu’s, the tablets’ and delivery’s apart — so an owner sees how much of the room now orders on its own, with nobody writing it down.",
              },
            ].map((card) => (
              <figure key={card.src}>
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[1rem] md:rounded-[1.25rem]"
                  style={{ boxShadow: `0 30px 60px -28px rgba(19,22,28,0.35), inset 0 0 0 1px ${EDGE_LIGHT}` }}
                >
                  <Image src={card.src} alt={card.alt} fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-4 max-w-[70ch] text-[13px] leading-relaxed opacity-75">
                  <span className="font-bold">{card.bold}</span> {card.note}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-16 md:mt-24">
          <p className="sh-display max-w-[20ch] text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.1]">
            And the part it refuses to know
          </p>
          <Reveal y={16} stagger={0.05}>
            {KNOWS.map(([title, note]) => (
              <div
                key={title}
                className="grid gap-2 py-6 md:grid-cols-[26%_1fr] md:gap-10"
                style={{ borderTop: `1px solid ${LINE_LIGHT}` }}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em]">{title}</p>
                <p className="max-w-[64ch] text-[16px] leading-relaxed opacity-85 md:text-[17px]">{note}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- the till ---------------------------------------------------- */}
      <section style={ink}>
        <div className="shell pt-24 md:pt-36">
          <Pill>Till</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[16ch] leading-[1.06]">
            An ordinary Windows computer is the till
          </SplitReveal>
          <Reveal>
            <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
              <p className={para}>
                One installer turns any Windows computer into the till and the
                restaurant’s server at once, and tunes Windows for the job: no
                sleep, no update restarts in the middle of service.
              </p>
              <p className={para}>
                Cash, card, transfer or on account, a bill split as the table
                likes, refunds dish by dish. Bookings, debtors, takeaway and
                delivery orders taken by phone live on the same screen.
              </p>
              <p className={para}>
                A void, a discount, a debt or the shift’s close asks for a
                senior’s PIN — and every one of them reaches the owner’s
                Telegram with who did it and why.
              </p>
            </div>
          </Reveal>
        </div>
        <Filmstrip shots={TILL} edge={EDGE_DARK} />
      </section>

      {/* ---- the kitchen ------------------------------------------------- */}
      <section style={{ backgroundColor: EMBER, color: "#fff" }}>
        <div className="shell py-24 md:py-36">
          <Pill>Kitchen</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[15ch] leading-[1.06]">
            The pass gets a screen
          </SplitReveal>
          <Reveal>
            <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
              <p className={para}>
                Tickets per station, oldest first, swiped along like cards. A
                timer on each turns amber, then red, when a dish runs longer
                than it should.
              </p>
              <p className={para}>
                A cook ticks a dish done and the waiter is told that dish is
                ready — not the whole round. The screen shows a photo menu with
                each dish’s recipe, and never a price or a guest’s address.
              </p>
              <p className={para}>
                The panel learns how long each dish, station, cook and hour
                really takes. A kitchen that would rather keep paper keeps
                paper: the screen is a switch in the settings.
              </p>
            </div>
          </Reveal>
          <div className="mt-16 md:mt-24">
            <Shot src={S("k-board")} alt="The kitchen screen: tickets for tables and a delivery, timers, one ticket running late, dishes ticked off" edge={EDGE_DARK} sizes="(min-width: 768px) 80vw, 100vw" />
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:mt-10 md:gap-10">
            <Shot src={S("k-menu")} alt="A dish opened from a delivery ticket on the kitchen screen: its photo, its recipe per portion and the Ready button, with no price" edge={EDGE_DARK} sizes="(min-width: 640px) 45vw, 100vw" />
            <Shot src={S("k-stations")} alt="The kitchen screen's station picker: all stations, cold kitchen, grill and hot kitchen, each with its count of tickets" edge={EDGE_DARK} sizes="(min-width: 640px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* ---- stock -------------------------------------------------------- */}
      <section style={{ backgroundColor: SAND, color: INK }}>
        <div className="shell py-24 md:py-36">
          <Pill>Stock</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[15ch] leading-[1.06]">
            Every portion has a price
          </SplitReveal>
          <Reveal>
            <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
              <p className={para}>
                Each dish has a recipe, and a recipe can hold another — a sauce,
                a dough, a stock made in the kitchen. When a table is paid, its
                ingredients leave the shelf by those recipes.
              </p>
              <p className={para}>
                So every portion has a cost, a margin and a share of its price,
                against a target the owner sets. Deliveries, write-offs with a
                photo, and a stocktake counted on a phone keep the shelf honest.
              </p>
              <p className={para}>
                When an ingredient is down to less than one portion, its dishes
                can leave every menu by themselves, and come back with the next
                delivery. And it all works from the server’s own panel when the
                internet does not.
              </p>
            </div>
          </Reveal>
          <div className="mt-16 md:mt-24">
            <AssetShelf
              plain
              ratio="aspect-[16/10]"
              edge={EDGE_LIGHT}
              items={[
                { src: S("p-costing"), title: "Costing", note: "Price, cost, margin and the cost’s share, dish by dish", wide: true },
                { src: S("p-techcard"), title: "A recipe", note: "What goes in, how much, and what it costs" },
                { src: S("p-stockdoc"), title: "A delivery", note: "What came in, at what price — typed, or read off the invoice" },
                { src: S("p-stock"), title: "The shelf", note: "What there is, and what is running low", wide: true },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ---- the panel --------------------------------------------------- */}
      <section style={{ backgroundColor: LIME, color: "#fff" }}>
        <div className="shell py-24 md:py-36">
          <Pill>Panel</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[15ch] leading-[1.06]">
            The owner sees it from home
          </SplitReveal>
          <Reveal>
            <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
              <p className={para}>
                The panel opens in any browser and installs on a phone with
                layouts of its own: the day so far on one page, the menu with
                photos and a stop list, the floor with its QR codes.
              </p>
              <p className={para}>
                Staff with a PIN and permissions set person by person. A paper
                menu in the restaurant’s own colours, straight to PDF, and a
                receipt that prints the restaurant’s own logo.
              </p>
              <p className={para}>
                Revenue, the average check, what sells, how staff and the
                kitchen perform, for any period, out to Excel. Reviews arrive
                here too, and get answered where the guest will read them.
              </p>
            </div>
          </Reveal>
          <div className="mt-16 md:mt-24">
            <AssetShelf
              plain
              ratio="aspect-[16/10]"
              edge={EDGE_DARK}
              items={[
                { src: S("p-summary"), title: "Summary", note: "What needs attention, the hall now, the shift, the day’s figures", wide: true },
                { src: S("p-menu"), title: "Menu", note: "Sections as photos, in the order a guest sees them" },
                { src: S("p-guestmenu"), title: "The guest’s menu", note: "Its look, picked and previewed before a guest sees it" },
                { src: S("p-staff"), title: "Staff", note: "A role, a PIN and permissions per person" },
                { src: S("p-analytics"), title: "Analytics", note: "Any period, by section or by dish, out to Excel" },
                { src: S("p-floor"), title: "The floor", note: "Every table now — whose it is, how long, and what it owes" },
                { src: S("p-reviews"), title: "Reviews", note: "Read, answered, or reported" },
              ]}
            />
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-24 md:gap-10">
            {[
              { src: S("p-print-menu-sheet"), title: "The printed menu", note: "Its own colours and type, A4 or A5, straight to PDF" },
              { src: S("p-qr-sheet"), title: "The table codes", note: "One sheet to print, cut and stick — the code never changes" },
            ].map((sheet) => (
              <figure key={sheet.src}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1rem] bg-white md:rounded-[1.5rem]">
                  <Image
                    src={sheet.src}
                    alt={`${sheet.title} — ${sheet.note}`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-contain p-4 md:p-8"
                  />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em]">{sheet.title}</span>
                  <span className="text-[11px] opacity-70">{sheet.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---- the bot and the AI ------------------------------------------ */}
      <section style={{ backgroundColor: OLIVE, color: "#fff" }}>
        <div className="shell py-24 md:py-36">
          <Pill>Bot</Pill>
          <SplitReveal className="display-2 mt-8 max-w-[16ch] leading-[1.06]">
            The restaurant writes to its owner
          </SplitReveal>
          <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16">
            <div>
              <Reveal>
                <p className={para}>
                  An owner should not have to sit in the panel to know how the
                  evening is going. The restaurant’s own bot in Telegram tells
                  them what was not routine — and stays quiet from eleven at
                  night to nine in the morning.
                </p>
              </Reveal>
              <Reveal y={16} stagger={0.04}>
                <ul className="mt-10">
                  {NOTICES.map((n) => (
                    <li
                      key={n}
                      className="py-3 text-[16px] leading-relaxed md:text-[17px]"
                      style={{ borderTop: `1px solid ${LINE_DARK}` }}
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <p className="mt-8 max-w-[52ch] text-[15px] leading-relaxed opacity-75">
                Staff can have the bot too, and see only what their own
                permissions already let them. Every chat picks its language.
              </p>
            </div>
            <figure>
              <BotChat notes={BOT} />
              <figcaption className="mt-5 text-center text-[12px] opacity-60">
                A drawing of the chat; the words are the bot’s own, the figures are the drawing’s.
              </figcaption>
            </figure>
          </div>

          <div className="mt-24 md:mt-36">
            <Pill>AI</Pill>
            <p className="sh-display mt-6 max-w-[18ch] text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.08]">
              Eleven jobs nobody in a restaurant has time for
            </p>
            <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed opacity-85">
              Each is switched on for a restaurant by the platform, one at a
              time, with a weekly limit of its own. And none of them is allowed
              to count: the code works out every figure, the model only puts it
              into words.
            </p>
            <Reveal y={16} stagger={0.05}>
              <div className="mt-12 grid gap-x-10 md:grid-cols-2">
                {AI.map(([title, note]) => (
                  <div key={title} className="grid gap-2 py-6" style={{ borderTop: `1px solid ${LINE_DARK}` }}>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em]">{title}</p>
                    <p className="max-w-[52ch] text-[16px] leading-relaxed opacity-85">{note}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <p className="mt-10 max-w-[64ch] text-[15px] leading-relaxed opacity-75">
              <span className="font-bold">Being built now:</span> an AI manager in the
              same bot — a briefing at nine that sets yesterday against a usual day
              of the same weekday, a watch that writes only when the day clearly
              falls behind its pace, one line of verdict when the shift closes, and
              «why?» answered by guests, check, hours and dishes.
            </p>
            <div className="mt-12 md:mt-16">
              <Shot src={S("p-ai")} alt="The panel's AI page: the functions a restaurant has, and what each one does" edge={EDGE_DARK} sizes="(min-width: 768px) 80vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      {/* ---- paper ------------------------------------------------------- */}
      <section className="shell py-24 md:py-36" style={paper}>
        <Pill>Paper</Pill>
        <SplitReveal className="display-2 mt-8 max-w-[16ch] leading-[1.06]">
          Four slips, and none of them stops a shift
        </SplitReveal>
        <Reveal>
          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
            <p className={para}>
              The kitchen ticket says what to cook and nothing about money. It
              prints when a waiter takes a round — or accepts one a guest sent —
              so it prints exactly once.
            </p>
            <p className={para}>
              The table’s bill prints when a waiter presses for it, or when the
              guests ask for it from their phones — the cloud takes the tap, and
              the printer in the room answers by itself.
            </p>
            <p className={para}>
              The receipt ends on the total, so a copy printed later reads like
              the first; the Z-report closes the drawer. A printer that is off or
              out of paper never fails any of it — and the owner hears about it.
            </p>
          </div>
        </Reveal>
        <Reveal y={40} stagger={0.12}>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-24 md:grid-cols-4 md:gap-10">
            {[
              { src: S("s-kitchen"), title: "Kitchen ticket", note: "No prices, one per station" },
              { src: S("s-bill"), title: "The table’s bill", note: "Ends on what is owed" },
              { src: S("s-receipt"), title: "Receipt", note: "The total as the last line" },
              { src: S("s-z"), title: "Z-report", note: "The shift, counted" },
            ].map((slip) => (
              <figure key={slip.src}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1rem] md:rounded-[1.5rem]" style={{ backgroundColor: BLUSH }}>
                  <Image
                    src={slip.src}
                    alt={`${slip.title} — ${slip.note}`}
                    fill
                    sizes="(min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-3 md:p-5"
                  />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.25em]">{slip.title}</span>
                  <span className="text-[11px] opacity-70">{slip.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---- the server -------------------------------------------------- */}
      <section className="shell py-24 md:py-36" style={{ backgroundColor: BLUSH, color: INK }}>
        <Pill>Server</Pill>
        <SplitReveal className="display-2 mt-8 max-w-[14ch] leading-[1.06]">
          Internet’s down — the shift goes on
        </SplitReveal>
        <Reveal>
          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
            <p className={para}>
              The restaurant runs its own copy of the system on the till’s
              computer — Postgres inside the app, nothing else installed. The
              orders, the till, the kitchen, the stock and the printing live
              there.
            </p>
            <p className={para}>
              So the provider can drop and the floor does not notice: waiters,
              tablets, the kitchen, the till and the printers talk to the server
              in the room, not to the cloud. A guest’s own phone does need the
              internet — and the product says so rather than pretend.
            </p>
            <p className={para}>
              When the line comes back, whatever piled up goes to the cloud by
              itself, in order. Nobody presses anything. Pull the cable below
              and see.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 md:mt-20">
          <OfflineSwitch />
        </div>
        <p className="mt-6 text-[12px] opacity-60">A drawing of the behaviour; the counts are the drawing’s own.</p>
      </section>

      {/* ---- the live demo ----------------------------------------------- */}
      <section className="shell py-24 md:py-36" style={paper}>
        <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-14">
          <div>
            <Pill>Live demo</Pill>
            <p className="sh-display mt-6 max-w-[14ch] text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.08]">
              Don’t take our word for it
            </p>
            <p className="mt-6 max-w-[44ch] text-[17px] leading-relaxed opacity-85">
              The guest’s phone, the tablet, the waiter’s phone, the till and
              the owner’s panel — the real apps, wired together and running
              entirely in a visitor’s browser, with no sign-up. Order a dish and
              watch it cross the restaurant.
            </p>
            <a
              href="https://sahypa.menu/try"
              target="_blank"
              rel="noopener noreferrer"
              className="sh-pill mt-8 gap-2"
            >
              Open the live demo <ArrowNE />
            </a>
          </div>
          <Shot src={S("l-try")} alt="The live demo at sahypa.menu/try: the guest's phone and the waiter's phone side by side, with a hint on what to try first" edge={EDGE_LIGHT} sizes="(min-width: 768px) 55vw, 100vw" />
        </div>
      </section>

      {/* ---- how it runs ------------------------------------------------- */}
      <section className="shell py-20 md:py-32" style={ink}>
        <Pill>How it runs</Pill>
        <SplitReveal className="display-2 mt-8 max-w-[15ch] leading-[1.06]">
          Built for a restaurant to run alone
        </SplitReveal>
        <div className="mt-14 md:mt-20">
          <Reveal y={18} stagger={0.06}>
            {RUNS.map(([title, note]) => (
              <div
                key={title}
                className="grid gap-2 py-7 md:grid-cols-[22%_1fr] md:gap-10"
                style={{ borderTop: `1px solid ${LINE_DARK}` }}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.18em]">{title}</p>
                <p className="max-w-[64ch] text-[17px] leading-relaxed opacity-85 md:text-[19px]">{note}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---- the count, and what came out -------------------------------- */}
      <section className="shell pb-24 pt-6 md:pb-32 md:pt-10" style={ink}>
        <Counters
          items={p.facts ?? []}
          className="grid gap-px md:grid-cols-3"
          itemClassName="py-10 md:py-16"
          labelClassName="mt-4 max-w-[24ch] text-[11px] font-bold uppercase leading-relaxed tracking-[0.18em] opacity-60"
        />
        <Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            <p className="display-3 max-w-[14ch] leading-[1.05]">What came out</p>
            <div className="flex flex-col gap-4 md:col-span-2">
              {p.outcome.map((line) => (
                <p
                  key={line}
                  className="pb-4 text-[17px] leading-relaxed md:text-[19px]"
                  style={{ borderBottom: `1px solid ${LINE_DARK}` }}
                >
                  {line}
                </p>
              ))}
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] opacity-60">{p.stack}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href="https://sahypa.menu/" target="_blank" rel="noopener noreferrer" className="sh-pill gap-2">
                  sahypa.menu <ArrowNE />
                </a>
                <a href="https://sahypa.menu/try" target="_blank" rel="noopener noreferrer" className="sh-pill gap-2">
                  Live demo <ArrowNE />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- out --------------------------------------------------------- */}
      <section className="shell pb-24 md:pb-32" style={ink}>
        <Link
          href={`/work/${next.slug}`}
          className="group relative isolate block overflow-hidden border-t-2 border-white pb-6 pt-8 md:pb-8"
          data-cursor-text={next.title}
        >
          {/* the ink rises and the reader leaves — same exit on every case */}
          <span
            aria-hidden
            className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-white transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
          />
          <span className="block text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-[450ms] group-hover:text-[#13161C]">
            Next project
          </span>
          <span className="display-2 mt-2 flex items-baseline gap-5 leading-[1.0] transition-colors duration-[450ms] group-hover:text-[#13161C]">
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
              {next.title}
            </span>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </span>
        </Link>
      </section>

      {/* the footer's rounded corners bite into ink, not into the paper the page sits on */}
      <div style={{ backgroundColor: INK }}>
        <Footer />
      </div>
    </main>
  );
}
