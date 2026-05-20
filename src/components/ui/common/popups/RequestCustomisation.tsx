import { fetchQuickFormAPI } from "@/lib/forms/api";
import {
  CAPTCHA_CANVAS_HEIGHT,
  CAPTCHA_CANVAS_WIDTH,
  generateCaptchaToken,
  handleCaptchaRefresh,
  handleNotify,
  removeKey,
} from "@/utils/helpers";
import {
  IdCard,
  Mail,
  MessageSquare,
  Send,
  ShieldAlert,
  Sparkles,
  UserRound,
} from "lucide-react";
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import LoaderV6 from "../loader/LoaderV6";
import Icon from "@/components/svgs";
import CommonPhoneInput from "../common-inputs/PhoneInput";
import useCountryData from "@/hooks/useCountryData";
import CommonCountryInput from "../common-inputs/CountryInput";
import { InputFields } from "@/data/Inputs";
import { drawCaptcha } from "@/utils/drawCaptcha";

interface Props {
  ProductId?: string;
  ReportId?: string;
  resourceName?: string;
  resourceCategory?: string;
  apiEndPoint?: string;
  closeForm?: (forceClose?: boolean) => void;
  onFormDataChange?: (hasFilledFields: boolean) => void;
}

function RequestCustomisation(props: Props) {
  const {
    ProductId = "",
    ReportId = "",
    resourceName = "",
    resourceCategory = "",
    apiEndPoint = "",
    closeForm,
    onFormDataChange,
  } = props;

  // ========================================
  // OPTIMIZATION: Memoized initialFormData
  // Prevents object recreation on every render
  // ========================================
  const initialFormData = useMemo(
    () => ({
      firstName: "",
      lastName: "",
      Email: "",
      Country: "",
      MobileNumber: "",
      JobTitle: "",
      CompanyName: "",
      SpecificRequest: "",
      captcha: "",
    }),
    [],
  );
  const captchaToken = generateCaptchaToken();

  const [formData, setFormData] =
    useState<Record<string, string>>(initialFormData);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});
  // const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [captcha, setCaptcha] = useState("");
  const [spin, setSpin] = React.useState<boolean>(false);
  const router = useRouter();
  const captchaContainerRef = React.useRef<HTMLDivElement | null>(null);
  const captchaInputRef = React.useRef<HTMLInputElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const {
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    selectedCountryData,
    setSelectedCountryData,
  } = useCountryData(true);

  useEffect(() => {
    setCaptcha(captchaToken);
  }, []);

  React.useEffect(() => {
    // setChallenge(captcha);
    if (captcha) {
      drawCaptcha(captcha, canvasRef);
    }
  }, [captcha]);

  // // Check if form has any filled fields and notify parent
  useEffect(() => {
    if (!onFormDataChange) return;

    const hasFilledFields = Object.entries(formData).some(([key, value]) => {
      // Ignore captcha field
      if (key === "captcha") return false;
      return value.trim() !== "";
    });

    onFormDataChange(hasFilledFields);
  }, [formData, onFormDataChange]);

  // ========================================
  // OPTIMIZATION: Memoized validate function
  // Prevents function recreation on every render
  // ========================================
  const validate = useCallback((): boolean => {
    // Perform validation logic here
    const errors: Record<string, string> = {};

    // Name validation
    if (!formData.firstName.trim()) {
      errors.firstName = "First name is required.";
    }
    // Name validation
    if (!formData.lastName.trim()) {
      errors.lastName = "Last name is required.";
    }

    // Email validation
    if (!formData.Email.trim()) {
      errors.Email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.Email)) {
      errors.Email = "Please enter a valid email address.";
    }

    // Validate Phone
    const phonePattern = /^[0-9]{10}$/;
    if (!formData.MobileNumber || !phonePattern.test(formData.MobileNumber)) {
      errors.MobileNumber = "Please enter a valid 10-digit number.";
    }

    //Comapny Name
    if (!formData.CompanyName.trim()) {
      errors.CompanyName = "Company name is required.";
    }

    //Country Name
    if (!formData.Country.trim()) {
      errors.Country = "Country name is required.";
    }

    //Job Title
    if (!formData.JobTitle.trim()) {
      errors.JobTitle = "Job Title is required.";
    }

    // Request validation
    if (!formData.SpecificRequest.trim()) {
      errors.SpecificRequest = "Please enter your question or request.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData]);

  // ========================================
  // OPTIMIZATION: Memoized handleChange
  // Prevents function recreation on every render
  // ========================================
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const key = e.target.dataset?.field || e.target.name;
      setFormData((prev) => ({ ...prev, [key]: e.target.value }));
    },
    [],
  );

  // ========================================
  // OPTIMIZATION: Memoized handleSubmit
  // Prevents function recreation on every render
  // ========================================
  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      // Validate form data
      if (!validate()) {
        handleNotify({
          type: "error",
          message: "Please fill all required fields correctly.",
        });
        return;
      }

      const effectiveCountryCode =
        selectedCountryCode || selectedCountryData?.dialCodePlus || "";

      if (!effectiveCountryCode) {
        handleNotify({
          type: "error",
          message: "Country Not Selected!!! Try Again.",
        });
        handleCaptchaRefresh(300, setCaptcha, setSpin);
        return;
      }

      if (captcha !== formData.captcha) {
        handleNotify({
          type: "error",
          message: "Invalid Captcha!!! Try Again.",
        });
        handleCaptchaRefresh(300, setCaptcha, setSpin);
        return;
      }

      setSubmitting(true);

      const body = {
        ...removeKey(formData, "captcha"),
        MobileNumber: `${effectiveCountryCode} ${formData.MobileNumber}`,
      };
      const apiBody =
        ProductId !== ""
          ? { ...body, ProductId: ProductId }
          : ReportId !== ""
            ? { ...body, ReportId: ReportId }
            : { ...body };
      try {
        // body[`ReportId`] = String(context?.id ?? 0);
        if (apiEndPoint == "") throw new Error("No End Point");
        await fetchQuickFormAPI(apiEndPoint, apiBody);
        handleNotify({
          type: "success",
          message: "Form submitted successfully!",
        });
        setFormData(initialFormData);
        // force close true to prevent confirmation popup since form is reset
        closeForm?.(true);
        // Redirect to the thank-you page after a successful submit (popups have
        // 9 fields, so they fall under the "3+ field" redirect rule).
        router.push("/thank-you");
      } catch (err) {
        handleNotify({
          type: "error",
          message:
            "Some error occurred while submitting details!!! Please try again.",
        });
        console.log(err);
        // setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setSubmitting(false);
        handleCaptchaRefresh(300, setCaptcha, setSpin);
      }
    },
    [
      formData,
      captcha,
      selectedCountryCode,
      ProductId,
      ReportId,
      apiEndPoint,
      closeForm,
      validate,
      initialFormData,
      selectedCountryData?.dialCodePlus,
      router,
    ],
  );

  return (
    <>
      {/* =====poupup ==1  */}
      <div className="mx-auto max-w-md bg-gray-1 rounded-2xl shadow-lg px-6 py-8 flex flex-col items-center">
        {/* Top circle icon */}
        <div className="bg-[linear-gradient(135deg,_#2B7FFF_0%,_#9810FA_100%)] rounded-full w-12 h-12 flex items-center justify-center mb-4">
          <Sparkles className="text-white" size={26} />
        </div>
        {/* Heading */}
        <h2 className="text-lg md:text-2xl font-medium main-inter text-black-1 text-center mb-1">
          Request Customisation
        </h2>
        <p className="text-black-2 text-sm text-center md:mb-8 mb-6">
          Tell us about your specific needs and we&apos;ll get back to you
        </p>

        <form
          id={`request-customization-${~resourceCategory ? resourceCategory.split(" ").join("-").toLowerCase() : ""}-form-v1`}
          data-fw-form="true"
          className="w-full grid md:grid-cols-2 gap-7"
          onSubmit={handleSubmit}
        >
          <div className="relative firstName">
            <label
              htmlFor="firstName"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <UserRound className="text-purple-1" size={16} />
              {InputFields.firstName.label}
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              required
              placeholder={InputFields.firstName.placeholder}
              className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.firstName}
              onChange={handleChange}
            />
            {validationErrors.firstName && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.firstName}
              </span>
            )}
          </div>
          <div className="relative lastName">
            <label
              htmlFor="lastName"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <UserRound className="text-purple-1" size={16} />
              {InputFields.lastName.label}
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              required
              placeholder={InputFields.lastName.placeholder}
              className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.lastName}
              onChange={handleChange}
            />
            {validationErrors.lastName && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.lastName}
              </span>
            )}
          </div>
          <CommonCountryInput
            name="Country"
            value={formData.Country}
            onChange={handleChange}
            validationError={validationErrors.Country}
            required={true}
            allCountryData={allCountryData}
            selectedCountryCode={selectedCountryCode}
            setSelectedCountryCode={setSelectedCountryCode}
            selectedCountryData={selectedCountryData}
            setSelectedCountryData={setSelectedCountryData}
            countryInputContainerClassName="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus-within:border-gray-2 focus-within:ring-1 focus-within:ring-gray-1 outline-none transition placeholder:text-sm"
            countryInputClassName="focus:outline-none ml-2"
            labelClassName="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
          />
          <CommonPhoneInput
            type="text"
            id="mobile"
            name="MobileNumber"
            required={true}
            placeholder={InputFields.phnNumber.placeholder}
            searchInputClassName="w-full pl-2 p-1 border border-gray-300 rounded-md"
            phoneInputContainerClassName="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
            phoneInputClassName="focus:outline-none ml-2"
            value={formData.MobileNumber}
            onChange={handleChange}
            validationError={validationErrors.MobileNumber}
            containerClassName=""
            labelClassName="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            allCountryData={allCountryData}
            selectedCountryCode={selectedCountryCode}
            setSelectedCountryCode={setSelectedCountryCode}
            selectedCountryData={selectedCountryData}
            setSelectedCountryData={setSelectedCountryData}
            showSelectedCountryFlag={false}
          />
          <div className="relative email">
            <label
              htmlFor="email"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <Mail className="text-purple-1" size={16} />
              {InputFields.businessEmail.label}
            </label>
            <input
              type="email"
              id="email"
              name="Email"
              required
              placeholder={InputFields.businessEmail.placeholder}
              className={`w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm ${
                !!formData.Email ? "" : "truncate"
              }`}
              value={formData.Email}
              onChange={handleChange}
            />
            {validationErrors.Email && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.Email}
              </span>
            )}
          </div>
          <div className="relative company">
            <label
              htmlFor="company"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              {/* <Mail className="text-purple-1" size={16} /> */}
              <Icon name="buildings" />
              {InputFields.companyName.label}
            </label>
            <input
              type="text"
              id="Company"
              name="CompanyName"
              required
              placeholder={InputFields.companyName.placeholder}
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.CompanyName}
              onChange={handleChange}
            />
            {validationErrors.CompanyName && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.CompanyName}
              </span>
            )}
          </div>
          <div className="relative job-title">
            <label
              htmlFor="JobTitle"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <IdCard className="text-purple-1" size={16} />
              {InputFields.designation.label}
            </label>
            <input
              type="text"
              id="JobTitle"
              name="JobTitle"
              required
              placeholder={InputFields.designation.placeholder}
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.JobTitle}
              onChange={handleChange}
            />
            {validationErrors.JobTitle && (
              <span className="absolute left-0 top-full text-red-500 text-xs">
                {validationErrors.JobTitle}
              </span>
            )}
          </div>
          <div className="relative col-span-full">
            <label
              htmlFor="request"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <MessageSquare className="text-purple-1" size={16} />
              {InputFields.message.label}
            </label>
            <textarea
              id="request"
              name={InputFields.message.name}
              data-field="SpecificRequest"
              rows={3}
              required
              placeholder={InputFields.message.placeholder}
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
              value={formData.SpecificRequest}
              onChange={handleChange}
            />
          </div>
          <div ref={captchaContainerRef} className="relative col-span-full">
            <label
              htmlFor="captcha"
              className="flex items-center gap-2 font-medium text-black-1 text-sm mb-1"
            >
              <ShieldAlert className="text-purple-1" size={16} />
              {InputFields.captcha.label}
            </label>
            <div className="flex justify-between gap-2 flex-wrap @md:flex-nowrap items-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className=" rounded-lg border border-dotted border-gray-4 bg-gray-4 text-center select-none">
                  {spin ? (
                    // <LoaderV6 className="justify-center" dotBG="bg-gray-6" />
                    // Loader placeholder sized to match canvas (+2px for border) so there's no layout shift when refresh toggles.
                    // OLD: w-[232px] h-[44px] (hardcoded for 230×42 canvas).
                    <div
                      style={{ width: CAPTCHA_CANVAS_WIDTH + 2, height: CAPTCHA_CANVAS_HEIGHT + 2 }}
                      className="flex items-center justify-center"
                    >
                      <LoaderV6 dotBG="bg-gray-6" />
                    </div>
                  ) : (
                    // captcha — dimensions come from central config in src/utils/helpers.ts.
                    // OLD: width={230} height={42} (sized for 7 chars — too wide once CAPTCHA_LENGTH dropped to 4).
                    <canvas
                      ref={canvasRef}
                      width={CAPTCHA_CANVAS_WIDTH}
                      height={CAPTCHA_CANVAS_HEIGHT}
                      className="border border-gray-200 rounded-md"
                      role="img"
                      aria-label="Imagen de captcha"
                    />
                  )}
                </span>
                <button
                  type="button"
                  className="rounded bg-purple-1 text-white px-4 py-2 flex items-center"
                  onClick={() => handleCaptchaRefresh(500, setCaptcha, setSpin)}
                >
                  <span className={`${spin ? "animate-spin " : ""}`}>
                    &#8635;
                  </span>
                </button>
              </div>

              <div className="relative flex w-full bg-gray-1 flex-row items-center gap-2 rounded-md border border-gray-4 mt-3 @md:mt-0">
                <input
                  ref={captchaInputRef}
                  id="captcha"
                  type="text"
                  name="captcha"
                  value={formData.captcha}
                  placeholder={InputFields.captcha.placeholder}
                  onChange={handleChange}
                  className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
                />
                <div className="text-gray-2">|</div>
              </div>
            </div>
            {validationErrors.captcha && (
              <p className="text-red-500 text-sm absolute top-full">
                {validationErrors.captcha}
              </p>
            )}
          </div>
          <input
            type="hidden"
            id="cf_lead_source"
            name="cf_lead_source"
            value="PR"
          ></input>
          <input
            type="hidden"
            id="cf_query_type"
            name="cf_query_type"
            value={"Request Customisation - " + (resourceCategory || "")}
          ></input>
          {!!resourceName && (
            <input
              type="hidden"
              name="cf_report_name"
              id="cf_report_name"
              value={resourceName}
            />
          )}
          {!!resourceCategory && (
            <input
              type="hidden"
              name="cf_report_segment"
              id="cf_report_segment"
              value={resourceCategory}
            />
          )}
          <button
            type="submit"
            disabled={submitting}
            className={`col-span-full mt-1 py-3 rounded-md bg-[linear-gradient(90deg,_#2B7FFF_0%,_#9810FA_100%)] text-white font-normal flex items-center justify-center gap-2 text-base shadow shadow-purple-200 hover:from-[#4677d6] hover:to-[#9820fe] transition ${
              submitting
                ? "animate-pulse cursor-not-allowed pointer-events-none"
                : ""
            } disabled:bg-gray-400 disabled:opacity-55`}
          >
            <Send size={18} />
            {submitting ? "Submitting..." : "Send Request"}
          </button>
        </form>
      </div>
    </>
  );
}

export default RequestCustomisation;

{
  /* <input
  type="text"
  id="mobile"
  name="MobileNumber"
  required
  placeholder="9999-9999-99"
  className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
  value={formData.MobileNumber}
  onChange={handleChange}
  /> */
}

{
  /* <div className="relative country">
  <label
    htmlFor="country"
    className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
  >
    <Globe className="text-purple-1" size={16} />
    Country Name
  </label>
  <input
    type="text"
    id="country"
    name="Country"
    required
    placeholder="Enter country name.."
    className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
    value={formData.Country}
    onChange={handleChange}
  />
  {validationErrors.Country && (
    <span className="absolute left-0 top-full text-red-500 text-xs">
      {validationErrors.Country}
    </span>
  )}
</div> */
}
