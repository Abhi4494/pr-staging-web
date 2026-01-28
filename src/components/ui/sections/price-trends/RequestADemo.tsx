import Button from "../../common/Button";

function RequestADemo() {
  const style = {
    borderRadius: "8px",
    background: "rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(6.449999809265137px)",
  };

  return (
    <section className="bg-[url('/price-trends/decison.webp')] bg-cover mt-[25px] md:mt-[50px]">
      <div className="px-4 md:px-[36px] xl:px-16 py-[25px] md:py-[50px] xl:py-19">
        <div style={style} className="p-4 md:p-9 space-y-3">
          <h2 className="stn-h2 text-purple-lg">Make Decision that matter</h2>
          <p className="text-white leading-8">
            Throughout 2024, the Asian acetoin market experienced fluctuating
            trends with regional variations. Q1 began with moderate price
            increases driven by supply constraints from
          </p>
          <Button
            label="Request a demo"
            link="/priceindex/subscription"
            className="block w-fit px-4 lg:px-[18px] py-4 text-white bg-purple-1 rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default RequestADemo;
