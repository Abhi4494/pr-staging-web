"use client";

import CaseStudy from "../../common/case-study/CaseStudy";

type Props = {
  className?: string;
};

const CaseStudySourcingCompass = (props: Props) => {
  const contentData = {
    title: "Case Studies",
    navs: [
      {
        id: 1,
        label: "Case Study 1",
        isActive: true,
        href: "/complexity-reduction/overview",
        content: {
          header: "Complexity Intelligence",
          subDescription: "Turning Complexity into Competitive Advantage",
          description: [
            "Summary: Faced with rising inefficiencies from an expanding <strong>SKU portfolio</strong>, fragmented <strong>sourcing processes</strong>, and inconsistent <strong>supplier performance</strong>, the client turned to our <strong>Complexity Reduction Tool</strong>. We analysed key <strong>complexity drivers </strong> across SKUs, raw materials, packaging, and suppliers to uncover hidden inefficiencies and drive measurable savings.",
            "The result: 35% reduction in low-performing SKUs, 25% packaging simplification, 20% fewer raw materials, and up to 40% better supplier performance visibility—driving 10–12% cost savings and turning complexity into a competitive edge.",
          ],
          image: "/mcr-images/case-study.webp",
          buttonText: "View More",
        },
      },
      {
        id: 2,
        label: "Case Study 2",
        isActive: false,
        href: "/complexity-reduction/impact",
        content: {
          header: "Supplier Complexity & Performance Benchmarking",
          subDescription: "",
          description: [
            "Summary: The client struggled with inconsistent supplier evaluation, leading to sourcing inefficiencies and increased risk. Using our Complexity Reduction Tool, we built a performance benchmarking system across delivery, quality, cost, and compliance, supported by interactive dashboards and key KPIs like OTIF and defect rates.",
            "This enabled a 30% improvement in supplier visibility, helped rationalize underperformers, reduced sourcing risks, and empowered data-driven supplier decisions for stronger, more strategic partnerships.",
          ],
          image: "/mcr-images/case-study.webp",
          buttonText: "View More",
        },
      },

      {
        id: 3,
        label: "Case Study 3",
        isActive: false,
        href: "/complexity-reduction/overview",
        content: {
          header: "Product Portfolio Complexity",
          subDescription: "Streamlining for Focus and Growth",
          description: [
            "Summary: A global manufacturer facing SKU overload used our Complexity Reduction Tool to streamline its product portfolio. We scored SKUs on complexity vs. performance and identified low-value, high-effort items through detailed analysis and rationalization modelling.",
            "This led to a 28% SKU reduction, 15% improvement in production scheduling, and 20% lower inventory costs—helping the client simplify operations, reduce waste, and stay focused on high-impact growth.",
          ],

          image: "/mcr-images/case-study.webp",
          buttonText: "View More",
        },
      },
    ],
  };

  if(false) console.log(props);

  return (
    <>
      <CaseStudy sectionClassName="mb-6" content={contentData} />
    </>
  );
};

export default CaseStudySourcingCompass;

// const contentData = {
//   title: "Case Studies",
//   navs: [
//     {
//       id: 1,
//       label: "Case Study 1",
//       isActive: true,
//       href: "/complexity-reduction/overview",
//       content: {
//         header: "Complexity Intelligence",
//         subDescription: "Turning Complexity into Competitive Advantage",
//         description: [
//           "Summary: Faced with rising inefficiencies from an expanding <strong>SKU portfolio</strong>, fragmented <strong>sourcing processes</strong>, and inconsistent <strong>supplier performance</strong>, the client turned to our <strong>Complexity Reduction Tool</strong>. We analysed key <strong>complexity drivers </strong> across SKUs, raw materials, packaging, and suppliers to uncover hidden inefficiencies and drive measurable savings.",
//           "The result: 35% reduction in low-performing SKUs, 25% packaging simplification, 20% fewer raw materials, and up to 40% better supplier performance visibility—driving 10–12% cost savings and turning complexity into a competitive edge.",
//         ],
//         image: "/mcr-images/case-study.webp",
//         buttonText: "View More",
//       },
//     },
//     {
//       id: 2,
//       label: "Case Study 2",
//       isActive: false,
//       href: "/complexity-reduction/impact",
//       content: {
//         header: "Supplier Complexity & Performance Benchmarking",
//         subDescription: "",
//         description: [
//           "Summary: The client struggled with inconsistent supplier evaluation, leading to sourcing inefficiencies and increased risk. Using our Complexity Reduction Tool, we built a performance benchmarking system across delivery, quality, cost, and compliance, supported by interactive dashboards and key KPIs like OTIF and defect rates.",
//           "This enabled a 30% improvement in supplier visibility, helped rationalize underperformers, reduced sourcing risks, and empowered data-driven supplier decisions for stronger, more strategic partnerships.",
//         ],
//         image: "/mcr-images/case-study.webp",
//         buttonText: "View More",
//       },
//     },

//     {
//       id: 3,
//       label: "Case Study 3",
//       isActive: false,
//       href: "/complexity-reduction/overview",
//       content: {
//         header: "Product Portfolio Complexity",
//         subDescription: "Streamlining for Focus and Growth",
//         description: [
//           "Summary: A global manufacturer facing SKU overload used our Complexity Reduction Tool to streamline its product portfolio. We scored SKUs on complexity vs. performance and identified low-value, high-effort items through detailed analysis and rationalization modelling.",
//           "This led to a 28% SKU reduction, 15% improvement in production scheduling, and 20% lower inventory costs—helping the client simplify operations, reduce waste, and stay focused on high-impact growth.",
//         ],

//         image: "/mcr-images/case-study.webp",
//         buttonText: "View More",
//       },
//     },
//   ],
// };
