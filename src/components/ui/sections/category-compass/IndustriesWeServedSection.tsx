import CustomCarousel from "./Carousel";

type Props = {
  h2Text: string;
  paraText: string;
  carouselData: {
    id: number;
    type: string;
    imageUrl: string;
    altText:string;
    text: string;
  }[];
};

function IndustriesWeServe({ h2Text, paraText, carouselData }: Props) {
  if (false) console.log(carouselData);

//   const carousel1Data = carouselData.slice(0,6);
//   const carousel2Data = carouselData.slice(6,10);

  return (
    <>
      <section className="mb-[50px]">
        <div className="stn-pad-x">
          <div className="category-compass-industry-we-server-gradient rounded-xl py-4">
            <div className="text-white mb-6 px-4 ">
              <h2 className="stn-h2">{h2Text}</h2>
              <p>{paraText}</p>
            </div>
            <div className="space-y-4 pb-4">
              <CustomCarousel carouselData={carouselData} />
              <CustomCarousel
                swiperClassName="reverse-swiper"
                carouselData={carouselData}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default IndustriesWeServe;
