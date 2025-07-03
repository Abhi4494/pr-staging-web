import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

function Banner() {
  return (
    <>
      <section>
        <div className="stn-pad-x py-[25px] pr-gradient-1 text-white">
          <div>
            <h1 className="stn-h1">Industrial Products Covered</h1>
            <BreadCrumbs>
              <BreadCrumb href="/" name="Home" />
              <BreadCrumb name="Industrial Products Covered" isCurrent={true} />
            </BreadCrumbs>
          </div>
        </div>
      </section>
    </>
  );
}

export default Banner;
