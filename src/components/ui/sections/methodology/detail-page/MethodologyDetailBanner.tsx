import BreadCrumb, { BreadCrumbs } from "@/components/ui/common/BreadCrumbs";

interface Props {
  slug: string;
  h1Text: string;
}

function MethodologyDetailBanner(props: Props) {
  const breadCrumb =
    props.slug === "manufacturing-plant-project-report"
      ? "Manufacturing Plant Project Reports"
      : props.slug === "production-cost-report"
      ? "Production Cost Report"
      : props.slug.split("-").join(" ");

  return (
    <>
      <section className="mb-0">
        <div className="stn-pad-x pr-gradient-1 py-[25px]">
          <div>
            <h1 className="stn-h1 text-white">
              {props.h1Text || "Methodology"}
            </h1>
            <BreadCrumbs>
              <BreadCrumb
                name="Home"
                href="/"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb
                name="Methodology"
                href="/methodology"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb
                name={breadCrumb}
                className="capitalize"
                isCurrent={true}
              />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </>
  );
}

export default MethodologyDetailBanner;
