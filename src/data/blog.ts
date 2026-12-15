/**
 * Blog / guides content for ARZ Construction Ltd.
 *
 * Topics are chosen from real Google Search Console queries:
 *  - "loft conversion cost …"      → /blog/loft-conversion-cost-croydon
 *  - "dormer loft conversion …"    → /blog/dormer-vs-hip-to-gable
 *  - "party wall agreement …"      → /blog/party-wall-loft-conversion-croydon
 *
 * Paragraph text supports inline links written as [anchor](/path) which the
 * blog route renders as internal links — keep money-page links contextual.
 * Facts (prices, timescales, permitted-development volumes) must stay
 * consistent with the service landing pages in site.ts.
 */

import { images } from "./site";

export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  /** Visible H1 on the post page. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** Short summary shown on the blog index card. */
  excerpt: string;
  /** ISO publish date (datePublished in BlogPosting schema). */
  date: string;
  readTime: number;
  category: string;
  image: string;
  intro: string;
  sections: BlogSection[];
  takeaways: string[];
  faqs: { q: string; a: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "loft-conversion-cost-croydon",
    title: "How Much Does a Loft Conversion Cost in Croydon? (2026 Price Guide)",
    metaTitle: "Loft Conversion Cost in Croydon: 2026 Price Guide | ARZ",
    metaDescription:
      "How much does a loft conversion cost in Croydon in 2026? Real prices for rooflight, dormer and hip-to-gable conversions, plus the factors that move the price.",
    excerpt:
      "Real 2026 prices for every type of loft conversion in Croydon — from a basic rooflight build to a full hip-to-gable with en-suite — and what actually moves the number.",
    date: "2026-10-12",
    readTime: 7,
    category: "Costs & Pricing",
    image: images.loft,
    intro:
      "It's the first question every homeowner asks, and the one most builders dodge: what will a loft conversion actually cost? In Croydon, most [loft conversions](/services/loft-conversion-croydon) land between £25,000 and £65,000 depending on the type of build and how you plan to use the new space. This guide breaks down real 2026 prices, the factors that move the number up or down, and the extra costs many quotes quietly leave out.",
    sections: [
      {
        heading: "Typical Loft Conversion Costs in Croydon (2026)",
        paragraphs: [
          "These are the ranges we're currently quoting across CR postcodes — South Croydon, Purley, Shirley, Sanderstead, Thornton Heath and the surrounding areas:",
          "A **rooflight-only conversion** — where we work within the existing roof and install Velux-style windows — typically costs **£25,000 to £35,000**. It's the most affordable route because no new roof structure is built.",
          "A **rear dormer conversion** on a semi-detached house — the most popular choice in Croydon — typically costs **£40,000 to £55,000**. The dormer box adds proper standing headroom across most of the floor, turning the loft into a genuinely usable bedroom.",
          "A **hip-to-gable with rear dormer** — the maximum-space option for 1930s semis — typically costs **£45,000 to £65,000**. The existing sloping hip roof is replaced with a flat gable wall, then combined with a rear dormer to unlock the full footprint.",
          "Adding an **en-suite or shower room** to any of the above adds roughly **£6,000 to £12,000**, depending on whether the new bathroom sits directly above existing plumbing.",
        ],
      },
      {
        heading: "What Actually Changes the Price",
        paragraphs: [
          "**Your roof structure.** Traditional cut roofs (common in Croydon's Victorian and 1930s housing) are straightforward to convert. Modern trussed rafter roofs — common in post-1970s homes — need additional steelwork, which adds cost.",
          "**Staircase position.** The stairs must land with compliant headroom (2m minimum at the centre). If the existing landing layout forces an awkward staircase design — or means losing a bedroom below — the price moves. This is the single most overlooked factor at survey stage.",
          "**Structural steelwork.** Every dormer or hip-to-gable needs RSJ steel beams, usually bearing on the party wall or new gable. Longer spans and heavier roofs mean bigger steel.",
          "**Specification.** A standard carpeted bedroom with a radiator costs less than a fully tiled en-suite with underfloor heating, bi-fold storage and roof terrace access. Fixtures and finishes are where quotes vary most between builders — always compare like for like.",
        ],
      },
      {
        heading: "The Costs Many Quotes Leave Out",
        paragraphs: [
          "Watch for these when comparing quotes — at ARZ they're included as standard, but not every builder works that way:",
          "**Building regulations drawings and sign-off.** Expect £1,500–£3,000 elsewhere if it's not in the quote. We prepare the drawings and manage the [building control](/faqs) sign-off with Croydon Council ourselves.",
          "**Party Wall notices.** If your build affects the party wall — almost all dormers do — you may need a surveyor. See our guide to [party wall agreements](/blog/party-wall-loft-conversion-croydon) for realistic costs and timelines.",
          "**Scaffolding, skip hire and waste removal.** Usually included in a quotation, but worth confirming. Our quotes are itemised, so you can see exactly what's covered.",
          "**Decoration and flooring.** Most conversions are quoted to plastered finish. Decorating the new room (and refinishing the staircase area below) is often a separate line — budget £1,000–£2,500.",
        ],
      },
      {
        heading: "Permitted Development vs Planning Permission",
        paragraphs: [
          "Most loft conversions in Croydon fall under **permitted development rights**, which means no planning application and no planning fee. The allowance is up to 40m³ of additional roof volume for terraced houses and 50m³ for semi-detached and detached homes — comfortably enough for a standard rear dormer.",
          "You'll need full planning permission (a householder application fee of £548 in England from April 2026 — check the Planning Portal for the current figure) if your home is in a conservation area, is listed, or if the design exceeds the volume allowance. We assess this at the first visit and handle any application on your behalf.",
        ],
      },
      {
        heading: "Does a Loft Conversion Pay Back?",
        paragraphs: [
          "In South London, a well-executed loft conversion is commonly estimated by local estate agents to add **15–25% to property value** — often more than it cost to build. An extra double bedroom with an en-suite is consistently one of the highest-return home improvements, especially in Croydon where family homes with four-plus bedrooms command a premium over three-bed stock.",
          "The other return is immediate: you get the space without the stamp duty, legal fees and moving costs of buying a bigger house. For most of our clients, converting beats moving on pure numbers.",
        ],
      },
      {
        heading: "How to Get an Accurate Price",
        paragraphs: [
          "Online calculators and per-m² averages only get you so far — the real number depends on your specific roof, staircase and plans. We offer a **free, no-obligation survey**: we visit, measure, discuss what you want from the space, and return a written itemised quotation.",
          "Ready to talk numbers for your home? [Request your free quote](/contact) or browse our [Croydon loft conversion service](/services/loft-conversion-croydon) for what's included.",
        ],
      },
    ],
    takeaways: [
      "Rooflight conversions: £25,000–£35,000 · Rear dormer (semi): £40,000–£55,000 · Hip-to-gable + dormer: £45,000–£65,000",
      "En-suite addition: +£6,000–£12,000 · Building regs drawings included with ARZ quotes",
      "Staircase position is the most overlooked cost factor — get it surveyed properly",
      "Most Croydon lofts need no planning permission (permitted development)",
      "Local estate agents commonly estimate a finished conversion adds 15–25% to South London property values",
    ],
    faqs: [
      {
        q: "What is the cheapest type of loft conversion in Croydon?",
        a: "A rooflight (Velux-style) conversion is the most affordable, typically £25,000–£35,000, because the existing roof structure is kept and no dormer is built. It suits homes with good existing head height — above roughly 2.4m at the ridge.",
      },
      {
        q: "How much does a dormer loft conversion cost on a semi-detached house?",
        a: "A rear dormer on a Croydon semi-detached house typically costs £40,000–£55,000 fully finished, including staircase, insulation, fire safety measures, electrics and plastering. Adding an en-suite takes it to roughly £46,000–£67,000.",
      },
      {
        q: "Is the price of a loft conversion fixed?",
        a: "Quotations are itemised and agreed in writing before work starts. The price for the agreed scope is fixed and staged against completed milestones, so you pay for work as it is completed. If you change the specification mid-build, we price the variation separately and confirm it with you in writing before it proceeds.",
      },
      {
        q: "How long does it take to recoup the cost?",
        a: "You don't need to wait — the value is realised when you sell or remortgage, with conversions typically adding 15–25% to South London property values. Many clients also gain rental income potential from a self-contained loft bedroom.",
      },
    ],
  },
  {
    slug: "dormer-vs-hip-to-gable",
    title: "Dormer vs Hip-to-Gable Loft Conversion: Which Is Right for Your Croydon Home?",
    metaTitle: "Dormer vs Hip-to-Gable Loft Conversion | Croydon Guide",
    metaDescription:
      "Rear dormer or hip-to-gable? Compare space, cost, planning rules and which suits Croydon's semis and terraces — explained by local loft specialists.",
    excerpt:
      "The two most popular loft conversions compared — space gained, cost difference, planning rules and which one fits 1930s semis, Victorians and detached homes.",
    date: "2026-10-05",
    readTime: 6,
    category: "Loft Conversions",
    image: images.interior,
    intro:
      "A rear dormer and a hip-to-gable are the two conversions we build most often across Croydon — and choosing between them comes down to your house type, your budget and how much space you need. This guide compares them honestly: what each build involves, what you gain, what it costs in 2026, and which homes each one suits. For full build details, see our [Croydon loft conversion service](/services/loft-conversion-croydon).",
    sections: [
      {
        heading: "What Is a Rear Dormer Conversion?",
        paragraphs: [
          "A rear dormer is a box-shaped extension built onto the rear roof slope, with vertical walls and a flat roof. Because the walls go vertical, you get full-height headroom across most of the floor instead of just a corridor of standing space.",
          "It's the most popular [loft conversion](/services/loft-conversion-croydon) in Croydon for a reason: maximum internal space for the money, and it suits the majority of terraced and semi-detached homes. Externally it reads as a clean box window to the rear — most neighbours barely notice it once finished.",
        ],
      },
      {
        heading: "What Is a Hip-to-Gable Conversion?",
        paragraphs: [
          "A hip-to-gable conversion replaces a sloping 'hip' side roof with a vertical gable wall built in brick, matching the existing house. On its own it doesn't add a huge amount of floor area — its real job is to square off the internal space.",
          "That's why on 1930s semi-detached houses (extremely common in Sanderstead, Shirley and Coulsdon) we usually build a **hip-to-gable with a rear dormer combined**. The hip-to-gable creates the width; the dormer creates the depth and headroom. Together they turn a cramped loft into a genuine double bedroom with an en-suite.",
        ],
      },
      {
        heading: "Quick Comparison",
        paragraphs: [
          "**Space gained:** a rear dormer adds roughly 20–30m² of usable floor. A hip-to-gable on its own adds less — maybe 10–15m² — but combined with a dormer it unlocks the maximum possible footprint.",
          "**Cost:** a rear dormer on a semi typically costs £40,000–£55,000; a hip-to-gable with rear dormer typically costs £45,000–£65,000. The hip-to-gable element adds roughly £8,000–£15,000 over a dormer-only build because of the additional brickwork, steel and roof work.",
          "**Suits:** rear dormers suit terraces and semis with a flat or minimal rear hip. Hip-to-gables suit hipped-roof homes — 1930s semis above all — where a dormer alone would leave an awkward, pinched layout.",
          "**Planning:** both usually fall under permitted development in Croydon (see below).",
        ],
      },
      {
        heading: "Which Suits Your House Type?",
        paragraphs: [
          "**1930s semi-detached (hipped roof):** hip-to-gable with rear dormer. This is the classic Croydon combination — without the hip-to-gable, the sloping side roof eats the floor plan.",
          "**Victorian or Edwardian terrace:** rear dormer. Terraces have no side hip to remove — the party walls are already shared gables — so a rear dormer alone gives the full benefit.",
          "**Detached house:** either or both, depending on the roof. Detached homes with hipped roofs can take hip-to-gables on one or both sides; many go straight to a full hip-to-gable plus rear dormer for the largest possible space.",
          "**Bungalow:** both can work, though bungalows need careful structural design because the existing walls carry less load. We survey before recommending.",
        ],
      },
      {
        heading: "Planning Rules in Croydon",
        paragraphs: [
          "Both conversions usually fall under **permitted development** — no planning application needed. The allowance is up to 40m³ of additional roof volume for terraced houses and 50m³ for semi-detached and detached homes, measured against the original roof.",
          "A hip-to-gable specifically is permitted development as long as it doesn't rise above the existing ridge line. You'll need full planning permission if the home is in a conservation area, is a listed building, or the design exceeds the volume limits. We check your property's status at the first survey and handle any application with Croydon Council.",
          "One more approval to know about: if the build touches the party wall — dormer steelwork almost always does — the [Party Wall Act](/blog/party-wall-loft-conversion-croydon) applies. We serve the notices and manage the process for you.",
        ],
      },
      {
        heading: "Which Adds More Value?",
        paragraphs: [
          "Whichever creates a usable double bedroom adds the value — buyers in South London pay a premium for a genuine fourth bedroom with an en-suite over a token box room with restricted headroom.",
          "If your loft can only sensibly take one route, don't overthink it: the market value difference between a well-built dormer and a well-built hip-to-gable+dormer comes down to the floor area delivered. Build the bigger legal space your roof allows, finish it properly, and the value follows.",
        ],
      },
    ],
    takeaways: [
      "Rear dormer: £40,000–£55,000 — best for terraces and flats-roofed semis",
      "Hip-to-gable + rear dormer: £45,000–£65,000 — the 1930s semi special",
      "Hip-to-gable alone adds width; the dormer adds the standing height",
      "Both usually permitted development in Croydon (40m³ terrace / 50m³ semi-detached)",
      "Build the maximum legal space — bedrooms with full headroom drive the value",
    ],
    faqs: [
      {
        q: "Can I combine a hip-to-gable and a dormer?",
        a: "Yes — it's the most common combination we build on Croydon's 1930s semis. The hip-to-gable squares off the side, the rear dormer adds depth and headroom, and together they're still usually within permitted development rights.",
      },
      {
        q: "How much more does a hip-to-gable cost than a dormer?",
        a: "Typically £8,000–£15,000 more, depending on the size of the hip being removed and the steelwork required. A hip-to-gable with rear dormer on a semi lands around £45,000–£65,000 versus £40,000–£55,000 for a dormer-only build.",
      },
      {
        q: "Which conversion takes longer to build?",
        a: "A rear dormer typically takes 8–12 weeks on site. Adding a hip-to-gable usually extends the programme by 2–3 weeks because of the gable brickwork and additional roof structure.",
      },
      {
        q: "Will my neighbour's loft conversion affect mine?",
        a: "Not directly — each property needs its own design based on its own roof. But if your neighbour has already built a hip-to-gable on the shared party wall line, your design must account for the wall's changed condition. We assess this at survey, and party wall notices are handled as part of our service.",
      },
    ],
  },
  {
    slug: "party-wall-loft-conversion-croydon",
    title: "Party Wall Agreements for Loft Conversions & Extensions: A Croydon Guide",
    metaTitle: "Party Wall Agreement for Lofts & Extensions | Croydon",
    metaDescription:
      "Do you need a Party Wall Agreement for a loft conversion or extension in Croydon? When notice is required, what it costs, and how ARZ handles it for you.",
    excerpt:
      "When the Party Wall Act applies to your loft or extension, what the surveyor costs, how long it takes — and how we handle the notices so you don't have to.",
    date: "2026-10-19",
    readTime: 6,
    category: "Planning & Regulations",
    image: images.extension,
    intro:
      "If you're planning a [loft conversion](/services/loft-conversion-croydon) or a [house extension](/services/house-extension-croydon) in Croydon, the Party Wall etc. Act 1996 will probably apply to your project — and it's the area homeowners understand least. Get it wrong and a neighbour can halt your build. Get it right and it's a paperwork exercise running quietly alongside construction. Here's what Croydon homeowners need to know.",
    sections: [
      {
        heading: "What Is the Party Wall etc. Act 1996?",
        paragraphs: [
          "The Act is national legislation governing work on, or near, walls shared with neighbours — the party wall between terraced and semi-detached houses, and in some cases boundary walls and nearby excavations. Its purpose isn't to stop building; it's to make sure work affecting a shared structure is done safely and that both owners are protected.",
          "Important: the Act is **not planning permission**. You can have permitted development rights (no planning application needed) and still need to follow the Party Wall process. The two are completely separate.",
        ],
      },
      {
        heading: "When Do You Need a Party Wall Agreement?",
        paragraphs: [
          "**For loft conversions**, the Act usually applies because dormer and hip-to-gable builds bear structural steel beams on the party wall, or involve cutting into it for chimneys and flank walls. If your loft build touches the shared wall structurally — most do — notice is required.",
          "**For extensions**, notice is required if you plan to excavate within **3 metres** of a neighbour's building or structure to a depth below the bottom of their foundations, or within **6 metres** where your foundations would cut a 45° line drawn down from the bottom of theirs (typical for deeper extension footings). Building a new wall on the boundary line also needs notice. A side-return on a Victorian terrace almost always triggers it.",
          "Everyday cosmetic work — plastering, fitting shelves, rewiring — doesn't need notice. The Act covers structural work, not decoration.",
        ],
      },
      {
        heading: "How the Process Works",
        paragraphs: [
          "You (the building owner) serve a **written party wall notice** on each affected neighbour at least two months before work on the party wall itself starts (one month for a new wall on the boundary line or for adjacent excavation). Your neighbour then has **14 days to consent** or appoint a surveyor.",
          "If they **consent in writing**, work proceeds as planned — the agreement is the consent itself. If they **ignore the notice or object**, surveyors are appointed: one for you, one for them (or one agreed surveyor acting for both), who settle the terms in a document called the **party wall award**.",
          "The award sets out how the work will proceed, what access is allowed, and records the condition of neighbouring properties (a schedule of condition) so pre-existing cracks aren't blamed on your build later.",
        ],
      },
      {
        heading: "What Does a Party Wall Surveyor Cost?",
        paragraphs: [
          "If your neighbour simply consents, there may be no surveyor fees at all. If surveyors are appointed, the **building owner (you) normally pays both surveyors' reasonable fees** — typically £700–£1,500 per surveyor for a straightforward loft conversion, more for complex extensions.",
          "Budget realistically: consented projects cost little to nothing; disputed projects can run to £2,000–£3,500+ in surveyor fees. A good design and an early, polite conversation with your neighbours is worth real money here — most disputes start as surprise, not opposition.",
          "One cost you should never skip: a **schedule of condition**. Paying a surveyor to photograph and log the neighbour's property before work starts is the cheapest insurance in construction.",
        ],
      },
      {
        heading: "How Long Does It Take?",
        paragraphs: [
          "Plan the Act into your programme: the minimum notice period is **two months** for work directly on the party wall, and **one month** for a new wall on the line of junction or for adjacent excavation — and your neighbour's 14-day response window sits inside that.",
          "A consenting neighbour means the timeline is just the notice period. Surveyors being appointed typically adds **4–8 weeks** depending on availability. This is why we identify party wall requirements at the very first survey — so notices go out early and the paperwork never delays your build.",
        ],
      },
      {
        heading: "How ARZ Handles Party Wall Notices for You",
        paragraphs: [
          "We don't hand you a template and wish you luck. As part of our service on [loft conversions](/services/loft-conversion-croydon) and [extensions](/services/house-extension-croydon), we prepare and serve the party wall notices correctly, advise your neighbours on what to expect, and coordinate with appointed surveyors so the award matches the build programme.",
          "We also give every client an honest assessment at the first visit: whether your specific project actually triggers the Act, and the smoothest route through it. In most cases, neighbours consent once they understand what's happening and when.",
        ],
      },
    ],
    takeaways: [
      "Party Wall Act ≠ planning permission — you often need both processes",
      "Loft conversions: steel on the party wall usually triggers notice",
      "Extensions: excavating within 3m of a neighbour's building (6m for deep footings) triggers notice",
      "Notice periods: 1–2 months before work starts — plan it early",
      "Surveyor fees (if appointed) are typically paid by the building owner",
      "ARZ serves and manages party wall notices as part of the build service",
    ],
    faqs: [
      {
        q: "Do all loft conversions need a party wall agreement?",
        a: "Most dormer and hip-to-gable conversions do, because structural steelwork bears on the shared wall. A rooflight-only conversion that doesn't touch the party wall structurally may not. We assess your specific build at the free survey and tell you honestly.",
      },
      {
        q: "What happens if my neighbour refuses consent?",
        a: "They can't permanently stop a lawful build — refusal or no response simply means surveyors are appointed to agree a party wall award. The award allows the work to proceed under agreed conditions. Genuine objections are usually about access and timing, which can be negotiated.",
      },
      {
        q: "Does my neighbour's consent count as planning permission?",
        a: "No — the two are separate. Planning permission (or permitted development) covers what you're allowed to build; the Party Wall Act covers how shared structures are protected while you build it. You may need one, both, or neither.",
      },
      {
        q: "Who pays for the party wall surveyor?",
        a: "The building owner carrying out the work normally pays the reasonable fees of both surveyors. There are no surveyor fees at all if your neighbour consents in writing to the notice.",
      },
    ],
  },
  {
    slug: "dormer-loft-conversion-guide",
    title: "Dormer Loft Conversion Guide: Cost, Types & Planning (2026)",
    metaTitle: "Dormer Loft Conversion Guide 2026: Cost, Types & Planning",
    metaDescription:
      "What a dormer loft conversion is, how much it costs in 2026, rear vs L-shaped dormers, planning rules and how long the build takes — a practical guide from ARZ Construction.",
    excerpt:
      "Everything a homeowner needs to know about dormer loft conversions in 2026 — how they work, what they cost, the different types and when you need planning permission.",
    date: "2026-12-14",
    readTime: 7,
    category: "Loft Conversions",
    image: images.loft,
    intro:
      "A dormer is the most popular type of [loft conversion](/services/loft-conversion-croydon) in South London and Surrey — and for good reason. It adds proper standing height and usable floor area for less money than any other full conversion. This guide explains what a dormer actually is, the different types, 2026 prices and the planning rules that decide whether you need an application. Still choosing between types? Our [dormer vs hip-to-gable comparison](/blog/dormer-vs-hip-to-gable) is the place to start.",
    sections: [
      {
        heading: "What Is a Dormer Loft Conversion?",
        paragraphs: [
          "A dormer is a box-shaped structure built out of the rear (or sometimes side) roof slope. Because its walls are vertical and its roof is flat or shallow-pitched, you get full-height headroom across most of the new floor instead of a narrow strip of standing space at the ridge.",
          "Most dormers create roughly 15–20m² of usable floor area — enough for a double bedroom with storage in the eaves. Externally it reads as a clean box window to the rear of the house, and once the brickwork, tiles and cladding match the existing building, most neighbours barely notice it.",
        ],
      },
      {
        heading: "Types of Dormer Loft Conversion",
        paragraphs: [
          "**Rear dormer.** The standard choice for terraces and semi-detached houses. It sits on the back slope, leaves the front of the house untouched and is usually permitted development. A flat roof keeps the profile low; a pitched roof can match the existing tiles more closely.",
          "**L-shaped dormer.** On Victorian and Edwardian terraces with a rear outrigger, wrapping the conversion over both the main roof and the outrigger produces an L-shaped plan — the largest space you can get in these houses, typically £65,000–£85,000 with an en-suite. The outrigger wall is normally shared with a neighbour, so a party wall award is almost always part of the programme.",
          "**Side dormer.** Used where the roof is hipped at the side and a full gable is not possible or not wanted. It sits lower than a hip-to-gable and adds a useful amount of usable width, though less than converting the hip into a gable.",
          "**Velux or rooflight conversions.** Not a dormer at all, but worth knowing: working within the existing roof is the cheapest route at £25,000–£35,000. Headroom falls away towards the eaves, so it suits a study, guest room or playroom better than a principal bedroom.",
        ],
      },
      {
        heading: "How Much Does a Dormer Loft Conversion Cost in 2026?",
        paragraphs: [
          "A rear dormer on a semi-detached house typically costs **£40,000–£55,000** fully finished, including the staircase, insulation, fire doors and alarms, electrics and plastering. Adding an en-suite or shower room adds roughly **£6,000–£12,000** depending on how close it sits to existing plumbing.",
          "Measured another way, most conversions land between **£1,500 and £2,200 per m²** of new floor area. The biggest cost drivers are the staircase position, the steelwork required, the age and type of the existing roof structure, and the level of finish you choose. Our [full cost guide](/blog/loft-conversion-cost-croydon) breaks down what moves the number, and our [Surrey price guide](/blog/loft-conversion-cost-surrey) covers the KT, TW and SM postcodes.",
        ],
      },
      {
        heading: "Do You Need Planning Permission for a Dormer?",
        paragraphs: [
          "Most rear dormers fall within **permitted development** — no planning application needed. The allowance is up to 40m³ of additional roof volume on a terraced house and 50m³ on a semi-detached or detached house. The roof must not extend beyond the front slope, materials must match, and no balcony or veranda is allowed. Side-facing windows must be obscure-glazed and non-opening below 1.7m.",
          "You will need a full householder application if the house is in a conservation area, is listed, has had its permitted development rights removed by an Article 4 direction, or is a flat or maisonette. Our [planning permission guide](/blog/loft-conversion-planning-permission-guide) explains the rules in detail, and our [party wall guide](/blog/party-wall-loft-conversion-croydon) covers the separate approval almost every dormer triggers.",
        ],
      },
      {
        heading: "Dormer Loft Conversions Across Croydon & Surrey",
        paragraphs: [
          "The same 1930s semis and Victorian terraces turn up across the whole area we cover, so we have dedicated pages for the towns where we build most: [Loft Conversion Croydon](/services/loft-conversion-croydon), [Bromley](/services/loft-conversion-bromley), [Esher](/services/loft-conversion-esher), [Cobham](/services/loft-conversion-cobham), [Claygate](/services/loft-conversion-claygate), [Egham](/services/loft-conversion-egham), [Banstead](/services/loft-conversion-banstead) and [Walton-on-Thames](/services/loft-conversion-walton-on-thames). Each carries the local planning notes for its council.",
          "On 1930s semis with a hipped roof, a dormer alone can leave an awkward pinched layout at the side — that is where a hip-to-gable is added. Our guide to [hip-to-gable conversions](/blog/hip-to-gable-loft-conversion-guide) explains when that combination makes sense.",
        ],
      },
      {
        heading: "How Long Does a Dormer Take to Build?",
        paragraphs: [
          "A standard dormer takes **8–12 weeks on site**, from scaffold up to decoration. Weeks one and two are scaffold, weatherproofing and strip-out; structure, dormer and staircase follow through weeks three to six; first-fix electrics, plumbing and insulation through weeks six to eight; then plastering, second fix, tiling and decoration.",
          "The roof is made watertight within the first two weeks, and you do not need to move out — the staircase opening is the main disruption. Scaffold position, skip location and delivery windows are agreed in writing before day one. Ready to talk numbers? [Request a free quote](/contact).",
        ],
      },
    ],
    takeaways: [
      "Rear dormer on a semi: £40,000–£55,000 · En-suite: +£6,000–£12,000",
      "L-shaped dormer with outrigger: £65,000–£85,000 · Rooflight-only: £25,000–£35,000",
      "Most rear dormers are permitted development (40m³ terrace / 50m³ semi-detached)",
      "A dormer adds 15–20m² of usable floor and full-height headroom",
      "Standard build time: 8–12 weeks on site, roof watertight within two weeks",
    ],
    faqs: [
      {
        q: "How much does a dormer loft conversion cost in 2026?",
        a: "A rear dormer on a semi-detached house typically costs £40,000–£55,000 fully finished, including staircase, insulation, fire safety, electrics and plastering. Adding an en-suite takes it to roughly £46,000–£67,000.",
      },
      {
        q: "Is a rear dormer cheaper than a hip-to-gable?",
        a: "Yes. A hip-to-gable with rear dormer typically costs £45,000–£65,000 versus £40,000–£55,000 for a dormer-only build, because the hip-to-gable element adds around £8,000–£15,000 for the extra brickwork, steel and roof work.",
      },
      {
        q: "Do I need planning permission for a rear dormer?",
        a: "Most rear dormers fall under permitted development — up to 40m³ of added roof volume on a terrace and 50m³ on a semi-detached or detached house, with no extension beyond the front roof slope. Conservation areas, Article 4 directions, listed buildings and flats need a full application.",
      },
      {
        q: "How much headroom does a dormer add?",
        a: "A dormer gives full-height headroom across most of the new floor because its walls are vertical, unlike a rooflight conversion where standing height falls away towards the eaves. That is why a dormer turns a loft into a genuine bedroom rather than a box room.",
      },
    ],
  },
  {
    slug: "hip-to-gable-loft-conversion-guide",
    title: "What Is a Hip-to-Gable Loft Conversion? Costs, Rules & Dormer Combo",
    metaTitle: "What Is a Hip-to-Gable Loft Conversion? 2026 Guide",
    metaDescription:
      "A hip-to-gable loft conversion turns a sloping hipped roof into a full-width gable wall. What it is, what it costs in 2026, planning rules and why it is paired with a rear dormer.",
    excerpt:
      "What a hip-to-gable actually does, why it is almost always built with a rear dormer, 2026 costs, planning rules and which houses suit it.",
    date: "2026-12-14",
    readTime: 7,
    category: "Loft Conversions",
    image: images.interior,
    intro:
      "If you have a hipped roof — most 1930s semis do — a hip-to-gable is the build that unlocks the full width of your loft. It sounds structural, and it is, but it is also one of the best-value moves in a conversion. This guide explains what a hip-to-gable is, why it is almost always paired with a rear dormer, what it costs in 2026 and the rules that apply. For the side-by-side comparison, see [dormer vs hip-to-gable](/blog/dormer-vs-hip-to-gable).",
    sections: [
      {
        heading: "What Is a Hip-to-Gable Loft Conversion?",
        paragraphs: [
          "A hipped roof slopes down on three sides, so at the side of the house the roof falls away and leaves very little usable width. A hip-to-gable conversion replaces that sloping side with a **vertical gable wall built in brick**, matching the existing house and continuing the gable line you already see on terraced streets.",
          "Internally, that squares off the loft: instead of a narrow pinched space, the room runs full-width from wall to wall. The roof slope above the new gable stays tiled, and the whole thing is engineered with steel beams specified by a structural engineer.",
        ],
      },
      {
        heading: "Why It Is Almost Always Paired With a Rear Dormer",
        paragraphs: [
          "On its own, a hip-to-gable adds width but not depth or headroom at the back. That is why on 1930s semi-detached houses we usually build a **hip-to-gable with a rear dormer combined**: the hip-to-gable creates the width, the dormer creates the depth and vertical walls, and together they turn a cramped loft into a genuine double bedroom with an en-suite.",
          "This is the classic pattern across Croydon's Sanderstead, Shirley, Coulsdon and Purley semis, and the same houses appear in Bromley, Banstead, Esher, Claygate, Cobham and Egham. Our [Claygate loft page](/services/loft-conversion-claygate) and [Egham loft page](/services/loft-conversion-egham) show the typical designs for those towns.",
        ],
      },
      {
        heading: "What Does a Hip-to-Gable Loft Conversion Cost in 2026?",
        paragraphs: [
          "A hip-to-gable with rear dormer on a semi-detached house typically costs **£45,000–£65,000** depending on span and finish. The hip-to-gable element adds roughly **£8,000–£15,000** over a dormer-only build because of the extra brickwork, steel and roof work. An en-suite adds about **£6,000–£12,000**.",
          "The biggest variables are the size of the hip being removed, the steel design and how easily the gable matches the existing brick. For the full breakdown of what moves the price, see our [Croydon cost guide](/blog/loft-conversion-cost-croydon) and our [Surrey cost guide](/blog/loft-conversion-cost-surrey).",
        ],
      },
      {
        heading: "Is a Hip-to-Gable Permitted Development?",
        paragraphs: [
          "Usually yes — provided the conversion stays within the **40m³** additional roof volume limit on a terraced house or **50m³** on a semi-detached or detached house, the new gable does not rise above the existing ridge line, the front roof slope is not extended and materials match the existing building.",
          "Conservation areas, Article 4 directions and listed buildings change that picture, and flats have no permitted development rights at all. Our [planning permission guide](/blog/loft-conversion-planning-permission-guide) explains the rules in full, including the local conservation areas across Croydon, Elmbridge, Runnymede and Reigate & Banstead.",
        ],
      },
      {
        heading: "Structural Work, Party Walls and Building Control",
        paragraphs: [
          "A hip-to-gable is real structural work: new steel beams, a new gable wall and usually changes to the roof structure and chimneys. Building control will require structural calculations, and the work is inspected in stages until a completion certificate is issued.",
          "Where the gable sits on the boundary with a neighbour, the Party Wall etc. Act 1996 applies and an award is normally needed before work starts. We serve the notices in the first week and coordinate with the party wall surveyor — see our [party wall guide](/blog/party-wall-loft-conversion-croydon) for costs and timelines.",
        ],
      },
      {
        heading: "Which Homes Suit a Hip-to-Gable?",
        paragraphs: [
          "**1930s semi-detached (hipped roof):** the classic case — hip-to-gable with rear dormer. Without the hip-to-gable, the sloping side eats the floor plan.",
          "**Detached house with a hipped roof:** one or both hips can be converted, depending on the roof and the space you need. Larger detached homes sometimes support a mansard instead, which is quoted individually after a survey.",
          "**Victorian or Edwardian terrace:** no side hip to remove — a rear dormer or L-shaped conversion is the right route. **Bungalow:** possible but needs careful structural design. We survey before recommending, and our [town pages](/areas-we-cover) carry the local housing notes.",
        ],
      },
      {
        heading: "How Long Does It Take?",
        paragraphs: [
          "A hip-to-gable with rear dormer typically takes **12–14 weeks on site** — two to three weeks longer than a standard dormer because of the gable brickwork and extra roof structure. Planning or a party wall award can add time before the build starts, which is why we identify both at the first survey.",
          "If your semi has a hipped roof and you want the maximum space it can legally give, [request a free survey](/contact) and we will confirm what your roof supports and put the scope and price in writing.",
        ],
      },
    ],
    takeaways: [
      "Hip-to-gable + rear dormer on a semi: £45,000–£65,000 in 2026",
      "The hip-to-gable element adds roughly £8,000–£15,000 over a dormer-only build",
      "Usually permitted development if it stays below the existing ridge and within 40m³ / 50m³",
      "Structural steel and engineer's calculations are required; party wall notice usually applies",
      "Build time: 12–14 weeks on site for the combined build",
    ],
    faqs: [
      {
        q: "What is a hip-to-gable loft conversion?",
        a: "It is a loft conversion where the sloping hipped side of the roof is replaced with a vertical gable wall built in brick, matching the house. It squares off the internal space so the loft runs full-width, and it is almost always combined with a rear dormer.",
      },
      {
        q: "How much does a hip-to-gable loft conversion cost in 2026?",
        a: "A hip-to-gable with rear dormer on a semi-detached house typically costs £45,000–£65,000 depending on span and finish. An en-suite adds around £6,000–£12,000, and a mansard on a larger detached home is quoted individually after a survey.",
      },
      {
        q: "Do I need planning permission for a hip-to-gable?",
        a: "Usually not, provided the new gable does not rise above the existing ridge line and the conversion stays within the permitted development volume limits — 40m³ on a terrace and 50m³ on a semi-detached or detached house. Conservation areas, Article 4 directions and listed buildings may need a full application.",
      },
      {
        q: "Can I have a hip-to-gable without a rear dormer?",
        a: "Yes, but it is rarely the best value. A hip-to-gable alone adds width — roughly 10–15m² — while the dormer adds depth and full-height headroom. Most homeowners combine the two to get the maximum usable room and en-suite from the loft.",
      },
    ],
  },
  {
    slug: "loft-conversion-cost-surrey",
    title: "How Much Does a Loft Conversion Cost in Surrey? (2026 Price Guide)",
    metaTitle: "Loft Conversion Cost Surrey: 2026 Price Guide | ARZ",
    metaDescription:
      "2026 loft conversion prices for Surrey towns — Walton-on-Thames, Esher, Cobham, Claygate, Egham and Banstead. Rooflight, dormer and hip-to-gable costs explained.",
    excerpt:
      "Real 2026 loft conversion prices for Surrey towns in the KT, TW and SM postcodes — rooflight, dormer and hip-to-gable builds, plus what moves the number.",
    date: "2026-12-14",
    readTime: 7,
    category: "Costs & Pricing",
    image: images.loft,
    intro:
      "Loft conversion prices in Surrey's commuter towns track the same build costs as South London, with one local twist: a lot of the housing stock has hipped roofs, which means hip-to-gable builds are common. This guide sets out real 2026 prices for rooflight, dormer and hip-to-gable conversions across Walton-on-Thames, Esher, Cobham, Claygate, Egham and Banstead, and what moves the number. For the Croydon and South London version, see our [Croydon cost guide](/blog/loft-conversion-cost-croydon).",
    sections: [
      {
        heading: "Typical Loft Conversion Costs in Surrey (2026)",
        paragraphs: [
          "These are the ranges we quote across KT10, KT11, KT12, TW20 and SM7 postcodes:",
          "A **rooflight-only conversion** — working within the existing roof with Velux-style windows — typically costs **£25,000 to £35,000**. It is the most affordable route and leaves the outside of the roof untouched.",
          "A **rear dormer** on a semi-detached house typically costs **£40,000 to £55,000** fully finished. A **hip-to-gable with rear dormer** — the maximum-space option for 1930s semis — typically costs **£45,000 to £65,000**. An **L-shaped conversion** over a rear outrigger on a Victorian terrace runs **£65,000 to £85,000**.",
          "Adding an **en-suite or shower room** adds roughly **£6,000 to £12,000** depending on whether it sits above existing plumbing. Measured by floor area, most Surrey lofts land between **£1,500 and £2,200 per m²**.",
        ],
      },
      {
        heading: "What Moves the Price in Surrey Homes",
        paragraphs: [
          "**Hipped roofs.** Large parts of Walton-on-Thames, Esher, Claygate, Cobham and Banstead are 1930s semis with hipped roofs. If you want the full width of the loft, a hip-to-gable is usually needed, which adds £8,000–£15,000 over a dormer-only build.",
          "**Victorian terraces.** Around Walton station and Egham's High Street, mid-terraces need a party wall award because the steelwork bears on the shared wall — we serve the notices and manage the award as part of the job.",
          "**Access and roofs.** Narrow lanes in Claygate affect scaffold placement and deliveries, which we plan at survey stage. Newer estates with trussed roofs need extra steelwork. Larger detached homes in Oatlands and the riverside areas sometimes take a mansard, quoted individually after a survey.",
        ],
      },
      {
        heading: "Cost by Town",
        paragraphs: [
          "**Walton-on-Thames (KT12):** Victorian terraces near the station and 1930s semis towards Hersham and Oatlands — dormer, hip-to-gable and mansard options. See our [Walton-on-Thames loft page](/services/loft-conversion-walton-on-thames).",
          "**Esher (KT10) and Cobham (KT11):** larger semis and detached homes with hipped roofs, where hip-to-gable and dormer combinations are common. See [Esher](/services/loft-conversion-esher) and [Cobham](/services/loft-conversion-cobham).",
          "**Claygate (KT10):** 1930s village semis, with the Neighbourhood Plan and conservation checks adding local rules to work through. See [Claygate](/services/loft-conversion-claygate).",
          "**Egham (TW20):** Victorian terraces near the High Street and 1930s semis towards Englefield Green and Thorpe. See [Egham](/services/loft-conversion-egham).",
          "**Banstead (SM7):** the same 1930s semis we convert across Croydon and Purley, twenty minutes from our base. See [Banstead](/services/loft-conversion-banstead).",
        ],
      },
      {
        heading: "What Should Be Included in a Surrey Quote",
        paragraphs: [
          "At ARZ, quotations include building regulations drawings and sign-off, structural engineer's calculations and steelwork, party wall notices, scaffolding, skip hire and waste removal. Decoration and flooring are usually quoted separately — budget £1,000–£2,500 for the new room and the staircase area below.",
          "When comparing builders, check what is excluded. A cheaper quote that leaves out building regs drawings (£1,500–£3,000 elsewhere) or structural calculations is not cheaper once the extras arrive. Always compare itemised quotes like for like.",
        ],
      },
      {
        heading: "Planning Differences Across Surrey Councils",
        paragraphs: [
          "Most Surrey loft conversions fall under permitted development — up to 40m³ of added roof volume on a terrace and 50m³ on a semi-detached or detached house, with no extension beyond the front roof slope. The differences come from local designations.",
          "**Elmbridge** (Walton, Esher, Cobham, Claygate): Oatlands, parts of the riverside, parts of Claygate village and conservation areas — plus the Claygate Neighbourhood Plan — can require a householder application. **Runnymede** (Egham): the High Street conservation area and Article 4 directions. **Reigate & Banstead** (Banstead): Banstead Village conservation area and Article 4 directions. We check your exact address with the right council before quoting — see our [planning permission guide](/blog/loft-conversion-planning-permission-guide).",
        ],
      },
      {
        heading: "Getting an Accurate Price",
        paragraphs: [
          "Online calculators only get you so far — the real number depends on your roof, staircase position and specification. We offer a **free, no-obligation survey**: we visit, measure, discuss what you want from the space and return a written, itemised quotation.",
          "Ready to talk numbers? [Request your free quote](/contact) or browse our [Surrey town pages](/areas-we-cover) for local planning notes.",
        ],
      },
    ],
    takeaways: [
      "Rooflight: £25,000–£35,000 · Rear dormer (semi): £40,000–£55,000 · Hip-to-gable + dormer: £45,000–£65,000",
      "L-shaped with outrigger: £65,000–£85,000 · En-suite: +£6,000–£12,000",
      "1930s semis in Walton, Esher, Claygate, Cobham and Banstead often need a hip-to-gable for full width",
      "Elmbridge, Runnymede and Reigate & Banstead each have conservation areas and Article 4 directions to check",
      "ARZ quotes include building regs drawings, structural calculations and party wall notices",
    ],
    faqs: [
      {
        q: "How much does a loft conversion cost in Surrey in 2026?",
        a: "Rooflight conversions run £25,000–£35,000, rear dormers on a semi £40,000–£55,000, hip-to-gable with rear dormer £45,000–£65,000, and L-shaped conversions £65,000–£85,000. Most jobs land between £1,500 and £2,200 per m² depending on specification.",
      },
      {
        q: "Is a loft conversion in Walton-on-Thames more expensive than in Croydon?",
        a: "Not usually — build costs are very similar across South London and Surrey. The town's housing stock matters more than the postcode: many Walton semis have hipped roofs, so a hip-to-gable is often needed to get full width, which adds £8,000–£15,000 over a dormer-only build.",
      },
      {
        q: "What is the cheapest loft conversion in Surrey?",
        a: "A rooflight (Velux-style) conversion is the most affordable at around £25,000–£35,000, because the existing roof structure is kept. It suits homes with good existing head height — roughly 2.4m or more at the ridge.",
      },
      {
        q: "Do I need planning permission for a loft conversion in Surrey?",
        a: "Most fall under permitted development, but conservation areas and Article 4 directions in Elmbridge, Runnymede and Reigate & Banstead can require a householder application. We check your exact address with the relevant council before quoting.",
      },
    ],
  },
  {
    slug: "loft-conversion-planning-permission-guide",
    title: "Loft Conversion Planning Permission: Permitted Development Rules (2026)",
    metaTitle: "Loft Conversion Planning Permission Guide 2026 | Permitted Development",
    metaDescription:
      "When a loft conversion needs planning permission and when it falls under permitted development in England — volume limits, conservation areas, Article 4 directions and lawful development certificates.",
    excerpt:
      "When you need planning permission for a loft conversion, when permitted development covers it, and how conservation areas, Article 4 directions and lawful development certificates change the picture.",
    date: "2026-12-14",
    readTime: 7,
    category: "Planning & Regulations",
    image: images.extension,
    intro:
      "It is one of the first questions every homeowner asks: do I need planning permission for a loft conversion? For most houses the answer is no — the work falls under permitted development — but conservation areas, Article 4 directions and the type of property can change that. This guide explains the rules in England, with local notes for the councils we deal with every week. For what a build costs, see our [Croydon cost guide](/blog/loft-conversion-cost-croydon) and [Surrey cost guide](/blog/loft-conversion-cost-surrey).",
    sections: [
      {
        heading: "Permitted Development: The Default for Most Lofts",
        paragraphs: [
          "Permitted development means you can carry out certain work without a planning application. For loft conversions the allowance is up to **40m³ of additional roof volume on a terraced house** and **50m³ on a semi-detached or detached house**, measured against the roof as it existed when the house was built.",
          "To stay within permitted development the roof must not extend beyond the plane of the existing roof slope facing the highway; materials must be similar in appearance; no veranda, balcony or raised platform is allowed; and side-facing windows must be obscure-glazed and non-opening below 1.7m. A typical rear dormer fits comfortably within those limits.",
        ],
      },
      {
        heading: "When You Need a Full Planning Application",
        paragraphs: [
          "You need a householder planning application if the house is in a **conservation area**, is a **listed building**, is a **flat or maisonette** (these have no permitted development rights), the design exceeds the volume allowance, the front roof slope would be altered, or a balcony or veranda is added. An **Article 4 direction** can also remove permitted development rights on a specific street even outside a conservation area.",
          "A householder application fee in England is £548 from April 2026 — check the Planning Portal for the current figure — and councils aim to decide within eight weeks. We prepare the drawings, submit the application and adjust the design until it is acceptable to the council.",
        ],
      },
      {
        heading: "Conservation Areas, Article 4 Directions and Listed Buildings",
        paragraphs: [
          "In a conservation area a householder application is normally required, and roof materials, window style and the shape of any dormer are all assessed. An Article 4 direction goes further and removes specified permitted development rights altogether — it is common on Victorian and Edwardian streets.",
          "Locally, we deal with conservation areas and Article 4 directions across **Croydon** (including Addington Village, Beulah Hill, Norwood Grove, South Norwood and parts of Central Croydon), **Elmbridge** (Oatlands, parts of the riverside in Walton-on-Thames and parts of Claygate, plus the Claygate Neighbourhood Plan), **Runnymede** (Egham High Street) and **Reigate & Banstead** (Banstead Village). Listed buildings need listed building consent for alterations as well as planning permission. Our town pages — [Walton-on-Thames](/services/loft-conversion-walton-on-thames), [Esher](/services/loft-conversion-esher), [Claygate](/services/loft-conversion-claygate), [Cobham](/services/loft-conversion-cobham), [Egham](/services/loft-conversion-egham) and [Banstead](/services/loft-conversion-banstead) — carry the local notes.",
        ],
      },
      {
        heading: "Hip-to-Gable, L-Shaped and Mansard Lofts",
        paragraphs: [
          "A **hip-to-gable** is permitted development provided it does not rise above the existing ridge line and the conversion stays within the volume limits. An **L-shaped** conversion over a rear outrigger is subject to the same volume limits as any other loft. See our [hip-to-gable guide](/blog/hip-to-gable-loft-conversion-guide) for the build detail.",
          "A **mansard** is a bigger change to the roof profile and usually requires a full householder application. If you are considering one on a larger detached home, we advise at survey whether it is realistic for your property and the council's approach.",
        ],
      },
      {
        heading: "Lawful Development Certificate: Worth Applying For?",
        paragraphs: [
          "A Lawful Development Certificate (LDC) is a formal council decision confirming that your proposed loft conversion is permitted development. It is not compulsory, but it is the cleanest proof of lawfulness when you come to sell or remortgage — a buyer's solicitor will ask for it.",
          "The fee is modest and set by the council. Where there is any doubt about volume, ridge height or a property's history, we recommend applying for an LDC before work starts so the conversion is documented as lawful from day one.",
        ],
      },
      {
        heading: "Building Regulations and Party Walls Are Separate",
        paragraphs: [
          "Whatever the planning position, **every loft conversion needs building regulations approval**. We prepare the drawings, submit full plans or a building notice, arrange the inspections at structure, insulation, fire separation, staircase and completion, and hand over the completion certificate at the end.",
          "The Party Wall etc. Act 1996 is a third, separate process: dormer and hip-to-gable steelwork usually bears on a shared wall, which triggers notice. See our [party wall guide](/blog/party-wall-loft-conversion-croydon) for the notice periods and surveyor costs.",
        ],
      },
      {
        heading: "How We Check Your Address",
        paragraphs: [
          "We identify the planning route at the first free survey rather than leaving it to chance — checking the council's map for conservation areas and Article 4 directions, the property type and the volume of the proposed design, and telling you clearly whether an application or an LDC is the right route. Where an application is needed we handle it on your behalf.",
          "Planning sorted, or want to know which route applies to your house? [Request a free survey](/contact) and we will confirm it in writing before any work starts.",
        ],
      },
    ],
    takeaways: [
      "Most loft conversions are permitted development: 40m³ on a terrace, 50m³ on a semi-detached or detached house",
      "Conservation areas normally need a householder application; Article 4 directions remove rights entirely",
      "Flats, maisonettes and listed buildings never use permitted development for loft alterations",
      "A Lawful Development Certificate documents that your conversion is permitted development — useful when selling",
      "Building regulations and the Party Wall Act are always separate from planning permission",
    ],
    faqs: [
      {
        q: "Do I need planning permission for a loft conversion?",
        a: "Most loft conversions fall under permitted development and need no planning application — up to 40m³ of added roof volume on a terrace and 50m³ on a semi-detached or detached house. You do need planning permission in a conservation area, on a listed building, in a flat or maisonette, or if the design exceeds those limits.",
      },
      {
        q: "What is the 40m³ / 50m³ rule?",
        a: "It is the permitted development limit on additional roof volume: 40 cubic metres for terraced houses and 50 cubic metres for semi-detached and detached houses, measured against the roof as it originally existed. A standard rear dormer sits comfortably inside it.",
      },
      {
        q: "Can I convert my loft in a conservation area?",
        a: "Usually yes, but you will normally need a householder planning application rather than relying on permitted development, and some conservation areas have Article 4 directions that remove those rights entirely. Roof materials, window style and dormer shape are all assessed, so the drawings need to be prepared with the council's policies in mind.",
      },
      {
        q: "Does a hip-to-gable loft conversion need planning permission?",
        a: "Usually not, provided the new gable does not rise above the existing ridge line and the added volume stays within 40m³ (terrace) or 50m³ (semi-detached or detached). Conservation areas, Article 4 directions and listed buildings are the usual exceptions.",
      },
    ],
  },
  {
    slug: "garage-conversion-guide",
    title: "Garage Conversion Guide: Costs, Planning & Ideas (2026)",
    metaTitle: "Garage Conversion Costs 2026: Planning & Ideas Guide | ARZ",
    metaDescription:
      "What a garage conversion costs in 2026, whether you need planning permission or building regulations approval, and how long it takes — a practical guide from ARZ Construction.",
    excerpt:
      "What a garage conversion costs in 2026, whether you need planning permission, why building regulations always apply and how long the work takes.",
    date: "2026-12-14",
    readTime: 6,
    category: "Renovations",
    image: images.renovation,
    intro:
      "If your garage is full of boxes and nothing else, it is probably the cheapest floor area your house has. A [garage conversion](/services/garage-conversions) turns it into a bedroom, office, playroom or utility room for far less per square metre than a loft or an extension. This guide covers 2026 costs, the planning and building regulations rules, and how long the work takes. For the Walton-on-Thames version, see our [Walton garage conversion page](/services/garage-conversion-walton-on-thames).",
    sections: [
      {
        heading: "Why Convert a Garage?",
        paragraphs: [
          "A garage conversion usually costs well below the per-square-metre price of a loft conversion or an extension, because the walls, roof and foundations already exist. You get a warm, finished room without moving house, without stamp duty and without the disruption of a major build.",
          "It suits almost any use: a home office, guest bedroom, playroom, utility room, gym, or extra living space. Where the garage sits next to the house, opening it through to the existing rooms can make the ground floor feel much larger.",
        ],
      },
      {
        heading: "How Much Does a Garage Conversion Cost in 2026?",
        paragraphs: [
          "A **single garage conversion** typically costs **£12,000–£20,000**; a **double or integral garage conversion** runs **£18,000–£35,000** depending on specification. Adding an en-suite or shower room is usually **+£5,000–£10,000**, and a structural steel opening to the house, where needed, adds **£2,000–£5,000**.",
          "What actually moves the price is the existing structure: an old concrete floor that needs replacing, damp-proofing and insulation to current standards, how far the room is from drainage if you want water, the condition of the walls and roof, and whether the garage door is replaced with matching brickwork. We survey all of it before quoting.",
        ],
      },
      {
        heading: "Do You Need Planning Permission?",
        paragraphs: [
          "Usually not. If the garage is attached or integral and the conversion stays within the existing walls and roof, it normally falls under permitted development — including replacing the garage door with a wall that matches the house.",
          "Exceptions include conservation areas and Article 4 directions, flats, and detached garages converted into separate accommodation. We check your address with the council before quoting — our [planning permission guide](/blog/loft-conversion-planning-permission-guide) explains how conservation areas and Article 4 directions work.",
        ],
      },
      {
        heading: "Building Regulations Always Apply",
        paragraphs: [
          "Every garage conversion needs building regulations approval, whatever the planning position. The work has to meet current standards for thermal insulation, damp proofing, floor construction, ventilation, electrics and fire separation from the house — an integral garage in particular needs a fire-resisting door and ceiling where it connects to the home.",
          "We prepare the drawings, submit the application, book the inspections and hand over the **completion certificate** at the end — the document buyers' solicitors ask for when you sell.",
        ],
      },
      {
        heading: "What Can a Garage Become?",
        paragraphs: [
          "The most popular conversions are a **bedroom or guest room**, a **home office** (with proper ventilation and heating, not just a desk in a cold box), a **playroom**, a **utility room** with sink and appliances, or **extra living space** opened through to the house.",
          "If you want a bathroom or en-suite, the distance to existing drainage is the main cost factor — the closer the garage sits to the soil stack, the simpler the plumbing. We confirm what is feasible at survey.",
        ],
      },
      {
        heading: "How Long Does a Garage Conversion Take?",
        paragraphs: [
          "Most conversions take **4–8 weeks on site**. The sequence is strip-out and garage door removal, floor and wall insulation and damp-proofing, any structural openings and steelwork, first-fix electrics and plumbing, plastering, second fix and flooring, then building control sign-off.",
          "Dust screens and floor protection go up on day one because most garages connect to the house. Your written quotation includes an indicative programme with the inspections marked, so you know when each stage happens.",
        ],
      },
      {
        heading: "Next Steps",
        paragraphs: [
          "A garage conversion is a straightforward, low-risk way to add usable space — provided the survey catches the floor, damp and drainage questions up front. We offer a **free, no-obligation survey**: we visit, measure, discuss what you want from the room and return a written, itemised quotation.",
          "Ready to convert? [Request your free quote](/contact) or browse the [garage conversions service page](/services/garage-conversions).",
        ],
      },
    ],
    takeaways: [
      "Single garage conversion: £12,000–£20,000 · Double or integral: £18,000–£35,000",
      "En-suite or shower room addition: +£5,000–£10,000 · Structural steel opening: £2,000–£5,000 where needed",
      "Usually permitted development for attached or integral garages within the existing walls and roof",
      "Building regulations approval is always required — completion certificate on handover",
      "Build time: 4–8 weeks on site",
    ],
    faqs: [
      {
        q: "How much does a garage conversion cost in 2026?",
        a: "A single garage conversion typically costs £12,000–£20,000 and a double or integral garage £18,000–£35,000 depending on specification. Adding an en-suite adds around £5,000–£10,000, and structural steelwork where needed £2,000–£5,000.",
      },
      {
        q: "Do I need planning permission to convert a garage?",
        a: "Usually not, if the garage is attached or integral and the conversion stays within the existing walls and roof. Conservation areas, Article 4 directions, flats and detached garages converted to separate accommodation can need an application — we check your address with the council before quoting.",
      },
      {
        q: "Do I need building regulations for a garage conversion?",
        a: "Yes, always. Insulation, damp proofing, floor construction, ventilation, electrics and fire separation all need to meet current building regulations, and building control inspects the work in stages before issuing a completion certificate.",
      },
      {
        q: "Can I convert a detached garage into a bedroom?",
        a: "Yes — detached garages on larger plots can become a home office, guest bedroom or annexe space. The structure needs insulating, damp-proofing, heating and electrics to habitable standards, with building control sign-off. We confirm what the existing structure will support at the survey.",
      },
    ],
  },
];

