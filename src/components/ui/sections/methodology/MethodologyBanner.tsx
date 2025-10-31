import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

function MethodologyBanner() {
  return (
    <>
      <section className="mb-0">
        <div className="stn-pad-x pr-gradient-1 py-[25px]">
          <div>
            <h1 className="stn-h1 text-white">Press Release</h1>
            <BreadCrumbs>
              <BreadCrumb
                name="Home"
                href="/"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb
                name="PCR"
                href="production-cost-report-store"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb name="Methodology" isCurrent={true} />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </>
  );
}

export default MethodologyBanner;
