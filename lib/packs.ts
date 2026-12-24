export type Pack = {
  slug: string;
  tag: string;
  name: string;
  forWhom: string;
  summary: string;
  includes: string[];
  bestFor: string;
  outcome: string;
  featured?: boolean;
};

export const PACKS: Pack[] = [
  {
    slug: "batch-release-retainer",
    tag: "Retainer",
    name: "Batch-Release Retainer",
    forWhom: "Nutraceutical & food brands releasing batches regularly",
    summary:
      "A monthly testing retainer that turns batch-release testing into a predictable part of your production calendar.",
    includes: [
      "Monthly batch testing — tests agreed by product",
      "Priority turnaround where operationally feasible",
      "Dedicated coordination contact",
      "Structured batch-release reports",
    ],
    bestFor: "Brands with at least one batch per month",
    outcome: "Release batches on schedule with reports your team and buyers can rely on.",
    featured: true,
  },
  {
    slug: "fssai-compliance-starter-pack",
    tag: "Starter Pack",
    name: "FSSAI Compliance Starter Pack",
    forWhom: "New food businesses getting ready for launch",
    summary:
      "A fixed-scope starting point for new food and D2C brands that need the right tests before their first sale.",
    includes: [
      "Testing for parameters relevant to your product category",
      "Guidance on additional requirements to discuss with your consultant",
      "One review call on report interpretation",
    ],
    bestFor: "New food brands, D2C brands, cloud kitchens and manufacturers",
    outcome: "Go to market knowing your product has been tested against the right parameter list.",
  },
  {
    slug: "export-readiness-pack",
    tag: "Project Pack",
    name: "Export Readiness Pack",
    forWhom: "Exporters responding to buyer or destination requirements",
    summary:
      "Testing and coordination built around the specification your buyer or destination market has asked for.",
    includes: [
      "Testing aligned to the buyer specification",
      "Documentation support for your export file",
      "Coordination with your export agent or consultant",
    ],
    bestFor: "Exporters, merchant exporters and importers sourcing from India",
    outcome: "Respond to buyer requirements with a clear test report and an organised file.",
  },
  {
    slug: "shelf-life-study-pack",
    tag: "Study Pack",
    name: "Shelf-Life Study Pack",
    forWhom: "Brands validating a new product or expiry date",
    summary:
      "A planned stability study that gives evidence behind your best-before or expiry claim.",
    includes: [
      "Study design — parameters, time points and storage conditions",
      "Real-time or accelerated testing, as suitable",
      "Interim report and final study report",
    ],
    bestFor: "New product launches, reformulations and label updates",
    outcome: "Back your shelf-life claim with a documented, time-stamped study.",
  },
  {
    slug: "water-plant-compliance-retainer",
    tag: "Retainer",
    name: "Water Plant Compliance Retainer",
    forWhom: "Packaged water and RO plants",
    summary:
      "Scheduled chemical and microbiological testing so your water plant stays on top of its monitoring calendar.",
    includes: [
      "Scheduled chemical and microbiological testing",
      "Maintained report history",
      "Testing reminders for your team",
    ],
    bestFor: "Packaged drinking water plants, RO plants and water purifiers",
    outcome: "A consistent testing rhythm with reports on file when you need them.",
  },
  {
    slug: "consultant-partnership-pack",
    tag: "Partnership",
    name: "Consultant Partnership Pack",
    forWhom: "FSSAI and export consultants handling multiple clients",
    summary:
      "A partnership arrangement for advisors who want one lab to coordinate testing across their client base.",
    includes: [
      "Priority coordination for client samples",
      "Consolidated reporting for multiple clients where feasible",
      "Volume-based terms agreed in advance",
    ],
    bestFor: "FSSAI consultants, QA advisors, export agents and CAs",
    outcome: "One reliable lab contact for your clients — with clear communication at every step.",
  },
];

export function getPack(slug: string): Pack | undefined {
  return PACKS.find((p) => p.slug === slug);
}

export const PACK_FAQ = [
  {
    q: "Can I customise a pack?",
    a: "Yes. Packs are starting points. We tailor the scope to your product, volume and the tests you actually need.",
  },
  {
    q: "How is pricing decided?",
    a: "Pricing depends on the tests in scope, the monthly volume and the turnaround you need. Request pack pricing and we will send a clear written proposal.",
  },
  {
    q: "Do packs require a long contract?",
    a: "Contract length is agreed in your proposal. We will suggest the term that matches how you work — monthly, per project or annual.",
  },
  {
    q: "What if I need a test that is not in my pack?",
    a: "Add-on tests can be requested at per-test rates. Share the requirement and we will confirm scope and pricing.",
  },
];
