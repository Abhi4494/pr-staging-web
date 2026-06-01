export const InputFields = {
  firstName: {
    id: 1,
    label: "First Name",
    name: "first_name",
    placeholder: "Your first name",
  },
  // Added 2026-05-28 alongside the SubscribeForm "merge first+last into a
  // single Full Name input" change. The visible field uses this entry; the
  // hidden first_name / last_name fields (which still reach Freshworks +
  // the /requestpt API) are derived from full_name via FormProviderV2's
  // `derive` callback. See src/components/ui/sections/price-trend-products/
  // subscribe/SubscribeForm.tsx for the wiring.
  fullName: {
    id: 10,
    label: "Full Name",
    name: "full_name",
    placeholder: "Your full name",
  },
  lastName: {
    id: 2,
    label: "Last Name",
    name: "last_name",
    placeholder: "Your last name",
  },
  country: {
    id: 3,
    label: "Country",
    name: "country",
    placeholder: "Your country",
  },
  phnNumber: {
    id: 4,
    label: "Phone Number",
    name: "phone_number",
    placeholder: "Your phone no.",
  },
  businessEmail: {
    id: 5,
    label: "Business Email",
    name: "business_email",
    placeholder: "Business email",
  },
  companyName: {
    id: 6,
    label: "Company Name",
    name: "company_name",
    placeholder: "Your company",
  },
  designation: {
    id: 7,
    label: "Designation",
    name: "JobTitle",
    placeholder: "Your designation",
  },
  message: {
    id: 8,
    // label: "Any Further Requirements",
    label: "Any Additional Requirements",
    // name: "any_further_requirements",
    name: "user_comment",
    placeholder: "Type here",
  },
  captcha: {
    id: 9,
    label: "Please enter the captcha",
    name: "captchaInput",
    placeholder: "Type here",
  },
};
