"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Calculator,
  Tag,
  Lock,
  ChevronUp,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";
import Image from "next/image";
import {
  BuyPcrProduct,
  CommonPricingPlan,
  UserLicenseData,
} from "@/interfaces";
import {
  arrayToMap,
  generateCaptchaToken,
  handleCaptchaRefresh,
  handleNotify,
  isArrayValidAndNotEmpty,
  removeKey,
  subtract,
} from "@/utils/helpers";
// import useCountryData from "@/hooks/useCountryData";

import { SetState } from "@/types";
import useCountryData from "@/hooks/useCountryData";
import { fetchBuyPcrReportForm } from "@/lib/purchase/api";
import { useRouter } from "next/navigation";
import PCRPurchaseForm from "./PCRPurchaseForm";
import ClientLogosCarousel from "../ClientLogosCarosel";
import Btn from "../../../common/Btn";

interface Props extends Partial<BuyPcrProduct> {
  lId?: string;
  priceData: CommonPricingPlan[];
  userLicenseData: UserLicenseData[];
}

const PCRProductCheckoutForm = (props: Props) => {
  const { lId, ProductID, Name, priceData, userLicenseData } = props;

  const {
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    selectedCountryData,
    setSelectedCountryData,
  } = useCountryData(true);

  const pricingDataMap = arrayToMap(priceData, "LicenseId");
  const defaultPricingData = lId ? pricingDataMap.get(lId) : priceData[0];

  //   const userLicenseDataMap = arrayToMap(userLicenseData, "id");
  const showLiscenseData = isArrayValidAndNotEmpty(userLicenseData);
  const defaultUserLicenseData = userLicenseData[0];

  const [planOpen, setPlanOpen] = useState(false);
  const [licenseOpen, setLicenseOpen] = useState(false);
  const [formatOpen, setFormatOpen] = useState(false);
  //   const [selectedPlan, setSelectedPlan] = useState("Premium");
  //   const [selectedLicense, setSelectedLicense] = useState("Single User License");
  const [selectedPlan, setSelectedPlan] = useState<
    CommonPricingPlan | undefined
  >(defaultPricingData);
  const [selectedLicense, setSelectedLicense] = useState<
    UserLicenseData | undefined
  >(defaultUserLicenseData);
  const [selectedFormat, setSelectedFormat] = useState("Printable Format No");

  const initialFormFields = {
    name: "",
    email: "",
    mobile: "",
    company_name: "",
    ReportId: "",
    ProductId: ProductID || "",
    LicenseId: lId || "",
    ClusterId: selectedPlan?.ClusterId || "",
    user_license_id: selectedLicense?.id || "",
    mappingId: selectedPlan?.mappingId || "",
    captcha: "",
  };
  const initialFormErrors = {
    name: "",
    email: "",
    mobile: "",
    company_name: "",
    ProductID: "",
    LicenseId: "",
    ClusterId: "",
    user_license_id: "",
    mappingId: "",
    captcha: "",
  };
  const captchaToken = generateCaptchaToken();
  const [formFields, setFormFields] = useState(initialFormFields);
  const [formErrors, setFormErrors] = useState(initialFormErrors);
  //   const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [captcha, setCaptcha] = useState("");
  const [captchVerified, setCaptchaVerfied] = useState<boolean>(false);
  const [spin, setSpin] = React.useState<boolean>(false);
  // Synchronous submit lock — `submitting` state updates are batched/async,
  // so two clicks fired close enough together (fast double-click, a stuck
  // trackpad, etc.) can both read the same stale `submitting === false`
  // before the first click's setSubmitting(true) re-renders. A ref updates
  // immediately, so the second click's guard check sees it in time.
  const submittingRef = useRef(false);

  const navigate = useRouter();

  // Back button next to "Purchase Your Report" — router.back() so we return
  // to the product page the user came from; falls back to home when this page
  // was opened directly (no history to go back to).
  const handleGoBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      navigate.back();
    } else {
      navigate.push("/");
    }
  };

  const planGradient = selectedPlan
    ? selectedPlan.Name.toLowerCase() === "premium"
      ? "check-bg"
      : selectedPlan?.Name.toLowerCase() === "basic"
        ? "check-bg-normal"
        : selectedPlan?.Name.toLowerCase() === "enterprise"
          ? "check-bg-en"
          : "bg-gray-200"
    : "bg-gray-200"; // Default color when no selection

  const priceBeforeDiscount = (
    selectedPlan ? Number(selectedPlan?.StrikePrice) : 0
  ).toFixed(2);

  const priceAfterDiscount = (
    selectedPlan ? Number(selectedPlan?.ClusterPrice) : 0
  ).toFixed(2);

  const subTotal = Number(
    Number(priceAfterDiscount) + Number(selectedLicense?.price || 0),
  ).toFixed(2);

  const discountPercent = Number(selectedPlan?.DiscountPercent);

  const discount =
    discountPercent !== 0
      ? subtract(
          Number(priceBeforeDiscount),
          Number(priceAfterDiscount),
        ).toFixed(2)
      : "0.00";

  // Handle form submission
  const handleProceed = async () => {
    // Proceed is only visually disabled (no native `disabled` attribute) so
    // this handler still fires on click and can toast *why* it's blocked —
    // a real `disabled` button swallows the click entirely. The ref (not
    // the `submitting` state) is the actual lock — see its declaration for
    // why: state alone lets rapid repeat clicks slip through and fire
    // multiple real submissions.
    if (submittingRef.current) return;

    // const validationErrors = initialFormErrors;
    const isValid = Object.values(formErrors).every((value) => value === "");

    if (isValid) {
      if (!captchVerified) {
        handleNotify({
          type: "error",
          message:
            "Please enter details & verify captcha as shown & then proceed with the payment",
        });
        handleCaptchaRefresh(500, setCaptcha, setSpin);
        return;
      }

      submittingRef.current = true;
      setSubmitting(true);
      const body = {
        ...formFields,
        mobile: `${selectedCountryCode} ${formFields.mobile}`,
      };
      const apiBody = removeKey(body, "captcha");
      try {
        const response = await fetchBuyPcrReportForm(apiBody);
        if (response.statusCode === 200) {
          const { checkoutUrl } = response.data;
          navigate.push(checkoutUrl);
        }
      } catch (err) {
        handleNotify({
          type: "error",
          //   message: err instanceof Error ? err.message : "An error occurred",
          message:
            "Some error occurred while submitting details!!! Please try again.",
        });
        console.log(err);
        // setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        submittingRef.current = false;
        setSubmitting(false);
        setFormFields(initialFormFields);
        setCaptchaVerfied(false);
      }
    } else {
      handleNotify({
        type: "error",
        message: "Some error occurred with form details!!! Please try again.",
      });
      console.log("Error Submitting Form", formErrors);
    }
  };

  useEffect(() => {
    if (selectedPlan) setSelectedLicense(defaultUserLicenseData);
  }, [selectedPlan]);

  const hStyle = {
    background: "var(--white, #FFF)",
    boxShadow: "0 2px 24px 0 rgba(0, 0, 0, 0.12)",
  };

  return (
    <section className={`stn-pad-x py-6 md:py-12 mb-0 ${planGradient}`}>
      <div className="bg-white rounded-lg">
        <div
          style={hStyle}
          className="mb-6 rounded-t-lg flex items-center justify-between gap-2 py-2 min-[375px]:py-4 px-6 mob-sm:px-3"
        >
          <Btn
            onClick={handleGoBack}
            pressScale={0.95}
            aria-label="Go back"
            className="shrink-0 flex items-center gap-1 text-purple-1 hover:opacity-80 text-sm md:text-base font-medium"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            Back
          </Btn>
          <h1 className="flex items-center gap-2 text-[25px] md:text-[30px] font-medium text-purple-1">
            <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
            Purchase Your Report
          </h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 px-6 mob-sm:px-3 bg-white rounded-xl items-stretch">
          {/* Left Form */}
          <div className="col-span-12 lg:col-span-5 h-full">
            <div className="py-6 h-full flex flex-col">
              <h2 className="text-lg main-inter md:text-xl font-medium mb-2">
                Enter Details
              </h2>
              <PCRPurchaseForm
                formFields={formFields}
                setFormFields={
                  setFormFields as SetState<Record<string, string>>
                }
                errors={formErrors}
                setErrors={setFormErrors as SetState<Record<string, string>>}
                allCountryData={allCountryData}
                selectedCountryCode={selectedCountryCode}
                setSelectedCountryCode={setSelectedCountryCode}
                selectedCountryData={selectedCountryData}
                setSelectedCountryData={setSelectedCountryData}
                captcha={captcha}
                setCaptcha={setCaptcha}
                captchVerified={captchVerified}
                setCaptchaVerfied={setCaptchaVerfied}
                spin={spin}
                setSpin={setSpin}
                defaultCaptcha={captchaToken}
              />
            </div>
          </div>

          {/* Right Order Summary */}
          <div className="col-span-12 lg:col-span-7 h-full transition-all duration-300 py-6 flex flex-col">
            <h2 className="text-lg main-inter md:text-xl font-medium mb-2">
              Order Summary
            </h2>
            <div className="flex items-center md:item-start gap-3 rounded-md p-4 border border-gray-4 mb-2 @container">
              <Image
                src="/report-detail-img-without-shadow-v2.webp"
                alt="Book"
                width={100}
                height={50}
                className="rounded mr-3 hidden @sm:block"
              />
              <div className="flex-1">
                <div className="flex items-center flex-col md:flex-row justify-between gap-4 wrap">
                  <div className="font-medium text-base leading-relaxed flex">
                    <Image
                      src="/report-detail-img-without-shadow-v2.webp"
                      alt="Book"
                      width={100}
                      height={50}
                      className="rounded mr-3 block @sm:hidden mob-xs:w-10 @sm:w-auto h-auto object-contain object-top-left"
                    />
                    {/* Isopropyl Alcohol Production from Acetone from Heavy Oils */}
                    {Name}
                  </div>

                  {/* Plan Dropdown */}
                  <div className="relative flex-shrink-0 self-end md:self-center">
                    <Btn
                      onClick={() => {
                        setPlanOpen(!planOpen);
                      }}
                      pressScale={0.98}
                      className={`px-3 py-1.5 rounded text-white  border border-gray-4 text-base  flex items-center justify-between w-[120px] ${planGradient}`}
                    >
                      <span
                        className={
                          selectedPlan?.Name === "" ? "" : "text-white"
                        }
                      >
                        {selectedPlan?.Name}
                      </span>
                      {!planOpen ? (
                        <ChevronDown className="ml-2 w-5 h-5 text-white" />
                      ) : (
                        <ChevronUp className="ml-2 w-5 h-5 text-white" />
                      )}
                    </Btn>
                    {planOpen && (
                      <div className="absolute w-full right-0 mt-2 w-32 bg-white shadow-lg rounded z-10  border border-gray-4">
                        {priceData.map((option) => (
                          <div
                            key={option.LicenseId}
                            onClick={() => {
                              setSelectedPlan(option);
                              setFormFields((prev) => {
                                return {
                                  ...prev,
                                  LicenseId: option.LicenseId,
                                  mappingId: option.mappingId,
                                };
                              });
                              setPlanOpen(false);
                            }}
                            className={`px-4 py-2 hover:bg-gray-1 border-b border-gray-4 cursor-pointer text-sm ${
                              selectedPlan?.Name === option.Name
                                ? "text-purple-1 border-b bg-gray-1"
                                : "text-black"
                            }`}
                          >
                            {option.Name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between flex-col @sm:flex-row md:flex-row @sm:items-center my-4 wrap">
                  {/* <div className="text-base text-black-2">Quantity: 1 user</div> */}
                  <div className="text-base text-black-2">
                    Quantity: {selectedLicense?.no_of_user} user
                  </div>
                  <div className="mt-2 flex gap-2 items-center">
                    <span className="text-blue-1 font-normal text-lg">
                      {/* USD 2,699 */}
                      USD {priceAfterDiscount}
                    </span>
                    <span
                      className={`line-through text-red text-base ${
                        Number(priceBeforeDiscount) === 0 ? "hidden" : ""
                      }`}
                    >
                      {/* USD 3,200 */}
                      USD {priceBeforeDiscount}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-md p-4 border border-gray-4 xl:mt-auto flex-grow flex flex-col justify-between">
              {showLiscenseData && (
                <>
                  {/* License Dropdown */}
                  <div className="mb-2">
                    <div className="flex relative justify-between items-center mb-3">
                      <Btn
                        onClick={() => setLicenseOpen(!licenseOpen)}
                        pressScale={0.98}
                        className="relative flex items-center bg-white px-3 py-2 rounded border border-gray-4  text-base @sm:min-w-[200px] justify-between"
                      >
                        <span
                          className={
                            selectedLicense?.id === "" ? "" : "text-purple-1"
                          }
                        >
                          {selectedLicense?.name}
                        </span>
                        {/* <ChevronDown className="ml-2 w-4 h-4 text-purple-1" /> */}
                        {!licenseOpen ? (
                          <ChevronDown className="ml-2 w-4 h-4 text-purple-1" />
                        ) : (
                          <ChevronUp className="ml-2 w-4 h-4 text-purple-1" />
                        )}
                        {licenseOpen && (
                          <div className="absolute z-1 top-full left-0 w-full mb-3 border border-gray-4 rounded bg-white shadow-sm">
                            {userLicenseData.map((option) => (
                              <div
                                key={option.id}
                                onClick={() => {
                                  setSelectedLicense(option);
                                  setFormFields((prev) => {
                                    return {
                                      ...prev,
                                      user_license_id: option.id,
                                    };
                                  });
                                  setLicenseOpen(false);
                                }}
                                className={`px-4 py-2 hover:bg-gray-1  border-b border-gray-4  cursor-pointer text-sm ${
                                  selectedLicense?.id === option.id
                                    ? "text-purple-1 border-b bg-gray-1 "
                                    : "text-black "
                                }`}
                              >
                                {option.name}
                              </div>
                            ))}
                          </div>
                        )}
                      </Btn>
                      <span className="text-black text-base font-medium">
                        USD {Number(selectedLicense?.price).toFixed(2)}
                      </span>
                    </div>

                    {/* Print Format Dropdown */}
                    <div className="flex justify-between items-center hidden">
                      <Btn
                        onClick={() => setFormatOpen(!formatOpen)}
                        pressScale={0.98}
                        className="relative flex items-center bg-white px-3 py-2 rounded border border-gray-4  text-base  min-w-[200px] justify-between"
                      >
                        <span
                          className={
                            selectedFormat === "" ? "" : "text-purple-1"
                          }
                        >
                          {selectedFormat}
                        </span>
                        {!formatOpen ? (
                          <ChevronDown className="ml-2 w-4 h-4 text-purple-1" />
                        ) : (
                          <ChevronUp className="ml-2 w-4 h-4 text-purple-1" />
                        )}
                        {formatOpen && (
                          <div className="mb-3 absolute w-full top-full left-0 border border-gray-4 rounded bg-white  shadow-sm mt-0">
                            {[
                              "Printable Format No",
                              "Printable Format Yes",
                            ].map((option) => (
                              <div
                                key={option}
                                onClick={() => {
                                  setSelectedFormat(option);
                                  setFormatOpen(false);
                                }}
                                className={`px-4 py-2 hover:bg-gray-1  border-b border-gray-4  cursor-pointer text-sm ${
                                  selectedFormat === option
                                    ? "text-purple-1 border-b bg-gray-1 "
                                    : "text-black"
                                }`}
                              >
                                {option}
                              </div>
                            ))}
                          </div>
                        )}
                      </Btn>
                      <span className="text-black text-base font-medium">
                        USD 0.00
                      </span>
                    </div>
                  </div>

                  <div className="border-b border-gray-2 my-3"></div>
                </>
              )}

              {/* Subtotal and Special Discount */}
              <div className="flex justify-between items-center mt-3 text-black  text-base">
                <div className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-black-2" />
                  <span className="text-black-2 font-medium text-base">
                    Subtotal
                  </span>
                </div>
                <span className="font-medium">USD {subTotal}</span>
              </div>
              <div className="flex justify-between items-center mb-3 mt-2">
                <div className="flex items-center gap-2">
                  <Tag className="h-5 w-5 text-green-2" />
                  <span className="text-green-2 font-medium">
                    Special Discount
                  </span>
                </div>
                <span className="text-green-2 font-medium">USD {discount}</span>
              </div>

              <div className="border-b border-gray-2 my-3"></div>

              {/* Final Price and Proceed */}
              <div className="mt-3 flex justify-between items-center text-lg font-semibold">
                <span>Final Price</span>
                <span className="text-2xl mob-sm:text-lg text-black font-semibold">
                  USD {subTotal}
                </span>
              </div>
              <Btn
                onClick={handleProceed}
                aria-disabled={submitting || !captchVerified}
                pressScale={0.97}
                className={`w-full mt-4 py-3 text-white rounded-md text-lg font-normal flex items-center justify-center gap-2 transition ${
                  submitting
                    ? "animate-pulse bg-purple-3"
                    : !captchVerified
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-purple-3 hover:bg-purple-4"
                }`}
              >
                <Lock className="w-4 h-4" />
                {submitting ? "Proceeding...." : "Proceed"}
              </Btn>
            </div>
          </div>
        </div>

        <ClientLogosCarousel />
      </div>
    </section>
  );
};

export default PCRProductCheckoutForm;

{
  /* <form className="flex flex-col border p-4 rounded-md border-gray-4 gap-7">
              <div>
                <label className="block text-black-2 text-base mb-1">
                  Full Name
                </label>
                <input
                  id={"name"}
                  name="name"
                  type="text"
                  className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                  placeholder="Jack"
                  defaultValue="Jack"
                  required
                />
              </div>
              <div>
                <label className="block text-black-2 text-base mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                  placeholder="Jack@mail.com"
                  defaultValue="Jack@mail.com"
                />
              </div>
              <div>
                <label className="block text-black-2 text-base mb-1">
                  Phone number
                </label>
                <div className="flex gap-3">
                  <select className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 focus:outline-gray-2">
                    <option>+91</option>
                  </select>
                  <input
                    type="text"
                    className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                    placeholder="9999555410"
                    defaultValue="9999555410"
                  />
                </div>
              </div>
              <div>
                <label className="block text-black-2 text-base mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
                  placeholder="Imarc"
                  defaultValue="Imarc"
                />
              </div>
              <div>
                <label className="block text-black-2 text-base mb-1">
                  Enter Captcha
                </label>
                <div className="flex justify-between flex-wrap lg:flex-wrap items-center">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value="3 4 0 7"
                      readOnly
                      className="px-4 py-2 rounded border border-dotted border-gray-4 bg-white w-24 text-center"
                    />
                    <button
                      type="button"
                      // a11y: icon-only (↻) button — discernible name for SR / AI agents (PSI agent-accessibility audit)
                      aria-label="Refresh CAPTCHA"
                      title="Refresh CAPTCHA"
                      className="rounded bg-purple-1 text-white px-4 py-2 flex items-center"
                    >
                      &#8635;
                    </button>
                  </div>

                  <div className="relative flex bg-gray-1 flex-row items-center gap-2 rounded-md border border-gray-4 mt-3 xl:mt-0 lg:mt-3">
                    <input
                      type="text"
                      value="3 4 0 7"
                      readOnly
                      className="w-28 text-center"
                    />
                    <div className="text-gray-2">|</div>
                    <button
                      type="button"
                      className="text-blue-1 bg-transparent font-medium px-2 py-2 ml-2 rounded text-base border-r border-gray-4"
                    >
                      Verify
                    </button>
                  </div>
                </div>
              </div>
            </form> */
}

// // Validate Name
// if (!formFields.name) {
//   validationErrors.name = "Full Name is required.";
//   isValid = false;
// }

// // Validate Email
// const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
// if (!formFields.email || !emailPattern.test(formFields.email)) {
//   validationErrors.email = "Please enter a valid email.";
//   isValid = false;
// }

// // Validate Phone
// const phonePattern = /^[0-9]{10}$/;
// if (!formFields.mobile || !phonePattern.test(formFields.mobile)) {
//   validationErrors.mobile = "Please enter a valid 10-digit phone number.";
//   isValid = false;
// }

// // Validate Name
// if (!formFields.company_name) {
//   validationErrors.company_name = "Company name is required.";
//   isValid = false;
// }

// setFormErrors(validationErrors);

{
  /* <button
  onClick={() => {
    setPlanOpen(!planOpen);
  }}
  className={`px-3 py-1.5 rounded text-white  border border-gray-4 text-base  flex items-center justify-between w-[120px] ${planGradient}`}
>
  <span
    className={
      selectedPlan?.Name === "" ? "" : "text-white"
    }
  >
    {selectedPlan?.Name}
  </span>
  {!planOpen ? (
    <ChevronDown className="ml-2 w-5 h-5 text-white" />
  ) : (
    <ChevronUp className="ml-2 w-5 h-5 text-white" />
  )}
</button>
{planOpen && (
  <div className="absolute w-full right-0 mt-2 w-32 bg-white shadow-lg rounded z-10  border border-gray-4">
    {priceData.map((option) => (
      <div
        key={option.LicenseId}
        onClick={() => {
          setSelectedPlan(option);
          setFormFields((prev) => {
            return {
              ...prev,
              LicenseId: option.LicenseId,
              mappingId: option.mappingId,
            };
          });
          setPlanOpen(false);
        }}
        className={`px-4 py-2 hover:bg-gray-1 border-b border-gray-4 cursor-pointer text-sm ${
          selectedPlan?.Name === option.Name
            ? "text-purple-1 border-b bg-gray-1"
            : "text-black"
        }`}
      >
        {option.Name}
      </div>
    ))}
  </div>
)} */
}
