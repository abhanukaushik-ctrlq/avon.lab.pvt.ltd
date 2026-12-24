export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  cardTitle: string;
  cardText: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  eyebrow: string;
  intro: string;
  tests: { group: string; items: string[] }[];
  who: string[];
  receive: string[];
  sample: string;
  pack?: { label: string; slug: string };
  faqs: Faq[];
};

export const SERVICES: Service[] = [
  {
    slug: "food-testing",
    name: "Food Testing",
    cardTitle: "Food Testing",
    cardText:
      "Chemistry, microbiology, contaminants and nutrition parameters for food and beverage products.",
    seoTitle: "Food Testing Lab in Delhi | NABL-Accredited | Avon Food Lab",
    seoDescription:
      "NABL-accredited food testing in Delhi — microbiology, chemical analysis, contaminants, additives and nutrition parameters. Get a quote in 2 hours.",
    h1: "Food Testing Lab in Delhi",
    eyebrow: "Food Testing",
    intro:
      "From raw ingredients to finished products, our food testing covers the chemical, microbiological and contaminant parameters that food businesses need for quality control, internal checks and regulatory compliance.",
    tests: [
      {
        group: "Microbiological",
        items: [
          "Total plate count",
          "Coliforms",
          "E. coli",
          "Salmonella",
          "Yeast & mould",
          "Other product-specific organisms",
        ],
      },
      {
        group: "Chemical & physical",
        items: ["Moisture", "Ash", "Protein", "Fat", "pH", "Acidity", "Peroxide value"],
      },
      {
        group: "Contaminants & residues",
        items: ["Heavy metals", "Pesticide residues", "Mycotoxins"],
      },
      {
        group: "Additives & preservatives",
        items: ["Preservatives", "Colours", "Sweeteners", "Other additives as applicable"],
      },
      {
        group: "Nutrition & labelling",
        items: ["Nutritional parameters", "Label-claim values"],
      },
    ],
    who: [
      "Food manufacturers",
      "D2C food brands",
      "Processors",
      "Exporters",
      "Consultants preparing a product for market",
    ],
    receive: [
      "A structured test report listing each parameter, method, result and specification status",
      "Supporting documentation for your quality and compliance records",
      "A technical team you can ask follow-up questions about the results",
    ],
    sample: "Scope, sample quantity and turnaround are confirmed in your written quote.",
    pack: { label: "FSSAI Compliance Starter Pack", slug: "fssai-compliance-starter-pack" },
    faqs: [
      {
        q: "Can you test my product for FSSAI compliance?",
        a: "We test the parameters relevant to your product category and provide a test report. We also guide you on what to test based on your use case. A test report supports your compliance records — it is not a substitute for a licence or legal advice.",
      },
      {
        q: "Can you test a new product before launch?",
        a: "Yes. Share your product formulation, category and intended market, and we will help define the right parameter list before you go to market.",
      },
      {
        q: "Do you offer sample pickup?",
        a: "Sample pickup can be arranged in Delhi NCR. Tell us your location when you request a quote and we will confirm availability.",
      },
    ],
  },
  {
    slug: "water-testing",
    name: "Water Testing",
    cardTitle: "Water Testing",
    cardText:
      "Chemical and microbiological testing for packaged water, RO plants and businesses.",
    seoTitle: "Water Testing Lab in Delhi | Packaged Water Testing | Avon Food Lab",
    seoDescription:
      "Chemical and microbiological water testing for packaged water plants, RO plants and businesses — as per applicable standards. Get a quote.",
    h1: "Water Testing Lab in Delhi",
    eyebrow: "Water Testing",
    intro:
      "Water quality matters for products, plants and people. We test drinking, packaged and process water for chemical and microbiological parameters so you can confirm safety and quality with a proper report.",
    tests: [
      {
        group: "Chemical parameters",
        items: ["pH", "TDS", "Hardness", "Chlorides", "Sulphates", "Nitrates", "Fluorides"],
      },
      {
        group: "Heavy metals",
        items: ["Lead", "Arsenic", "Mercury", "Cadmium", "Other metals as applicable"],
      },
      {
        group: "Microbiological",
        items: ["Coliforms", "E. coli", "Standard plate count", "Other organisms as applicable"],
      },
      {
        group: "Packaged drinking water & RO plants",
        items: ["Parameter list as applicable to your licence category and product"],
      },
    ],
    who: [
      "Packaged water plants",
      "RO and water purification businesses",
      "Food & beverage plants",
      "Hotels and restaurants",
      "Industries needing water quality checks",
    ],
    receive: [
      "A clear report with results and specification status for each parameter",
      "Guidance on setting a monitoring schedule for your plant or business",
      "Follow-up support from our technical team",
    ],
    sample: "Parameter list, sample volume and turnaround are confirmed in your written quote.",
    pack: { label: "Water Plant Compliance Retainer", slug: "water-plant-compliance-retainer" },
    faqs: [
      {
        q: "Do you test packaged drinking water?",
        a: "Yes. Share your product and licence category and we will confirm the applicable parameter list for you.",
      },
      {
        q: "How often should we get water tested?",
        a: "It depends on your licence category and internal quality policy. We can help you set a practical monitoring schedule.",
      },
      {
        q: "Can you test water from a plant or borewell?",
        a: "Yes. Tell us the source and intended use so we can recommend the right test scope.",
      },
    ],
  },
  {
    slug: "nutraceutical-testing",
    name: "Nutraceutical & AYUSH Testing",
    cardTitle: "Nutraceutical & AYUSH Testing",
    cardText:
      "Actives, vitamins, minerals, microbial limits and heavy metals for nutraceutical and herbal products.",
    seoTitle: "Nutraceutical & AYUSH Testing Lab | Avon Food Lab",
    seoDescription:
      "Testing for nutraceuticals, AYUSH and herbal products — actives, microbial limits, heavy metals and more. NABL-accredited lab, Delhi.",
    h1: "Nutraceutical & AYUSH Testing Lab",
    eyebrow: "Nutraceutical & AYUSH",
    intro:
      "Nutraceutical, AYUSH and herbal products need accurate measurement of active ingredients, contaminants and microbial safety. Our lab supports brands and manufacturers with testing built around their product and regulatory needs.",
    tests: [
      {
        group: "Actives & nutrients",
        items: ["Vitamins & minerals", "Amino acids & fatty acids", "Herbal actives & markers where applicable"],
      },
      {
        group: "Safety",
        items: ["Microbial limits & pathogens", "Heavy metals & contaminants"],
      },
      {
        group: "Label claims",
        items: ["Nutritional parameters", "Label-claim parameters within our scope"],
      },
    ],
    who: [
      "Nutraceutical brands",
      "AYUSH and herbal manufacturers",
      "D2C wellness brands",
      "Exporters",
    ],
    receive: [
      "A detailed report for batch release, label verification or buyer requirements",
      "Parameters, methods, results and specification status in one document",
      "Recurring testing support through our Batch-Release Retainer",
    ],
    sample: "Parameter list, sample quantity and turnaround are confirmed in your written quote.",
    pack: { label: "Batch-Release Retainer", slug: "batch-release-retainer" },
    faqs: [
      {
        q: "Can you help with batch-release testing?",
        a: "Yes. Our Batch-Release Retainer is built for brands releasing batches regularly, with a fixed scope, defined turnaround and structured batch-release reports.",
      },
      {
        q: "Do you test herbal and plant ingredients?",
        a: "Yes. Share the ingredient specification and the markers you need tested, and we will confirm the scope.",
      },
      {
        q: "Can you verify label claims?",
        a: "Where the parameter falls within our testing scope, we can test against your declared label value. Share your label and claim details with the enquiry.",
      },
    ],
  },
  {
    slug: "milk-dairy-testing",
    name: "Milk & Dairy Testing",
    cardTitle: "Milk & Dairy Testing",
    cardText:
      "Fat, SNF, protein, adulterants and microbiological safety for milk and dairy products.",
    seoTitle: "Milk & Dairy Testing Lab | Avon Food Lab Delhi",
    seoDescription:
      "Milk and dairy product testing — fat, SNF, protein, adulterants, microbiology and preservatives. Request a quote from our Delhi lab.",
    h1: "Milk & Dairy Testing Lab",
    eyebrow: "Milk & Dairy",
    intro:
      "From milk and paneer to ghee and processed dairy products, testing helps you check composition, detect adulteration and confirm safety before your product reaches the market.",
    tests: [
      {
        group: "Composition",
        items: ["Fat", "SNF", "Protein", "Lactose", "Moisture where applicable"],
      },
      {
        group: "Adulterants & preservatives",
        items: ["Common adulterants as applicable", "Preservatives as applicable"],
      },
      {
        group: "Microbiological",
        items: ["Total plate count", "Coliforms", "Yeast & mould", "Pathogens as applicable"],
      },
      {
        group: "Contaminants",
        items: ["Heavy metals", "Other contaminants as applicable"],
      },
    ],
    who: [
      "Dairy processors",
      "Milk brands",
      "Sweet shops and cloud kitchens",
      "Dairy exporters",
    ],
    receive: [
      "A structured report covering composition, adulterants and safety parameters",
      "Results you can keep on file for your FSSAI and buyer documentation",
      "Follow-up guidance on parameter selection for your product",
    ],
    sample: "Parameter list, sample quantity and turnaround are confirmed in your written quote.",
    pack: { label: "FSSAI Compliance Starter Pack", slug: "fssai-compliance-starter-pack" },
    faqs: [
      {
        q: "Can you test milk from a collection centre?",
        a: "Yes. Share the sample source and the parameters you need checked, and we will confirm the scope.",
      },
      {
        q: "What sample quantity is needed?",
        a: "Sample quantity depends on the tests requested. We confirm it in writing along with your quote.",
      },
      {
        q: "Do you provide reports for FSSAI documentation?",
        a: "Yes. Your test report can be kept for your compliance records. It supports your documentation but is not a licence or legal certification.",
      },
    ],
  },
  {
    slug: "cosmetics-herbal-testing",
    name: "Cosmetics & Herbal Testing",
    cardTitle: "Cosmetics & Herbal Testing",
    cardText:
      "Safety and quality parameters for cosmetics, personal care and herbal products.",
    seoTitle: "Cosmetics & Herbal Testing Lab | Avon Food Lab",
    seoDescription:
      "Microbiological and chemical testing for cosmetics, personal care and herbal products. NABL-accredited lab in Delhi. Get a quote.",
    h1: "Cosmetics & Herbal Testing Lab",
    eyebrow: "Cosmetics & Herbal",
    intro:
      "Safety and quality testing for cosmetics, personal care and herbal products — from raw materials to finished goods.",
    tests: [
      {
        group: "Microbiological",
        items: ["Microbial limits", "Pathogens as applicable"],
      },
      {
        group: "Chemical & physical",
        items: ["Heavy metals", "pH & physical parameters", "Preservative content where applicable"],
      },
    ],
    who: [
      "Cosmetics brands",
      "Personal care manufacturers",
      "Herbal & Ayurvedic product companies",
    ],
    receive: [
      "A test report covering the safety and quality parameters agreed in your scope",
      "Clear parameter, method, result and specification columns",
      "Technical guidance on the tests suitable for your product type",
    ],
    sample: "Parameter list, sample quantity and turnaround are confirmed in your written quote.",
    pack: { label: "Export Readiness Pack", slug: "export-readiness-pack" },
    faqs: [
      {
        q: "What tests are required for cosmetics?",
        a: "It depends on the product type and the market you are selling in. Share the details and we will guide you on the suitable parameter list.",
      },
      {
        q: "Can you test herbal extracts?",
        a: "Yes. Share the extract specification and the parameters you need checked.",
      },
      {
        q: "Can you test water-based and oil-based products?",
        a: "Yes. Tell us the product form and we will confirm sample requirements and the appropriate tests.",
      },
    ],
  },
  {
    slug: "shelf-life-studies",
    name: "Shelf-Life Studies",
    cardTitle: "Shelf-Life Studies",
    cardText: "Real-time and accelerated stability studies for food and nutraceutical products.",
    seoTitle: "Shelf-Life Studies | Stability Testing | Avon Food Lab",
    seoDescription:
      "Real-time and accelerated shelf-life studies for food and nutraceutical products. Plan your study with our Delhi lab team.",
    h1: "Shelf-Life Studies & Stability Testing",
    eyebrow: "Shelf-Life Studies",
    intro:
      "A shelf-life study helps you back your “best before” or expiry date with evidence. We plan and run shelf-life studies for food, nutraceutical and herbal products.",
    tests: [
      {
        group: "Study design",
        items: ["Parameters to monitor", "Time points", "Storage conditions"],
      },
      {
        group: "Testing",
        items: ["Real-time studies", "Accelerated studies where suitable"],
      },
      {
        group: "Reporting",
        items: ["Interim reports", "Final study report"],
      },
    ],
    who: [
      "Brands launching a new product",
      "Exporters",
      "Manufacturers updating labels or formulations",
    ],
    receive: [
      "A written study plan agreed before testing begins",
      "Interim and final reports with results at each time point",
      "Interpretation support from our technical team",
    ],
    sample: "Study duration, time points and pricing are confirmed in your written study plan.",
    pack: { label: "Shelf-Life Study Pack", slug: "shelf-life-study-pack" },
    faqs: [
      {
        q: "How long does a shelf-life study take?",
        a: "Real-time studies can take months; accelerated studies are faster. Timelines depend on your product and study design, and are confirmed in your study plan.",
      },
      {
        q: "Can you test existing products for expiry validation?",
        a: "Yes. Share your product details, current label claim and packaging so we can design the study.",
      },
      {
        q: "What do I need to provide?",
        a: "Product details, ingredient list, packaging type and target storage conditions are a good starting point.",
      },
    ],
  },
  {
    slug: "export-testing",
    name: "Export & Regulatory Testing",
    cardTitle: "Export & Regulatory Testing",
    cardText: "Testing aligned to destination market and buyer requirements for exporters.",
    seoTitle: "Export Food Testing | Compliance Testing | Avon Food Lab",
    seoDescription:
      "Export-oriented testing and documentation support for food, nutraceutical and agricultural products. Get a quote from our Delhi lab.",
    h1: "Export & Regulatory Testing Support",
    eyebrow: "Export & Regulatory",
    intro:
      "Export orders often come with specific testing and documentation requirements from buyers or destination authorities. Share the requirement and we will help you define the test scope.",
    tests: [
      {
        group: "Buyer & destination requirements",
        items: [
          "Testing against buyer specifications",
          "Parameters aligned to destination market requirements, where within scope",
        ],
      },
      {
        group: "Documentation",
        items: [
          "Test reports for your export documentation",
          "Coordination with your consultants and agents",
        ],
      },
    ],
    who: [
      "Exporters and merchant exporters",
      "Importers sourcing from India",
      "Export consultants and agents",
    ],
    receive: [
      "A test scope built around the buyer specification or destination requirement",
      "A clear test report you can share with your buyer or agent",
      "Coordination support through your export consultant if you have one",
    ],
    sample: "Scope, sample quantity and turnaround are confirmed in your written quote.",
    pack: { label: "Export Readiness Pack", slug: "export-readiness-pack" },
    faqs: [
      {
        q: "Do you test for buyer-specific specifications?",
        a: "Yes. Share the specification document and the parameters you need covered, and we will confirm what falls within our scope.",
      },
      {
        q: "Can you support export documentation?",
        a: "We provide test reports. Documentation requirements vary by destination and buyer, so tell us what is needed and we will tell you what we can provide.",
      },
      {
        q: "Do you work with export agents?",
        a: "Yes. See our Partners page for how we coordinate with consultants and agents.",
      },
    ],
  },
  {
    slug: "training-support",
    name: "Training & Technical Support",
    cardTitle: "Training & Technical Support",
    cardText: "Practical support for QC teams — sampling, testing, documentation and SOPs.",
    seoTitle: "Food Lab Training & Technical Support | Avon Food Lab",
    seoDescription:
      "Training and technical support for quality teams — sampling, testing, documentation and SOPs. Talk to our lab team.",
    h1: "Training & Technical Support",
    eyebrow: "Training & Support",
    intro:
      "Good testing starts with good sampling and documentation. We offer practical training and technical support for quality and lab teams.",
    tests: [
      {
        group: "Training areas",
        items: [
          "Sampling and sample handling",
          "Understanding test reports and parameters",
          "Laboratory SOP and documentation support",
          "Quality-team support sessions",
        ],
      },
    ],
    who: [
      "Food businesses building an in-house QC function",
      "Factory quality teams",
      "Training institutes",
    ],
    receive: [
      "A session plan tailored to your team and products",
      "Practical, lab-grounded guidance from our technical team",
      "Follow-up support on the topics covered",
    ],
    sample: "Format, duration and pricing are agreed before the session is scheduled.",
    faqs: [
      {
        q: "Are sessions online or on-site?",
        a: "Both formats can be discussed depending on your team and the topic. Tell us what you need and we will suggest the best option.",
      },
      {
        q: "Can training be customised?",
        a: "Yes. Sessions can be built around your products, processes and the gaps your team wants to close.",
      },
      {
        q: "How do I request a session?",
        a: "Use the quote form and select “Training & technical support”, or call us directly.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
