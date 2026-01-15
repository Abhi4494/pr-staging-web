import CaseStudy from "../../common/case-study/CaseStudy";

function CaseStudyProcure() {
  const contentData = {
    title: "Case Studies",
    navs: [
      {
        id: 1,
        label: "Case Study 1",
        isActive: true,
        href: "/complexity-reduction/overview",
        content: {
          header: "Case Study 1",
          subDescription:
            "From Fragmented Sourcing to a Scalable, Decision-Ready BPC Trade Framework",
          description: [
            "A global FMCG engaged us to bring structure to a highly fragmented sourcing landscape across their BPC supply chain spanning multiple materials, origins, and plant destinations.",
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
          header: "Case Study 2",
          subDescription:
            "Turning Freight Volatility into Strategic Sourcing Advantage",
          description: [
            "A large Indian specialty chemicals enterprise engaged us to provide clarity and control over fluctuating sea freight and their impact on landed costs across multiple sourcing locations in turn highly impacting the import prices at which the company buys the raw materials.",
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
          header: "Case Study 3",
          subDescription:
            "Driving Transparent Sourcing Decisions Through Landed Cost Intelligence",
          description: [
            "A consumer healthcare company reached out with a challenge in understanding their landed costs, as suppliers quoted prices on a CIF basis, raising concerns about undisclosed costs and hidden margins. With quarterly procurement cycles, the client required a transparent, quarter-wise cost breakdown to convert CIF quotations into accurate landed costs for informed sourcing decisions.",
          ],

          image: "/mcr-images/case-study.webp",
          buttonText: "View More",
        },
      },
    ],
  };

  return (
    <>
      <CaseStudy sectionClassName="mb-6" content={contentData} />
    </>
  );
}

export default CaseStudyProcure;
