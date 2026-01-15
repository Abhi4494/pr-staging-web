import CommonFaq from "../../common/faqs/Index";

function FaqsProcure() {

    const dummySteps = [
  {
    title: "What is Spend Analytics?",
    description: [
      "Spend analytics is the process of collecting, cleaning, and analyzing procurement data to improve visibility, cut costs, and optimize supplier performance.",
    ],
  },
  {
    title: "Why is spend visibility important?",
    description: [
      "Without full visibility, organizations miss hidden costs, duplicate suppliers, and unmanaged tail spend. Our tool ensures 90%+ visibility across categories.",
    ],
  },
  {
    title: "How does the tool help in cost savings?",
    description: [
      "By identifying duplicate suppliers, contract leakages, and tail spend, the tool highlights 10-15% savings opportunities.",
    ],
  },
  {
    title: "Can it track supplier performance?",
    description: [
      "Yes. The tool benchmarks suppliers on cost, compliance, delivery, and risk factors—helping strengthen negotiations and relationships.",
    ],
  },
  {
    title: "Is it scalable for large organizations?",
    description: [
      "Absolutely. The Spend Analytics Tool is designed to integrate with multiple systems, scale across regions, and provide customizable views for different business units.",
    ],
  },
  // {
  //   title: "Why is Complexity Reduction Important for business performance?",
  //   description: [
  //     "Business complexity refers to operational burden caused by an excessive number of SKUs, raw materials, packaging types, and suppliers. These elements often create hidden inefficiencies, drive up procurement and inventory costs, and reduce supply chain agility. Our Complexity Reduction Tool identifies, scores, and visualizes these complexity drivers—enabling businesses to streamline operations, reduce waste, and focus on high-impact areas.",
  //   ],
  // },
];

    return ( 
        <>
            <CommonFaq steps={dummySteps}/>
        </>
     );
}

export default FaqsProcure;