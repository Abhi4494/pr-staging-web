type Props = {
  xs?: number;
  emailClassName?: string;
};

const CONTACT_US_STYLE = {
  borderRadius: "4px",
  border: "1px solid #EAEEFE",
  background: "linear-gradient(90deg, #261530 -5.62%, #2F0585 126.61%)",
  backdropFilter: "blur(16.5px)",
};

function ContactUs(props: Props) {
  const { emailClassName, xs } = props;
  return (
    <>
      <div className="p-4 text-white @container" style={CONTACT_US_STYLE}>
        <div className="mb-5">
          <h4 className="text-lg">Our Team will be happy to assist you</h4>
          <p className="opacity-60">We are Just a Text away</p>
        </div>
        <form>
          <div className="space-y-6">
            <div
              className={`grid grid-cols-1 @xs:grid-cols-${
                xs ?? 2
              } @xs:gap-4 @xs:space-y-0 space-y-6`}
            >
              <label className="flex flex-col gap-1">
                Name*
                <input
                  type="text"
                  placeholder="Full Name"
                  className="p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]"
                  required
                />
              </label>
              <label className="flex flex-col gap-1">
                Contact Number*
                <input
                  type="text"
                  placeholder="Mobile"
                  className="p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]"
                  required
                />
              </label>
              <label
                className={`flex flex-col gap-1 ${
                  emailClassName ?? "col-span-full order-3"
                }`}
              >
                E-Mail*
                <input
                  type="email"
                  placeholder="Business Email Id"
                  className="p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]"
                  required
                />
              </label>
            </div>
            <label className="flex flex-col gap-1">
              Message
              <textarea
                rows={2}
                placeholder="Mention Your required Product and region"
                className="p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]"
              />
            </label>
          </div>
          <button className="font-medium bg-purple-1 rounded-lg w-full text-center p-2.5 mt-4">
            Send Message
          </button>
        </form>
      </div>
    </>
  );
}

export default ContactUs;
