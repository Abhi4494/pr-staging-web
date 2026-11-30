import ImageComp from "../../common/defaults/ImageComp";
import { usePriceTrendProduct } from "./PriceTrendDetailPageContainer";

function DashboardInclusion() {
  // const style = {
  //   opacity: "0.2",
  //   background:
  //     "url(<path-to-image>) lightgray -108px -123px / 116.364% 123.077% no-repeat",
  // };

  const boxShadow = {
    boxShadow: "0 32px 64px -12px rgba(0, 81, 255, 0.15)",
  };

  const { productName, staticWords } = usePriceTrendProduct();

  const extraHeadingText = staticWords?.dashboard_inclusions || "Dashboard Inclusions";

  return (
    <>
      <section className="relative pb-[25px] md:pb-[50px]">
        {/* <div className="absolute inset-0 z-0" style={style}></div> */}
        <div className="relative z-1 w-full stn-pad-x text-center rounded-md">
          <h2 className="text-purple-1 font-light stn-h2 mb-6">
            {productName} {extraHeadingText || "Dashboard Inclusions"}
          </h2>

          <div
            style={boxShadow}
            className="relative z-1 max-w-5xl mx-auto rounded-3xl"
          >
            <ImageComp
              src={"/price-trend-products/dashboard2.webp"}
              alt={`${productName} Price Dasboard`}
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
