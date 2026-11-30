import CommonFaq from "../../common/faqs/Index";

function FaqsProcure() {

    const dummySteps = [
  {
    title: "Where does Procure360 source its data from?",
    description: [
      "We procure exclusive datasets from verified global vendors. Each dataset is carefully evaluated for quality, coverage, and granularity before being integrated into our platform.",
    ],
  },
  {
    title: "How do you ensure data accuracy?",
    description: [
      "Our workflow includes multi-step cleaning, unit standardization, HSN verification, material-level enrichment, and rigorous QC checks. This ensures the final output is accurate, consistent, and decision ready.",
    ],
  },
  {
    title: "What types of insights can I get?",
    description: [
      "Clients can access insights on: Sourcing and supplier trends, Price and volume movement, Country and port-level activity, Purity, grade, form, trade names, and end-use segmentation Premium vs. non-premium material classification.",
    ],
  },
  {
    title: "Can Procure360 customize data for my specific material?",
    description: [
      "Yes. We filter every dataset at a shipment level and enrich it with material-specific attributes, offering highly customized intelligence for each client.",
    ],
  },
  {
    title: "What formats do you deliver the final output in?",
    description: [
      "Outputs can be delivered through: A structured & interactive Procure360 dashboard, Custom Excel reports, Presentation-ready market insights, API or raw clean data (on request).",
    ],
  },
  {
    title: "How frequently is the data updated?",
    description: [
      "Update frequency varies by country and material, but we typically refresh data monthly or quarterly, depending on availability and client needs.",
    ],
  },
  {
    title: "Which industries can benefit from Procure360?",
    description: [
      "Procure360 is used across chemicals, food ingredients, pharmaceuticals, polymers, minerals, packaging, consumer goods, and more—essentially any industry that relies on global trade visibility.",
    ],
  },
  {
    title: "Can you handle niche or low-visibility materials?",
    description: [
      "Yes. Our team specializes in deep-dive material research, vendor evaluation, and custom data mapping, making us capable of tracking niche or hard-to-classify materials.",
    ],
  },
  {
    title: "Do you provide support after delivering the dashboard/report?",
    description: [
      "Absolutely. Our analysts assist with interpretation, scenario analysis, data additions, and any follow-up customization you may need.",
    ],
  },
  {
    title: "Is the data exclusive to IMARC?",
    description: [
      "Yes. We procure dedicated datasets from trusted vendors exclusively for IMARC analyses and client projects.",
    ],
  },
  {
    title: "How does pricing work?",
    description: [
      "Pricing depends on the number of materials, countries, depth of analysis, and delivery format. We offer flexible plans based on project complexity and client requirements.",
    ],
  },
  {
    title: "Can I request a demo?",
    description: [
      "Yes. You can contact our team for a guided walkthrough of Procure360, and sample dashboards tailored to your industry.",
    ],
  },
];

    return ( 
        <>
            <CommonFaq steps={dummySteps}/>
        </>
     );
}

export default FaqsProcure;