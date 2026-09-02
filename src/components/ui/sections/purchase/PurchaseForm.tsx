"use client";
import { AllCountryData, CountryData } from "@/hooks/useCountryData";
import { SetState } from "@/types";
import React, { useEffect, useRef, useState } from "react";
import ImageComp from "../../common/defaults/ImageComp";
import {
  areKeysFilled,
  CAPTCHA_CANVAS_HEIGHT,
  CAPTCHA_CANVAS_WIDTH,
  CAPTCHA_LENGTH,
  COMPANY_NAME_MAX_LENGTH,
  EMAIL_MAX_LENGTH,
  EMAIL_PATTERN,
  handleCaptchaRefresh,
  handleNotify,
  isArrayValidAndNotEmpty,
  NAME_MAX_LENGTH,
  removeKey,
  sanitizeCaptchaInput,
  sanitizeEmailCharacters,
  sanitizeNameInput,
  sanitizePhoneDigits,
} from "@/utils/helpers";
import useOutsideClick from "@/hooks/useOutsideClick";
import { ChevronDown, ChevronUp } from "lucide-react";
import LoaderV6 from "../../common/loader/LoaderV6";
import { drawCaptcha } from "@/utils/drawCaptcha";

interface Props {
  formFields: Record<string, string>;
  setFormFields: SetState<Record<string, string>>;
  errors: Record<string, string>;
  setErrors: SetState<Record<string, string>>;
  selectedCountryCode: string;
  setSelectedCountryCode: SetState<string>;
  allCountryData: AllCountryData;
  selectedCountryData: CountryData | null;
  setSelectedCountryData: SetState<CountryData | null>;
  captcha: string;
  setCaptcha: SetState<string>;
  captchVerified: boolean;
  setCaptchaVerfied: SetState<boolean>;
  spin: boolean;
  setSpin: SetState<boolean>;
  defaultCaptcha: string;
}

