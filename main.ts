// The First $1,000 Playbook — entry generator.
// Hand-written candidate plans, scored against the judge brief's five
// criteria IN ORDER (lexicographic: the first differing criterion decides;
// ties break to the shorter text). The winner is written to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

type Scores = [number, number, number, number, number]; // criteria 1..5, each 0-5

interface Candidate {
  name: string;
  text: string;
  scores: Scores;
}

const CANDIDATES: Candidate[] = [
  {
    name: "missed-call-textback",
    text:
      "Sell missed-call text-back to 4 local plumbers and dentists. Day 1: your agent finds 60 businesses on Google Maps that miss calls, and writes each a 2-line email offering a text-back service: every missed call gets an instant SMS asking what they need. Day 2-3: send the emails, follow up by phone. Price: $250 setup, $49 a month. Close 4 of 60 — a normal 7% reply-to-sale rate. The agent builds each setup in Twilio in under an hour and drafts the reply scripts. Cost to start: $0 — free tiers of Twilio, Gmail and an AI agent. Day 4-5: deliver, send a Stripe payment link, clients pay by card. Day 6-7: money lands: 4 x $250 = $1,000 billed, about $970 in your account after Stripe's ~3% card fees, and the $49-a-month renewals start next month. First action today: pick one trade, find 20 businesses on Google Maps, and send the first email.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    name: "review-replies",
    text:
      "Sell Google review replies to local restaurants. Your agent finds 50 restaurants with unanswered 1- and 2-star reviews, then offers to reply to every review for $200 a month, first month paid up front. Close 5 of 50 and you have $1,000 in week one. The agent writes each reply in the owner's voice and flags the reviews that need a human. Cost to start: $0, just Gmail and an AI agent. Day 1-2: build the list and send offers. Day 3-5: close deals on a 15-minute call. Day 6-7: deliver the first batch of replies and send Stripe links; card payments land in 2 days. First action today: list 20 restaurants near you with unanswered bad reviews.",
    scores: [5, 4, 4, 4, 4],
  },
  {
    name: "upwork-proposals",
    text:
      "Win $1,000 of Upwork jobs in a week. Your agent scans Upwork for small fixed-price jobs — data entry, spreadsheet cleanup, short blog posts — and writes a tailored proposal for each, 20 a day. At a $50 average job and a 10% win rate, 20 proposals a day wins 2 jobs a day, $100 a day, $700 a week — plus one $300 rush job and you are at $1,000. Cost to start: $0, Upwork is free to join. The agent does the searching, drafting and follow-ups; you do the work it cannot. Clients pay through Upwork escrow and release on delivery, usually within days. First action today: make an Upwork profile and send your first 5 proposals.",
    scores: [5, 4, 3, 4, 4],
  },
  {
    name: "realtor-leads",
    text:
      "Sell AI lead follow-up to estate agents. Day 1: your agent lists 40 local estate agents on Google Maps and writes each an email: their web enquiries get an instant, personal reply from an AI agent, 24 hours a day. Day 2-3: send and call. Price: $250 setup per agency. Close 4 and you have $1,000. The agent builds each setup with a free AI agent and the agency's own email, and drafts the reply scripts. Cost to start: $0. Day 4-6: install and test each one. Day 7: send Stripe links; card payments land in 2 days, so the first $500 is in your account by day 7 and the rest by day 9. First action today: find 20 estate agents and draft the first email.",
    scores: [5, 4, 3, 4, 3],
  },
  {
    name: "etsy-listings",
    text:
      "Sell Etsy listing rewrites to sellers. Your agent finds 100 Etsy shops with weak titles and descriptions, then offers a rewrite of 10 listings for $100, paid up front. Close 10 of 100 and you have $1,000 in the first week. The agent studies each shop's best sellers, writes keyword-rich titles and descriptions, and drafts the new photos' alt text. Cost to start: $0 — Etsy, Gmail and an AI agent are free. Day 1-2: build the list and send offers. Day 3-4: close on chat. Day 5-7: deliver the rewrites and take payment by PayPal, which lands the same day. First action today: find 20 Etsy shops with poor listings and write the first offer.",
    scores: [5, 4, 3, 4, 4],
  },
  {
    name: "newsletter-repurpose",
    text:
      "Turn one YouTube video a week into a paid newsletter for small creators. Your agent watches a creator's latest video, writes a 500-word newsletter from it, and drafts 5 social posts. Charge $200 a week per creator; sign 5 creators and you make $1,000 in week one. Cost to start: $0. Day 1: list 30 creators with over 10,000 subscribers and no newsletter. Day 2-3: send each a free sample issue. Day 4-5: close 5 at $200. Day 6-7: deliver issue one and take payment by Stripe; card payments land in 2 days. First action today: pick one creator and write their free sample issue.",
    scores: [5, 3, 3, 4, 4],
  },
  {
    name: "menu-chatbot",
    text:
      "Sell a menu chatbot to 10 takeaways for $100 each. Your agent reads a takeaway's menu from its website, builds a simple chatbot that answers opening hours, delivery areas and allergen questions, and installs it on their site. Day 1-2: list 50 takeaways on Google Maps. Day 3-4: email each a demo link. Day 5: close 10 at $100. Day 6-7: install and send Stripe links; payments land in 2 days. Cost to start: $0, using free chatbot and AI tools. First action today: build one demo chatbot for a takeaway near you.",
    scores: [5, 3, 2, 4, 3],
  },
  {
    name: "cold-email-leads",
    text:
      "Sell cold-email lead lists to B2B software firms. Your agent finds 200 companies that match a client's ideal customer, verifies each contact's email, and writes a personalised first line for every one. Charge $500 for a list of 200. Close 2 clients and you have $1,000. Cost to start: $0 — free trials of email tools and an AI agent. Day 1-2: build a sample list of 20 leads. Day 3-4: pitch 20 firms with the sample. Day 5-6: close 2 deals. Day 7: deliver and take payment by bank transfer, which lands the same day. First action today: pick one niche and build a 20-lead sample.",
    scores: [5, 3, 2, 4, 3],
  },
  {
    name: "salon-reminders",
    text:
      "Sell no-show reminders to hair salons. Your agent finds 40 salons on Google Maps, then offers an AI agent that texts every client the day before their appointment and rebooks the ones who cancel. Price: $200 setup per salon. Close 5 of 40 and you have $1,000. The agent writes the reminder scripts and builds each setup with a free SMS tool trial. Cost to start: $0. Day 1-2: build the list and send offers. Day 3-4: demo on a 10-minute call. Day 5-6: install and send Stripe links; card payments land in 2 days. Day 7: the first $400 is in your account and the rest follows. First action today: find 20 salons near you and draft the first offer.",
    scores: [5, 3, 3, 4, 4],
  },
  {
    name: "ai-services-general",
    text:
      "Offer AI services to small businesses and make $1,000 in your first week. Use your AI agent to automate tasks, write content and answer customers. Find clients on social media, charge what the work is worth, and deliver fast. Startup cost is low and the work is in demand, so with hard work and a bit of luck you can hit $1,000 quickly. Start today by telling everyone you know that you offer AI services.",
    scores: [4, 1, 1, 2, 2],
  },
];

