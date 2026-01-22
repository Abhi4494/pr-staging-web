import ImageComp from "../../common/defaults/ImageComp";

function DashboardInclusion() {

  // const style = {
  //   opacity: "0.2",
  //   background:
  //     "url(<path-to-image>) lightgray -108px -123px / 116.364% 123.077% no-repeat",
  // };

  return (
    <>
      <section className="relative">
        {/* <div className="absolute inset-0 z-0" style={style}></div> */}
        <div className="relative z-1 w-full stn-pad-x text-center rounded-md">
          <h2 className="text-purple-1 font-light stn-h2 mb-6">
            Dashboard Inclusions
          </h2>

          <div className="max-w-5xl mx-auto">
            <ImageComp
              src={"/price-trend-products/dashboard.webp"}
              alt="Dashboard"
              width={900}
              height={500}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default DashboardInclusion;