function PurchaseForm(props: Props) {
  const {
    formFields,
    setFormFields,
    errors,
    setErrors,
    selectedCountryCode,
    setSelectedCountryCode,
    allCountryData,
    // selectedCountryData,
    setSelectedCountryData,
    captcha,
    setCaptcha,
    captchVerified,
    setCaptchaVerfied,
    spin,
    setSpin,
    defaultCaptcha,
  } = props;
  const mobileContainerRef = useRef<HTMLDivElement | null>(null);
  const captchaContainerRef = React.useRef<HTMLDivElement | null>(null);
  const captchaInputRef = React.useRef<HTMLInputElement | null>(null);
  //   const [errors, setErrors] = useState(formFields);
  // State for handling dropdown visibility and selected country
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  // const [spin, setSpin] = React.useState<boolean>(false);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setCaptcha(defaultCaptcha);
  }, []);

  React.useEffect(() => {
    // setChallenge(captcha);
    if (captcha) {
      drawCaptcha(captcha, canvasRef);
    }
  }, [captcha]);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setErrors((prev) => {
      return {
        ...prev,
        [name]: "",
      };
    });
    setFormFields((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    // setIsDropdownOpen((prevState) => !prevState);
    setSearchQuery("");
  };

  useOutsideClick(mobileContainerRef, () => {
    setIsDropdownOpen(false);
    setSearchQuery("");
  });

  // Handle country selection
  const handleCountrySelect = (dialCodePlus: string, iso2: string) => {
    setSelectedCountryCode(dialCodePlus);
    const newCountry =
      allCountryData.find((country) => country.iso2 === iso2) || null;
    setSelectedCountryData(newCountry);
    setIsDropdownOpen(false);
  };

  // Filter countries based on the search query
  const filteredCountries = allCountryData.filter(
    (country) =>
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.dialCode.includes(searchQuery) ||
      country.dialCodePlus.includes(searchQuery),
  );

  function handleCaptchaVerification() {
    const validationErrors = errors;
    let isValid = true;

    // Validate Name
    if (!formFields.name.trim()) {
      validationErrors.name = "Full Name is required.";
      isValid = false;
    }

    // Validate Email — shared EMAIL_PATTERN (utils/helpers.ts) so "valid
    // email" means the same thing on every form site-wide.
    if (!formFields.email || !EMAIL_PATTERN.test(formFields.email)) {
      validationErrors.email = "Please enter a valid email.";
      isValid = false;
    }

    // Validate Phone
    const phonePattern = /^[0-9]{10}$/;
    if (!formFields.mobile || !phonePattern.test(formFields.mobile)) {
      validationErrors.mobile = "Please enter a valid 10-digit phone number.";
      isValid = false;
    }

    // Validate Name
    if (!formFields.company_name.trim()) {
      validationErrors.company_name = "Company name is required.";
      isValid = false;
    }

    setErrors(validationErrors);

    if (!isValid) {
      handleNotify({
        type: "error",
        message: "Please fill fields correctly as instructed",
      });
      handleCaptchaRefresh(500, setCaptcha, setSpin);
      return;
    }

    if (!selectedCountryCode) {
      handleNotify({
        type: "error",
        message: "Country Not Selected!!! Try Again.",
      });
      handleCaptchaRefresh(300, setCaptcha, setSpin);
      return;
    }

    const fieldsNeedToBeFilled = removeKey(formFields, "captcha");

    const isAllAboveFieldsFilled = areKeysFilled(fieldsNeedToBeFilled, [
      "name",
      "email",
      "mobile",
      "company_name",
    ]);

    if (!isAllAboveFieldsFilled) {
      handleNotify({
        type: "error",
        message: "Please fill all above input fields first.",
      });
      handleCaptchaRefresh(500, setCaptcha, setSpin);
      return;
    }

    if (formFields["captcha"] === "") {
      handleNotify({
        type: "error",
        message: "Please enter captcha as shown",
      });
      handleCaptchaRefresh(500, setCaptcha, setSpin);
      return;
    }

    if (captcha === formFields.captcha) {
      handleNotify({
        type: "success",
        message: "Captcha Verified!!! You can proceed",
      });
      setCaptchaVerfied(true);
    } else {
      setCaptchaVerfied(false);
      handleNotify({
        type: "error",
        message: "Invalid Captcha!!! Try Again.",
      });
      handleCaptchaRefresh(500, setCaptcha, setSpin);
    }
  }

  return (
    <form
      //   onSubmit={handleSubmit}
      className="h-full flex flex-col border p-4 rounded-md border-gray-4 gap-7 @container"
    >
      <div className="relative">
        <label htmlFor="name" className="block text-black-2 text-base mb-1">
          Full Name
          <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
          placeholder="Full name i.e John Doe"
          value={formFields.name}
          onChange={(event) => {
            // A person's name never legitimately contains a digit or a
            // symbol like @/#/* — filter at the keystroke. Unicode-aware,
            // so real names in any script still work.
            event.target.value = sanitizeNameInput(event.target.value);
            handleChange(event);
          }}
          maxLength={NAME_MAX_LENGTH}
          required
        />
        {errors.name && (
          <p className="text-red-500 text-sm absolute top-full">
            {errors.name}
          </p>
        )}
      </div>

      <div className="relative">
        <label htmlFor="email" className="block text-black-2 text-base mb-1">
          Email
          <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          name="email"
          className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
          placeholder="Email id i.e John.doe@mail.com"
          value={formFields.email}
          onChange={(event) => {
            // Strips whitespace AND any character an email can never
            // legitimately contain (!, #, spaces, etc.) at the keystroke.
            event.target.value = sanitizeEmailCharacters(event.target.value);
            handleChange(event);
          }}
          maxLength={EMAIL_MAX_LENGTH}
          required
        />
        {errors.email && (
          <p className="text-red-500 text-sm absolute top-full">
            {errors.email}
          </p>
        )}
      </div>

      <div ref={mobileContainerRef} className="relative">
        <label htmlFor="mobile" className="block text-black-2 text-base mb-1">
          Phone number
          <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-3 relative flex-wrap @md:flex-nowrap">
          {/* Custom Country Code Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={toggleDropdown}
              className="flex items-center gap-1 px-4 py-2 border rounded-md bg-gray-1 border-gray-4 cursor-pointer"
            >
              {/* <ImageComp
                src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${selectedCountryData?.iso2.toLowerCase()}.svg`}
                alt={selectedCountryData?.name || ""}
                style={{ width: "40px", height: "15px", marginRight: "8px" }}
                customClassName="w-5"
              /> */}
              <span className="chevron-down w-5">
                {isDropdownOpen ? (
                  <ChevronUp className="w-full w-5 text-black" />
                ) : (
                  <ChevronDown className="w-full w-5 text-black" />
                )}
              </span>
              <span>{selectedCountryCode}</span>
            </button>
          </div>

          {/* Mobile Number Input */}
          <input
            type="text"
            id="mobile"
            name="mobile"
            className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
            placeholder="Mobile no. i.e 9999555410"
            value={formFields.mobile}
            onChange={(event) => {
              // Letters/symbols are never valid in a phone number in any
              // country — filter them at the keystroke. No length cap:
              // national numbers vary by country and that's left to
              // whatever validation the form already does.
              event.target.value = sanitizePhoneDigits(event.target.value);
              handleChange(event);
            }}
            required
          />
          {isDropdownOpen && (
            <div className="absolute top-full z-10 bg-white border rounded-md shadow-md mt-1 w-full max-h-60 overflow-auto">
              {/* Search Input */}
              <div className="p-2 sticky top-0 bg-white">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for a country"
                  className="w-full pl-2 p-1 border border-gray-300 rounded-md"
                />
              </div>
              {isArrayValidAndNotEmpty(filteredCountries) ? (
                filteredCountries.map((country, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() =>
                      handleCountrySelect(country.dialCodePlus, country.iso2)
                    }
                    className="flex w-full gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer"
                  >
                    <ImageComp
                      src={`https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${country.iso2.toLowerCase()}.svg`}
                      alt={country.name || ""}
                      style={{
                        width: "20px",
                        height: "15px",
                        marginRight: "8px",
                      }}
                    />
                    <span>{country.name}</span>
                    <span>{country.dialCodePlus}</span>
                  </button>
                ))
              ) : (
                <div className="flex gap-2 items-center p-2 hover:bg-gray-200 cursor-pointer">
                  <span>No Country Code Found</span>
                </div>
              )}
            </div>
          )}
        </div>
        {errors.mobile && (
          <p className="text-red-500 text-sm mob-xs:text-xs truncate absolute top-full">
            {errors.mobile}
          </p>
        )}
      </div>

      <div className="relative">
        <label htmlFor="company" className="block text-black-2 text-base mb-1">
          Company Name
          <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="company"
          name="company_name"
          className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
          placeholder="Company name i.e Imarc"
          value={formFields.company_name}
          onChange={handleChange}
          maxLength={COMPANY_NAME_MAX_LENGTH}
          required
        />
        {errors.company_name && (
          <p className="text-red-500 text-sm absolute top-full">
            {errors.company_name}
          </p>
        )}
      </div>

      <div ref={captchaContainerRef} className="relative">
        <label htmlFor="captcha" className="block text-black-2 text-base mb-1">
          Enter Captcha
          <span className="text-red-500">*</span>
        </label>
        {/* <div className="flex justify-between gap-2 flex-wrap @md:flex-nowrap items-center"> */}
        <div className="flex justify-between gap-2 flex-wrap items-center">
          <div className="flex flex-wrap items-center gap-1 sm:gap-2">
            {/* <span className="px-4 py-2 rounded border border-dotted border-gray-4 bg-white text-center w-[120px] select-none"> */}
            <span className="rounded-lg border border-dotted border-gray-4 bg-gray-4 text-center select-none">
              {spin ? (
                // <LoaderV6 className="justify-center" dotBG="bg-gray-6" />
                // Loader placeholder sized to match canvas (+2px for border) so there's no layout shift when refresh toggles.
                // OLD: w-[232px] h-[44px] (hardcoded for 230×42 canvas).
                <div
                  style={{
                    width: CAPTCHA_CANVAS_WIDTH + 2,
                    height: CAPTCHA_CANVAS_HEIGHT + 2,
                  }}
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
              // a11y: icon-only (↻) button — discernible name for SR / AI agents (PSI agent-accessibility audit)
              aria-label="Refresh CAPTCHA"
              title="Refresh CAPTCHA"
              className="rounded bg-purple-1 text-white px-4 py-2 flex items-center"
              onClick={() => handleCaptchaRefresh(500, setCaptcha, setSpin)}
            >
              <span className={`${spin ? "animate-spin " : ""}`}>&#8635;</span>
            </button>
          </div>

          <div className="relative flex w-full bg-gray-1 flex-row items-center gap-2 rounded-md border border-gray-4 mt-3 @md:mt-0">
            <input
              ref={captchaInputRef}
              id="captcha"
              type="text"
              name="captcha"
              value={formFields.captcha}
              placeholder="Enter captcha"
              onChange={(event) => {
                // Cap what can ever be typed to the real captcha's
                // charset/length instead of letting an obviously-wrong value
                // sit in the field until verify rejects it.
                event.target.value = sanitizeCaptchaInput(event.target.value);
                handleChange(event);
              }}
              maxLength={CAPTCHA_LENGTH}
              className="w-full mob-sm:w-full pl-1 text-left"
            />
            <div className="text-gray-2">|</div>
            <button
              type="button"
              disabled={captchVerified}
              className={`text-blue-1 ml-aut bg-transparent font-medium px-2 py-2 rounded text-base border-r border-gray-4 disabled:bg-gray-400 disabled:opacity-55`}
              onClick={handleCaptchaVerification}
            >
              Verify
            </button>
          </div>
        </div>
        {errors.captcha && (
          <p className="text-red-500 text-sm absolute top-full">
            {errors.captcha}
          </p>
        )}
      </div>
    </form>
  );
}

export default PurchaseForm;

// function PurchaseForm() {
//   return (
//     <>
//       <form className="flex flex-col border p-4 rounded-md border-gray-4 gap-7">
//         <div>
//           <label className="block text-black-2 text-base mb-1">Full Name</label>
//           <input
//             id={"name"}
//             name="name"
//             type="text"
//             className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
//             placeholder="Jack"
//             defaultValue="Jack"
//             required
//           />
//         </div>
//         <div>
//           <label className="block text-black-2 text-base mb-1">Email</label>
//           <input
//             type="email"
//             className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
//             placeholder="Jack@mail.com"
//             defaultValue="Jack@mail.com"
//           />
//         </div>
//         <div>
//           <label className="block text-black-2 text-base mb-1">
//             Phone number
//           </label>
//           <div className="flex gap-3">
//             <select className="px-4 py-2 border rounded-md bg-gray-1 border-gray-4 focus:outline-gray-2">
//               <option>+91</option>
//             </select>
//             <input
//               type="text"
//               className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
//               placeholder="9999555410"
//               defaultValue="9999555410"
//             />
//           </div>
//         </div>
//         <div>
//           <label className="block text-black-2 text-base mb-1">
//             Company Name
//           </label>
//           <input
//             type="text"
//             className="border rounded-md py-2 px-3 bg-gray-1 border-gray-4 w-full focus:outline-gray-2"
//             placeholder="Imarc"
//             defaultValue="Imarc"
//           />
//         </div>
//         <div>
//           <label className="block text-black-2 text-base mb-1">
//             Enter Captcha
//           </label>
//           <div className="flex justify-between flex-wrap lg:flex-wrap items-center">
//             <div className="flex items-center gap-2">
//               <input
//                 type="text"
//                 value="3 4 0 7"
//                 readOnly
//                 className="px-4 py-2 rounded border border-dotted border-gray-4 bg-white w-24 text-center"
//               />
//               <button
//                 type="button"
//                 className="rounded bg-purple-1 text-white px-4 py-2 flex items-center"
//               >
//                 &#8635;
//               </button>
//             </div>

//             <div className="relative flex bg-gray-1 flex-row items-center gap-2 rounded-md border border-gray-4 mt-3 xl:mt-0 lg:mt-3">
//               <input
//                 type="text"
//                 value="3 4 0 7"
//                 readOnly
//                 className="w-28 text-center"
//               />
//               <div className="text-gray-2">|</div>
//               <button
//                 type="button"
//                 className="text-blue-1 bg-transparent font-medium px-2 py-2 ml-2 rounded text-base border-r border-gray-4"
//               >
//                 Verify
//               </button>
//             </div>
//           </div>
//         </div>
//       </form>
//     </>
//   );
// }

// export default PurchaseForm;