function compare(a: Candidate, b: Candidate): number {
  for (let i = 0; i < 5; i++) {
    if (a.scores[i] !== b.scores[i]) return b.scores[i] - a.scores[i];
  }
  return a.text.length - b.text.length; // tie: shorter wins
}

function gate(text: string): string | null {
  if (typeof text !== "string") return "not a string";
  if (text.length < 1 || text.length > 900)
    return `length ${text.length} outside 1-900`;
  if (text.trim().length === 0) return "only whitespace";
  return null;
}

function main(): void {
  for (const c of CANDIDATES) {
    const err = gate(c.text);
    if (err) {
      console.error(`FAIL candidate ${c.name}: ${err}`);
      process.exit(1);
    }
  }
  const ranked = [...CANDIDATES].sort(compare);
  console.log("Ranking (lexicographic on judge criteria 1-5, then shorter):");
  ranked.forEach((c, i) => {
    console.log(
      `${i + 1}. ${c.name} scores=[${c.scores.join(",")}] chars=${c.text.length}`
    );
  });
  const winner = ranked[0];
  console.log(`\nWinner: ${winner.name} (${winner.text.length} chars)`);
  const err = gate(winner.text);
  if (err) {
    console.error(`FAIL winner gate: ${err}`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, winner.text, "utf8"); // NO trailing newline
  const back = readFileSync(outPath, "utf8");
  if (back !== winner.text) {
    console.error("FAIL read-back mismatch");
    process.exit(1);
  }
  if (back.endsWith("\n")) {
    console.error("FAIL trailing newline present");
    process.exit(1);
  }
  console.log(`Wrote ${outPath} (${back.length} chars), gate OK, no trailing newline.`);
  console.log("\n--- winning plan ---");
  console.log(winner.text);
}

main();