/**
 * Guides to surface in the sidebar of specific SEO landing pages
 * (key = landing page slug). Keeps money pages ↔ blog tightly interlinked.
 */
export const guidesByService: Record<string, { slug: string; title: string }[]> = {
  "loft-conversion-croydon": [
    { slug: "loft-conversion-cost-croydon", title: "How Much Does a Loft Conversion Cost in 2026?" },
    { slug: "dormer-vs-hip-to-gable", title: "Dormer vs Hip-to-Gable: Which Suits Your Home?" },
    { slug: "dormer-loft-conversion-guide", title: "Dormer Loft Conversions: Full Guide" },
    { slug: "loft-conversion-planning-permission-guide", title: "Planning Permission & Permitted Development" },
  ],
  "loft-conversion-bromley": [
    { slug: "loft-conversion-cost-croydon", title: "How Much Does a Loft Conversion Cost in 2026?" },
    { slug: "dormer-vs-hip-to-gable", title: "Dormer vs Hip-to-Gable: Which Suits Your Home?" },
    { slug: "dormer-loft-conversion-guide", title: "Dormer Loft Conversions: Full Guide" },
  ],
  "loft-conversion-esher": [
    { slug: "loft-conversion-cost-surrey", title: "Loft Conversion Costs in Surrey (2026)" },
    { slug: "dormer-loft-conversion-guide", title: "Dormer Loft Conversions: Full Guide" },
    { slug: "hip-to-gable-loft-conversion-guide", title: "What Is a Hip-to-Gable Conversion?" },
  ],
  "loft-conversion-cobham": [
    { slug: "loft-conversion-cost-surrey", title: "Loft Conversion Costs in Surrey (2026)" },
    { slug: "dormer-loft-conversion-guide", title: "Dormer Loft Conversions: Full Guide" },
    { slug: "hip-to-gable-loft-conversion-guide", title: "What Is a Hip-to-Gable Conversion?" },
  ],
  "loft-conversion-claygate": [
    { slug: "loft-conversion-cost-surrey", title: "Loft Conversion Costs in Surrey (2026)" },
    { slug: "dormer-loft-conversion-guide", title: "Dormer Loft Conversions: Full Guide" },
    { slug: "hip-to-gable-loft-conversion-guide", title: "What Is a Hip-to-Gable Conversion?" },
  ],
  "loft-conversion-walton-on-thames": [
    { slug: "loft-conversion-cost-surrey", title: "Loft Conversion Costs in Surrey (2026)" },
    { slug: "dormer-loft-conversion-guide", title: "Dormer Loft Conversions: Full Guide" },
    { slug: "hip-to-gable-loft-conversion-guide", title: "What Is a Hip-to-Gable Conversion?" },
  ],
  "loft-conversion-egham": [
    { slug: "loft-conversion-cost-surrey", title: "Loft Conversion Costs in Surrey (2026)" },
    { slug: "dormer-loft-conversion-guide", title: "Dormer Loft Conversions: Full Guide" },
    { slug: "hip-to-gable-loft-conversion-guide", title: "What Is a Hip-to-Gable Conversion?" },
  ],
  "loft-conversion-banstead": [
    { slug: "loft-conversion-cost-surrey", title: "Loft Conversion Costs in Surrey (2026)" },
    { slug: "dormer-loft-conversion-guide", title: "Dormer Loft Conversions: Full Guide" },
    { slug: "hip-to-gable-loft-conversion-guide", title: "What Is a Hip-to-Gable Conversion?" },
  ],
  "house-extension-croydon": [
    { slug: "party-wall-loft-conversion-croydon", title: "Party Wall Agreements Explained" },
    { slug: "loft-conversion-cost-croydon", title: "Loft Conversion Costs: 2026 Price Guide" },
    { slug: "loft-conversion-planning-permission-guide", title: "Planning Permission & Permitted Development" },
  ],
  "house-extension-bromley": [
    { slug: "party-wall-loft-conversion-croydon", title: "Party Wall Agreements Explained" },
    { slug: "loft-conversion-planning-permission-guide", title: "Planning Permission & Permitted Development" },
  ],
  "garage-conversions": [
    { slug: "garage-conversion-guide", title: "Garage Conversion Costs, Planning & Ideas" },
  ],
  "garage-conversion-walton-on-thames": [
    { slug: "garage-conversion-guide", title: "Garage Conversion Costs, Planning & Ideas" },
  ],
};
