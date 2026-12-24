export type Article = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  readTime: string;
  published: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  takeaways: string[];
};

export const CATEGORIES = [
  "All",
  "Food",
  "Water",
  "Nutraceuticals",
  "Export",
  "Shelf-life",
  "Lab guides",
] as const;

export const ARTICLES: Article[] = [
  {
    slug: "what-tests-does-a-food-product-need-before-launch",
    title: "What tests does a food product need before launch?",
    category: "Food",
    summary:
      "A category-by-category overview of the parameters new food products typically need before their first sale.",
    readTime: "6 min read",
    published: "2026-12-01",
    seoTitle: "What Tests Does a Food Product Need Before Launch? | Avon Food Lab",
    seoDescription:
      "A practical overview of the testing food products typically need before launch — microbiology, chemistry, contaminants and nutrition parameters.",
    intro:
      "Every food product is different, but most launch testing falls into a few familiar groups. This guide walks through them so you can have a more useful first conversation with your lab — and avoid paying for parameters you do not need.",
    sections: [
      {
        heading: "Start with your product category and format",
        body: [
          "A ready-to-eat snack, a bottled beverage, a spice blend and a dairy product each carry different risks. Your category, processing method, packaging and shelf life are the first things a lab needs to understand before suggesting tests.",
        ],
      },
      {
        heading: "The core parameter groups",
        body: [
          "Microbiological tests check for organisms that indicate spoilage or a safety risk: total plate count, coliforms, E. coli, Salmonella, yeast and mould. Chemical and physical tests measure composition and quality — moisture, ash, protein, fat, pH, acidity and peroxide value.",
          "Contaminant testing looks at heavy metals, pesticide residues and mycotoxins where they are a relevant risk. Additive and preservative testing checks that what is declared on the pack matches what is in the product. Finally, nutrition and labelling parameters support the values printed in your nutrition panel.",
        ],
      },
      {
        heading: "Talk to your lab before you book tests",
        body: [
          "A good lab will ask about your category, ingredients, process and destination market, then suggest a scope. If a test does not apply to your product, it should be removed from the list. This is one reason our quotes confirm the exact parameter list in writing before testing starts.",
        ],
      },
    ],
    takeaways: [
      "Testing scope should follow your category, process, packaging and market.",
      "Most launch testing comes from four groups: microbiology, chemistry, contaminants and nutrition.",
      "Ask your lab to justify every parameter before you approve the quote.",
    ],
  },
  {
    slug: "fssai-and-food-testing-a-practical-guide",
    title: "FSSAI and food testing: a practical guide for businesses",
    category: "Food",
    summary:
      "What testing covers, how it fits with licensing, and how to keep records that hold up when someone asks.",
    readTime: "5 min read",
    published: "2026-12-01",
    seoTitle: "FSSAI and Food Testing: A Practical Guide | Avon Food Lab",
    seoDescription:
      "Understand how food testing supports FSSAI compliance, when to test, and what records to keep. General guidance from Avon Food Lab.",
    intro:
      "Food testing and food licensing are related but different things. Testing gives you evidence about a specific sample; a licence is a permission to operate. This guide explains where testing helps and what to keep on file.",
    sections: [
      {
        heading: "What testing can tell you",
        body: [
          "A test report records the parameters, methods and results for the sample you submitted. It shows whether your product met the specification or reference limit agreed for that test at the time it was tested. It is evidence — not a certificate of approval for your business.",
        ],
      },
      {
        heading: "When businesses typically test",
        body: [
          "Most food businesses test at predictable moments: before launching a new product, when releasing a batch, when changing a supplier or formulation, when a buyer asks, and on a periodic schedule as part of internal quality control.",
          "The right frequency depends on your product risk, production volume and licence conditions. Your quality team, consultant or food safety advisor can help set a schedule that fits your operations.",
        ],
      },
      {
        heading: "Keep the paper trail",
        body: [
          "Store reports alongside the batch details, product name, date and parameter list. If you send a sample to the lab, keep the acknowledgement and the sample description. A complete file is much more useful than a folder of reports with no context.",
        ],
      },
    ],
    takeaways: [
      "A test report is evidence about a specific sample, not a licence.",
      "Test before launch, on batch release and on a periodic schedule.",
      "Keep reports with batch details and product context.",
      "For guidance specific to your business, consult your food safety professional or advisor.",
    ],
  },
  {
    slug: "nutraceutical-batch-release-testing-checklist",
    title: "Nutraceutical batch-release testing: a checklist for brands",
    category: "Nutraceuticals",
    summary:
      "A simple checklist for planning batch-release testing so your products leave the facility on time.",
    readTime: "5 min read",
    published: "2026-12-01",
    seoTitle: "Nutraceutical Batch-Release Testing Checklist | Avon Food Lab",
    seoDescription:
      "A practical checklist for nutraceutical brands planning batch-release testing — scope, samples, TAT and documentation.",
    intro:
      "For nutraceutical brands, batch-release testing is a recurring need rather than a one-off project. A small amount of planning turns it from a monthly scramble into a predictable step in production.",
    sections: [
      {
        heading: "Before the batch is ready",
        body: [
          "Agree the parameter list for each product and variant in advance. Confirm sample quantity, packaging and pickup arrangements so the sample reaches the lab on the day the batch finishes. If you release multiple batches a month, a retainer with a defined scope saves time on every release.",
        ],
      },
      {
        heading: "What to check in the report",
        body: [
          "Read the report against the agreed specification: parameter, method, result and the limit it is compared with. Make sure the product name, batch number and sample description on the report match your records.",
        ],
      },
      {
        heading: "Keep the release file tidy",
        body: [
          "Store the report with the batch manufacturing record and your release decision. If a result sits close to a limit, talk to your lab early — it is easier to discuss a borderline result before the batch has shipped.",
        ],
      },
    ],
    takeaways: [
      "Fix the parameter list per product before your batch is ready.",
      "Book pickup or drop-off so the sample moves the same day.",
      "Match report details to your batch record and keep them together.",
    ],
  },
  {
    slug: "heavy-metals-in-food-and-supplements",
    title: "Heavy metals in food & supplements: why testing matters",
    category: "Nutraceuticals",
    summary:
      "Why heavy metals are a recurring concern for food and supplement brands, and when testing makes sense.",
    readTime: "4 min read",
    published: "2026-12-01",
    seoTitle: "Heavy Metals in Food & Supplements: Why Testing Matters | Avon Food Lab",
    seoDescription:
      "Why heavy metals are a concern for food and supplement brands, which products carry more risk, and how testing fits your quality programme.",
    intro:
      "Heavy metals — lead, arsenic, mercury, cadmium and others — can enter food and supplements through soil, water, ingredients or processing equipment. Because they can accumulate, they are a routine part of quality and safety testing.",
    sections: [
      {
        heading: "Where heavy metals come from",
        body: [
          "Plant-based ingredients can take up metals from soil and water. Herbal and botanical extracts, marine ingredients, cocoa, spices and some mineral inputs carry well-known risks. Processing equipment and packaging can add another route, although at lower levels when it is well maintained.",
        ],
      },
      {
        heading: "When testing is most valuable",
        body: [
          "Test when you qualify a new ingredient or supplier, when you change a source region, when a buyer or destination market requires it, and as part of periodic monitoring for high-risk categories. For botanical and supplement products, heavy-metal testing is commonly requested alongside microbial limits.",
        ],
      },
      {
        heading: "Reading the result",
        body: [
          "Results are compared against a limit that depends on category and intended market. Always confirm which limit your specification is being tested against, so the pass/fail status in the report means what you expect.",
        ],
      },
    ],
    takeaways: [
      "Heavy-metal risk is driven mostly by ingredients and their source.",
      "Test new ingredients, new suppliers and high-risk categories periodically.",
      "Confirm the reference limit before testing.",
    ],
  },
  {
    slug: "water-testing-for-packaged-water-plants",
    title: "Water testing for packaged water plants: parameters and frequency",
    category: "Water",
    summary:
      "A practical guide to the chemical and microbiological checks packaged water and RO plants should plan for.",
    readTime: "5 min read",
    published: "2026-12-01",
    seoTitle: "Water Testing for Packaged Water Plants: Parameters & Frequency | Avon Food Lab",
    seoDescription:
      "Chemical and microbiological water testing for packaged drinking water and RO plants — what to test, how often to test, and how to keep records.",
    intro:
      "For a packaged water or RO plant, water quality is the product. A consistent testing rhythm catches problems early, keeps your records current and gives buyers and inspectors confidence in your process.",
    sections: [
      {
        heading: "The two sides of water testing",
        body: [
          "Chemical testing checks parameters such as pH, TDS, hardness, chlorides, sulphates, nitrates, fluorides and heavy metals. Microbiological testing looks for coliforms, E. coli and standard plate count. Both matter: clear water can still carry a microbial problem.",
        ],
      },
      {
        heading: "How often should you test?",
        body: [
          "Frequency depends on your licence category, source water, treatment process and internal quality policy. Most plants settle into a schedule that combines regular microbiological checks with periodic full chemical testing. Your food safety adviser can confirm the requirements that apply to you.",
        ],
      },
      {
        heading: "Make the results useful",
        body: [
          "Keep reports organised by date and sampling point. Trends matter — if a parameter starts drifting towards its limit over a few months, you can act before a batch is affected. A retainer with a fixed monthly scope makes this easy to maintain.",
        ],
      },
    ],
    takeaways: [
      "Test both chemistry and microbiology on a regular schedule.",
      "Your licence category, source and process determine frequency.",
      "Track trends across dates and sampling points, not just pass/fail.",
    ],
  },
  {
    slug: "milk-and-dairy-testing-explained",
    title: "Milk & dairy testing: composition and adulteration checks explained",
    category: "Food",
    summary:
      "What fat, SNF, protein, adulterant and microbiological checks tell you about milk and dairy products.",
    readTime: "4 min read",
    published: "2026-12-01",
    seoTitle: "Milk & Dairy Testing: Composition and Adulteration Checks | Avon Food Lab",
    seoDescription:
      "Understand fat, SNF, protein, adulterant and microbiological testing for milk and dairy products.",
    intro:
      "Milk is a staple, a raw material and a finished product at the same time. Testing helps dairy businesses confirm composition, spot adulteration and check safety before products reach the market.",
    sections: [
      {
        heading: "Composition: is the product what it says it is?",
        body: [
          "Fat, SNF (solid-not-fat), protein and lactose describe the makeup of milk and dairy products. For processors, these values matter for pricing, standardisation and meeting the declared composition on the label.",
        ],
      },
      {
        heading: "Adulteration and preservatives",
        body: [
          "Adulteration testing looks for substances that should not be present — for example water, starch or detergent, depending on the product. Preservative testing checks for added chemicals that could mask spoilage or extend life improperly. Your lab can advise which tests fit your product and supply chain.",
        ],
      },
      {
        heading: "Microbiological safety",
        body: [
          "Total plate count, coliforms, yeast, mould and pathogens give a picture of hygiene during collection, processing and storage. Chilling and cold-chain discipline typically show up quickly in these results.",
        ],
      },
    ],
    takeaways: [
      "Composition tests support pricing, standardisation and label declarations.",
      "Adulterant tests should match the risks in your supply chain.",
      "Microbial trends are an early warning system for hygiene.",
    ],
  },
  {
    slug: "how-to-plan-a-shelf-life-study",
    title: "How to plan a shelf-life study (and what it takes in time)",
    category: "Shelf-life",
    summary:
      "Study design, time points, real-time vs accelerated testing, and what to prepare before you start.",
    readTime: "5 min read",
    published: "2026-12-01",
    seoTitle: "How to Plan a Shelf-Life Study | Avon Food Lab",
    seoDescription:
      "Real-time vs accelerated shelf-life studies, time points, storage conditions and how to plan a stability study for your product.",
    intro:
      "A shelf-life study is the evidence behind your best-before or expiry date. Good studies are designed before the first sample is tested, not after.",
    sections: [
      {
        heading: "Decide what you are measuring",
        body: [
          "Choose the parameters that actually change over time for your product — microbial count, moisture, peroxide value, pH, active ingredient or sensory markers. Testing everything at every time point wastes money; testing the wrong things wastes the study.",
        ],
      },
      {
        heading: "Real-time vs accelerated",
        body: [
          "Real-time studies store the product at its stated conditions and test at set intervals such as 0, 3, 6, 9, 12 and 18 months. Accelerated studies use elevated temperature or humidity to estimate behaviour faster, but they support a real-time conclusion rather than replace it in every case.",
        ],
      },
      {
        heading: "Prepare before you start",
        body: [
          "Keep the product in its final packaging, confirm the storage conditions and reserve enough samples for every time point plus retests. We confirm the study plan, time points and pricing in writing so there are no surprises mid-study.",
        ],
      },
    ],
    takeaways: [
      "Pick parameters that change over time for your product.",
      "Accelerated testing speeds up learning; real-time testing remains the reference.",
      "Reserve enough samples for every time point and retest.",
    ],
  },
  {
    slug: "export-testing-what-overseas-buyers-ask-for",
    title: "Export testing: what overseas buyers typically ask for",
    category: "Export",
    summary:
      "How to approach buyer specifications, destination requirements and documentation for export orders.",
    readTime: "5 min read",
    published: "2026-12-01",
    seoTitle: "Export Food Testing: What Overseas Buyers Ask For | Avon Food Lab",
    seoDescription:
      "How to prepare for export testing — buyer specifications, destination requirements and the documents your buyer may request.",
    intro:
      "Export enquiries often arrive with a specification attached. Understanding what the buyer is asking for — and whether it falls within a lab's scope — saves weeks in the shipping timeline.",
    sections: [
      {
        heading: "Read the buyer specification carefully",
        body: [
          "Buyers usually state parameters, limits and sometimes a test method. Share the full document with your lab rather than a summary; the difference between two methods or limits can change the test scope and the price.",
        ],
      },
      {
        heading: "Destination rules vary",
        body: [
          "Different destination markets have different requirements for contaminants, residues, additives and labelling. Your export consultant or buyer usually holds the current list. Your lab should confirm which of those parameters fall within its accredited scope.",
        ],
      },
      {
        heading: "Build in time",
        body: [
          "Testing sits on the critical path between production and shipment. Confirm the turnaround in writing, book the sample pickup early, and keep a copy of the report with your commercial documents so your buyer can trace it back.",
        ],
      },
    ],
    takeaways: [
      "Send the lab the full buyer specification, not a summary.",
      "Confirm which parameters fall inside the lab's scope.",
      "Plan testing time into your shipment schedule.",
    ],
  },
  {
    slug: "how-to-submit-samples-to-a-nabl-lab",
    title: "How to submit samples to a NABL-accredited lab",
    category: "Lab guides",
    summary:
      "Sample quantity, packaging, labelling and transport — get these right and your testing will not be delayed.",
    readTime: "4 min read",
    published: "2026-12-01",
    seoTitle: "How to Submit Samples to a NABL-Accredited Lab | Avon Food Lab",
    seoDescription:
      "A practical guide to packing, labelling and sending samples to an accredited testing lab so testing starts on time.",
    intro:
      "Most delays in testing begin before the sample reaches the bench. A few simple steps at your end make sure the lab can log your sample and start testing straight away.",
    sections: [
      {
        heading: "Label every container",
        body: [
          "Each container should carry the product name, batch or lot number, sample date and your company name. Use a waterproof label and make sure the writing survives cold storage. Match the label to the details on your quote request.",
        ],
      },
      {
        heading: "Pack for the journey",
        body: [
          "Use clean, leak-proof containers. Seal liquids separately, cushion glass, and keep temperature-sensitive products cold with ice packs in an insulated box. For microbiological samples, avoid freezing unless the lab has asked you to.",
        ],
      },
      {
        heading: "Send the paperwork",
        body: [
          "Include a copy of the quote or sample submission details and tell us which tests are requested. If you are sending the sample by courier, share the tracking number so we can keep an eye out for it.",
        ],
      },
    ],
    takeaways: [
      "Label each container with product, batch, date and company name.",
      "Pack to prevent leaks and keep cold-chain samples cold.",
      "Include your submission details and share the courier tracking number.",
    ],
  },
  {
    slug: "reading-a-test-report",
    title: "Reading a test report: parameters, methods and specifications",
    category: "Lab guides",
    summary:
      "A quick guide to the columns you will see on a Certificate of Analysis — and what each one actually means.",
    readTime: "4 min read",
    published: "2026-12-01",
    seoTitle: "How to Read a Test Report | Avon Food Lab",
    seoDescription:
      "Understand what each column on your lab test report means — parameter, method, result, specification and status.",
    intro:
      "A test report is a technical document, but it is written to be read. Once you know what each column represents, you can evaluate a result with confidence.",
    sections: [
      {
        heading: "Parameter and method",
        body: [
          "The parameter is what was tested — for example, protein or total plate count. The method is how it was tested, usually named by a standard reference. Two labs using different methods can report slightly different numbers, which is why the method column matters.",
        ],
      },
      {
        heading: "Result and specification",
        body: [
          "The result is what the lab measured in your sample. The specification is the limit or range you agreed to compare it against. If no specification was agreed, the report may show the result without a pass/fail judgement.",
        ],
      },
      {
        heading: "Status and notes",
        body: [
          "Status shows whether the result falls within the stated specification. Read any notes at the end of the report — they often record sample condition, deviations or the limits of the test. If anything is unclear, ask your lab contact; a short call is better than a misunderstanding.",
        ],
      },
    ],
    takeaways: [
      "Compare the method, not just the number, across labs.",
      "A pass/fail status depends on the specification agreed.",
      "Always read the notes and ask about anything unclear.",
    ],
  },
  {
    slug: "microbiology-testing-basics-for-food-businesses",
    title: "Microbiology testing basics for food businesses",
    category: "Food",
    summary:
      "What total plate count, coliforms, yeast and mould and pathogens actually tell you about your product.",
    readTime: "5 min read",
    published: "2026-12-01",
    seoTitle: "Microbiology Testing Basics for Food Businesses | Avon Food Lab",
    seoDescription:
      "A plain-language introduction to microbiology testing for food businesses — TPC, coliforms, yeast and mould, and pathogens.",
    intro:
      "Microbiology results are often the hardest part of a report to interpret. Here is a plain-language guide to the indicators you are most likely to see.",
    sections: [
      {
        heading: "Indicator organisms",
        body: [
          "Total plate count (TPC) estimates the overall number of viable organisms in a sample. It is not a safety limit by itself, but a sudden rise can point to a hygiene or shelf-life problem. Coliforms and E. coli are indicators of hygiene and, for E. coli, possible faecal contamination.",
        ],
      },
      {
        heading: "Spoilage organisms",
        body: [
          "Yeast and mould counts are especially relevant for baked goods, sauces, beverages and products with a long shelf life. Elevated results can signal issues with moisture, packaging integrity or storage conditions.",
        ],
      },
      {
        heading: "Pathogens",
        body: [
          "Salmonella, Listeria and other pathogens are tested where the product category or regulation requires them. These tests are usually specified as present/absent in a defined quantity, and a positive result needs immediate action and professional advice.",
        ],
      },
    ],
    takeaways: [
      "TPC is a trend indicator; rising counts deserve investigation.",
      "Coliforms and E. coli point to hygiene gaps.",
      "Pathogen requirements depend on product type and destination market.",
    ],
  },
  {
    slug: "setting-up-a-qc-testing-calendar-for-your-factory",
    title: "Setting up a QC testing calendar for your factory",
    category: "Lab guides",
    summary:
      "How to move from ad-hoc testing to a predictable monthly schedule your team can actually follow.",
    readTime: "4 min read",
    published: "2026-12-01",
    seoTitle: "Setting Up a QC Testing Calendar for Your Factory | Avon Food Lab",
    seoDescription:
      "A practical framework for building a monthly QC testing calendar — products, parameters, frequency and records.",
    intro:
      "Factories that test reactively tend to face the same pattern: quiet weeks followed by panic. A testing calendar fixes that by deciding what gets tested, when, before the month begins.",
    sections: [
      {
        heading: "List products and risks first",
        body: [
          "Group your products by category and risk. High-risk items — high moisture, ready-to-eat, long shelf life — usually need more frequent testing than stable dry goods. Add any tests required by buyers or your licence.",
        ],
      },
      {
        heading: "Assign frequency and owners",
        body: [
          "For each product group, write the parameter list, the frequency and the person responsible for sending the sample. A shared calendar with reminders makes the schedule easy to run even when the team is busy.",
        ],
      },
      {
        heading: "Review results monthly",
        body: [
          "At the end of each month, look at trends, not just individual results. If nothing failed and nothing moved, you may be able to adjust frequency. If a parameter is trending towards its limit, investigate early. A monthly retainer with a fixed scope makes this predictable for both the lab and your budget.",
        ],
      },
    ],
    takeaways: [
      "Rank products by risk before setting frequency.",
      "Give every sample a place in the calendar and an owner.",
      "Review trends monthly and adjust the plan.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
