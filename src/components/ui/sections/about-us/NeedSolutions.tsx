import React from "react";
import { Phone, MapPin } from "lucide-react";
import Image from "next/image";
// import ContactForm from '../contact-us/ContactForm';
import { useAboutUsProps } from "./AboutUsContainer";
import ContactForm from "./ContactForm";

const offices = [
  {
    country: "Australia",
    flag: "/contact/au.webp",
    address: "63 Fiona Drive, Tamworth, NSW",
    phone: "+61-448-061-727",
  },

  {
    country: "Philippines",
    flag: "/contact/ph.webp",
    address:
      "40th Floor, PBCom Tower, 6795 Ayala Avenue Cor V.A Rufino St. Makati City,1226.",
    phone: "+63-287-899-028\n+63-967-048-3306",
  },
  {
    country: "United Kingdom",
    flag: "/contact/uk.webp",
    address:
      "6 Gardner Place, Becketts Close, Feltham TW14 0BX, Greater London",
    phone: "+44-753-717-1117",
  },

  {
    country: "Vietnam",
    flag: "/contact/vn.webp",
    address:
      "193/26/4 Stno.6, Ward Binh Hung Hoa, Binh Tan District, Ho Chi Minh City",
    phone: "+84-865-399-124",
  },

  {
    country: "USA",
    flag: "/about/usa.webp",
    address: "30 North Gould Street, Sheridan, Wyoming, 82801 (US)",
    phone: "+1-254-254-1750",
  },

  {
    country: "India",
    flag: "/about/india.webp",
    address: "Level IV, C 130 Noida, Sector 2, 201301 (India)",
    // phone: "+91-123-456-7890",
    phone: "+91-885-062-9517",
  },
];

const NeedSolutions = () => {
  const { needSolutionsRef } = useAboutUsProps();
  return (
    <section
      ref={needSolutionsRef}
      className="stn-pad-x py-6 new-bg-need md:py-12 mb-0"
      id="need-solutions-sec"
    >
      <h2 className="text-center text-4xl stn-h2 mb-1 text-purple-1">
        Need Tailored Solutions?
      </h2>
      <p className="text-center main-lora stn-h3 text-purple-1 mb-6">
        Contact Us
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* right sec */}
        <div className="@container col-span-1 flex  justify-between align-center w-full h-full">
          <div className="grid grid-cols-1 @lg:grid-cols-2 gap-3 w-full">
            {offices.map((office) => (
              <div
                key={office.country}
                className="bg-white rounded-xl p-3 shadow flex flex-col gap-2"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Image
                    src={office.flag}
                    alt={`${office.country} Flag`}
                    width={22}
                    height={16}
                    className="rounded-sm"
                  />
                  <span className="font-medium text-base text-black-1">
                    {office.country}
                  </span>
                </div>
                <div className="text-gray-black-1 flex gap-2 items-center">
                  <span className="inline-flex items-center justify-center border-1 border-gray-4 rounded-md h-8 w-8 mt-1 self-start">
                    <MapPin size={18} className="text-purple-1 w-30" />
                  </span>
                  <span className="w-100 text-black-2 text-[13px]">
                    {office.address}
                  </span>
                </div>
                <div className="flex  gap-2 text-purple-1 text-[13px] items-center">
                  <span className="inline-flex items-center justify-center border-1 border-gray-4 rounded-md h-8 w-8 self-start">
                    <Phone size={18} className="text-purple-1" />
                  </span>
                  <span className="whitespace-pre-line text-black-2">
                    {office.phone}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* {left sec}  */}
        <div className="@container col-span-1 h-full">
          <div className=" w-full flex flex-col justify-between align-center h-full">
            <div className="border border-gray-4 bg-white rounded-xl p-4 w-full h-full">
              <h3 className="text-xl font-medium main-inter mb-1">
                Quick Contact
              </h3>
              <p className="text-sm text-black-1/60 mb-4">Send us a message</p>
              {/* {form} */}
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NeedSolutions;
