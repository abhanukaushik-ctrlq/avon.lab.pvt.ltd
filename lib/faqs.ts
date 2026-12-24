export type FaqGroup = {
  group: string;
  items: { q: string; a: string }[];
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    group: "General",
    items: [
      {
        q: "What does Avon Food Lab test?",
        a: "We test food, water, nutraceuticals, AYUSH and herbal products, milk and dairy products and cosmetics across chemical, microbiological, contaminant and shelf-life parameters. See our Services pages for the category-wise scope.",
      },
      {
        q: "Is Avon Food Lab NABL accredited?",
        a: "Yes. Avon Food Lab holds NABL accreditation to ISO/IEC 17025:2017, certificate TC-11151, for the scope of testing listed in the current certificate and scope annexure. Visit our Accreditations page for details and verification.",
      },
      {
        q: "Where is the lab located?",
        a: "Our laboratory is at C-35/23, Lawrence Road Industrial Area, New Delhi, Delhi 110035. You can find directions on the Contact page.",
      },
      {
        q: "What are your working hours?",
        a: "We are open Monday to Saturday, 9:00 AM to 7:00 PM. Enquiries sent outside these hours are answered on the next working day.",
      },
      {
        q: "How long have you been operating?",
        a: "Avon Food Lab Private Limited was incorporated in 2011 and has been serving businesses since then.",
      },
    ],
  },
  {
    group: "Samples & process",
    items: [
      {
        q: "How do I submit samples?",
        a: "Start by sending us your product details and test requirements through the quote form, call or WhatsApp. We confirm the parameter list, sample quantity, packaging and turnaround in writing, then tell you how to submit the sample or arrange pickup.",
      },
      {
        q: "What sample quantity do you need?",
        a: "Sample quantity depends on the tests requested and the product. We confirm the exact quantity for your scope along with the quote.",
      },
      {
        q: "Do you offer sample pickup?",
        a: "Sample pickup can be arranged in Delhi NCR. Mention your location in the quote form and we will confirm availability.",
      },
      {
        q: "How should I pack and label my sample?",
        a: "Use clean, leak-proof containers with a waterproof label showing the product name, batch or lot number, sample date and your company name. Keep temperature-sensitive samples cold with ice packs. Our Sample Submission Checklist covers this in detail.",
      },
      {
        q: "How are samples stored and transported?",
        a: "Samples are handled and stored according to the requirements of the test and our documented laboratory procedures. Tell us about any special handling needs when you enquire.",
      },
      {
        q: "Can I visit the lab?",
        a: "We welcome genuine business visits. Contact us in advance so we can arrange a convenient time for you to see the facility.",
      },
    ],
  },
  {
    group: "Pricing & turnaround",
    items: [
      {
        q: "How much does testing cost?",
        a: "Cost depends on your product category, the parameters required and the turnaround you need. Share your requirements and we will send a written quote — usually within 2 business hours, Mon–Sat, 9 AM–7 PM.",
      },
      {
        q: "How long do reports take?",
        a: "Turnaround depends on the tests requested. Your written quote states the expected turnaround for your scope, and rush options are offered where we can meet them.",
      },
      {
        q: "Do you offer urgent testing?",
        a: "Rush testing can be arranged for many parameters, subject to capacity. Mark urgency in your enquiry and we will confirm what is possible for your tests.",
      },
      {
        q: "Do you offer monthly packages?",
        a: "Yes. Our Compliance Packs are fixed-scope monthly retainers for batch release, water plant testing, export readiness, shelf-life studies and consultant partnerships. Visit the Compliance Packs page to see options.",
      },
    ],
  },
  {
    group: "Reports & confidentiality",
    items: [
      {
        q: "What does the test report include?",
        a: "A report lists the sample details, the parameters tested, the method used, the result and the specification status agreed in your quote. The exact format depends on the requested scope.",
      },
      {
        q: "How will I receive my report?",
        a: "Reports are shared by email with the contact named on your enquiry. Tell us at the time of submission if your consultant or buyer also needs a copy.",
      },
      {
        q: "Are my samples and reports confidential?",
        a: "Yes. We treat client samples, product details and results as confidential. We do not publish or share them without your consent.",
      },
      {
        q: "Can you share reports with my buyer or consultant?",
        a: "Yes, when you ask us to. We only share results with the contacts you nominate.",
      },
      {
        q: "What if I have a question about a result?",
        a: "Contact our technical team. We will explain what the parameter means and, where relevant, discuss a retest according to our sample retention and retest policy.",
      },
    ],
  },
  {
    group: "Compliance & categories",
    items: [
      {
        q: "Can you help with FSSAI compliance?",
        a: "We test the parameters relevant to your product category and provide a test report you can keep for your compliance records. We also guide you on what to test. We do not provide legal certification or act as your licensing consultant.",
      },
      {
        q: "Do you test packaged drinking water?",
        a: "Yes. We test water for chemical and microbiological parameters applicable to packaged water, RO plants and businesses. Share your product and licence category and we will confirm the parameter list.",
      },
      {
        q: "Do you test cosmetics and AYUSH products?",
        a: "Yes. We test cosmetics, personal care, herbal and AYUSH products for safety and quality parameters within our scope.",
      },
      {
        q: "Can you verify label claims?",
        a: "Where the claim relates to a parameter within our testing scope, we can test against your declared value. Share your label with your enquiry.",
      },
      {
        q: "Do you support export testing?",
        a: "Yes. Share the buyer specification or destination requirement and we will confirm which parameters fall within our scope and provide a test report for your export file.",
      },
    ],
  },
];

export const ALL_FAQS = FAQ_GROUPS.flatMap((g) => g.items);
