import { Check, ShieldCheck, Users } from "lucide-react";

function SubscribeBenefits() {
  const iconBgStyle = {
    padding: "14px",
    borderRadius: "8px",
    background: "linear-gradient(270deg, #902EFB 0%, #4578FF 100%)",
  };

  return (
    <>
      <section className="pb-8">
        <div className="stn-pad-x">
          <div className="grid lg:grid-cols-3 gap-7">
            {/* card 1 */}
            <div className="col-span-1 bg-white p-4 rounded-lg border border-gray-4">
              <div className="mb-4 inline-block" style={iconBgStyle}>
                <Users color="white" />
              </div>
              <p className="mb-2 text-lg md:text-2xl text-black font-semibold">
                Assistance from Experts
              </p>
              <p className="mb-4">
                We aim to provide one-stop solution for all procurement and
                sourcing information by engaging newest form of technology and
                methodology. Our team of analysts offers complete and all-round
                support and are ready with answers to any questions related to
                the reports after they are purchased by our clients.
              </p>
            </div>

            {/* card 2 */}
            <div className="col-span-1 bg-white p-4">
              <div className="mb-4 inline-block" style={iconBgStyle}>
                <Check color="white" />
              </div>
              <p className="mb-2 text-lg md:text-2xl text-black font-semibold">
                Client&apos;s Satisfaction
              </p>
              <p className="mb-4">
                Procurement Resource supports its clients with highly customised
                reports that are created focussing on their needs and
                requirements. We also provide our clientele with specialised
                assessments and evaluations for their procurement team which
                help them take timely decisions and strategize their plan of
                actions according to the present need of the market.
              </p>
            </div>

            {/* card 3 */}
            <div className="col-span-1 bg-white p-4">
              <div className="mb-4 inline-block" style={iconBgStyle}>
                <ShieldCheck color="white" />
              </div>
              <p className="mb-2 text-lg md:text-2xl text-black font-semibold">
                Assured Quality
              </p>
              <p className="mb-4">
                We follow an extensively results-driven approach to provide our
                clients with superior quality solutions and most newly gathered
                information that helps our clients to attain procurement
                brilliance. Our team of experts concentrate on presenting both
                qualitative aspect and accuracy of the report.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default SubscribeBenefits;
