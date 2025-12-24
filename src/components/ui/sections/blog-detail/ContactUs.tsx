"use client";
import { OBJECT } from "@/types";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import FormV2 from "../../common/forms/v2/FormV2";
import { fetchFormDataAPI } from "@/lib/forms/api";
import { objectToFormData } from "@/utils/helpers";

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

const defaultInputStyle = {
  labelClass: "flex gap-1 mb-1 text-white",
  // className: "p-2 rounded-[2px] bg-white/13 backdrop-blur-[2px]",
  inputClass:
    "p-2! text-white rounded-[2px] bg-white/13 backdrop-blur-[2px] w-full",
};

function ContactUs(props: Props) {
  const { emailClassName, xs } = props;
  if (false) console.log(emailClassName);

  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      placeholder: "Full Name",
      apiField: "Name",
      type: "text",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: {
        ...defaultInputStyle,
        containerClass: "gap-1",
      },
    },
    {
      name: "mobile",
      label: "Contact Number",
      placeholder: "Mobile",
      apiField: "PhoneNumber",
      type: "phone",
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Contact Number is required" : null,
      style: {
        ...defaultInputStyle,
        containerClass: "gap-1",
      },
    },
    {
      name: "email",
      label: "E-Mail",
      placeholder: "Business Email Id",
      apiField: "Email",
      type: "email",
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: {
        ...defaultInputStyle,
        containerClass: "col-span-full gap-1",
      },
    },
    {
      name: "company",
      label: "Company Name",
      apiField: "CompanyName",
      type: "text",
      value: "N/A",
      required: true,
      style: {
        ...defaultInputStyle,
        containerClass: "hidden col-span-full gap-1",
      },
    },
    {
      name: "message",
      label: "Message",
      placeholder: "Mention Your required Product and region",
      apiField: "Message",
      type: "textarea",
      value: "",
      required: true,
      row: 2,
      style: {
        ...defaultInputStyle,
        containerClass: "col-span-full gap-1",
      },
    },
        {
      name: "captchaInput",
      label: "Please enter the Captcha",
      apiField: "CaptchaInput",
      type: "captcha",
      captcha: "",
      placeholder: "Enter Captcha Code",
      value: "",
      required: true,
      customValidator: (v: string) =>
        v.trim() === "" ? "Captcha is required" : null,
      parentClass: "captcha-blog-and-news",
      style: {
        ...defaultInputStyle,
        inputClass: `border-0`,
        containerClass:"tab-md:col-span-full",
      },
    },
  ];

  const handleFormSubmit = async (body: OBJECT) => {
    // await fetchQuickFormAPI("contact", body);
        const newBody = objectToFormData(body);
        await fetchFormDataAPI("contact", newBody);
  };

  return (
    <>
      <div className="p-4  @container" style={CONTACT_US_STYLE}>
        <div className="mb-5 text-white">
          <h4 className="text-lg">Our Team will be happy to assist you</h4>
          <p className="opacity-60">We are Just a Text away</p>
        </div>
        <FormProviderV2
          fields={fields}
          buttonText="Send Message"
          apiEndpoint="/api/submit" // Update with your actual API endpoint
          onSubmit={handleFormSubmit}
          isCountryDataNeeded={true} // Indicate that this field is a phone input
          style={{
            defaultGridClass: `grid grid-cols-1 lg:grid-cols-1 md:grid-cols-${
              xs || 2
            } @xs:gap-4 @xs:space-y-0 space-y-6`,
            gridCols: 1, // Single column for mobile, can be changed dynamically
            gap: 4, // Gap between fields
            SubmitbuttonClass:
              "w-full bg-purple-1 text-white p-2.5 rounded-lg hover:bg-purple-3 transition",
          }}
        >
          <FormV2 />
        </FormProviderV2>
      </div>
    </>
  );
}

export default ContactUs;

{
  /* <form>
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
          emailClassName ?? "col-span-full gap-1 order-3"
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
</form> */
}
