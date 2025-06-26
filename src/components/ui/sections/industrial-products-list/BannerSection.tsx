import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

function bannerSection() {
  return (
    <>
      <section className="mb-0">
        <div className="stn-pad-x pr-gradient-1 py-[50px]">
          <div>
            <h1 className="stn-h1 text-white">Industrial Products Covered</h1>
            <BreadCrumbs>
              <BreadCrumb
                name="Home"
                classes="text-gray-2/100"
                href="/"
                separator={<span className={`mx-1 text-gray-2`}>/</span>}
              />
              <BreadCrumb name="Industrial Products Covered" isCurrent={true} />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </>
  );
}

export default bannerSection;
