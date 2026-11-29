import type { FaqItem } from "@/types/property";

export const CONTACT_FAQS: FaqItem[] = [
  {
    id: "concept-showcase",
    question: "Are the residences shown on Haven Properties real active listings?",
    answer:
      "No. Haven Properties is a fictional Philippine quiet-luxury real estate brand and portfolio showcase built to demonstrate product design, UX architecture, and frontend engineering. All residences, enclaves, prices, and advisor profiles are realistic demonstration data.",
  },
  {
    id: "private-viewings",
    question: "How are private viewings arranged in this concept workflow?",
    answer:
      "Visitors can request either an in-person private tour or a live virtual walkthrough directly from any residence page or through the dedicated Private Inquiry page. Submissions validate client-side and generate an instant demonstration reference number—without collecting payments or booking live appointments.",
  },
  {
    id: "lot-vs-floor-area",
    question: "Why do some residences list both Lot Area and Floor Area in sqm?",
    answer:
      "Following standard Philippine residential practice, landed homes (House & Lot residences and private villas) display both Lot Area (total land parcel in sqm) and Floor Area (enclosed livable space in sqm), whereas condominiums and penthouses highlight Floor Area alongside deeded parking slots.",
  },
  {
    id: "executive-leases",
    question: "What lease terms apply to Executive Rentals?",
    answer:
      "Our fictional executive leases model standard high-end Metro Manila practice: a twelve-month minimum term, curated turnkey furnishings where noted, and an illustrative two-month security deposit and advance rent summary inside each rental page.",
  },
  {
    id: "list-with-haven",
    question: "How would homeowners inquire about listing a residence?",
    answer:
      "Homeowners and boutique developers can switch to the 'List a Property With Haven' intent on the Private Inquiry page to request a confidential representation and architectural valuation consultation.",
  },
];
