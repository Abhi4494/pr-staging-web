"use client";
import { RefreshCcw } from "lucide-react";
import React from "react";
import LoaderV6 from "../../../loader/LoaderV6";
import { useFormContextV2 } from "../FormProviderv2";

type Props = {
  id: string;
  name: string;
  className?: string;
  loading?: boolean;
  captcha?: string;
  inputContainerclass?: string;
  inputClass?: string;
  placeholder?: string;
  value: string;
  parentClass?:string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    countryCode?: string
  ) => void;
  required?: boolean;
  pattern?: string;
  error?: string;
};

function CaptchaInput(props: Props) {
  const {
    id,
    name,
    className = "",
    // inputContainerclass = "",
    parentClass = "",
    inputClass = "focus:outline-none ml-0",
    placeholder = "Search product",
    value = "",
    onChange,
    required = false,
    pattern,
    error = "",
  } = props;

  const captchaContainer = React.useRef<HTMLDivElement | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [challenge, setChallenge] = React.useState<string>("");
  const { captcha = "", handleCaptchaRefresh: handleRefresh } =
    useFormContextV2() || {};
  const [spin, setSpin] = React.useState<boolean>(false);
  const isCaptchaLoading = spin;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);
  };

  // Ensure captcha only appears client-side
  React.useEffect(() => {
    setChallenge(captcha);
  }, [captcha]);

  return (
    <div ref={captchaContainer} className={`relative ${className || ""} group ${parentClass || ""}`}>
      <div
        className={`flex gap-3 center`}
        onClick={() => {
          if (inputRef && inputRef.current) {
            inputRef.current.focus();
          }
        }}
      >
        <div
          // className={`bg-amber-500 px-2 -ml-4 -my-2 rounded-l-lg flex items-center justify-center tracking-[2px] min-w-[120px]`}
          className={`px-2 py-2 md:py-auto rounded-lg flex items-center justify-center tracking-[2px] min-w-[120px] select-none pointer-events-none child-wrapper`}
        > 
          {isCaptchaLoading ? <LoaderV6 dotBG="bg-gray-6" /> : challenge}
        </div>
        <button
        type="button"
          // a11y: icon-only button — discernible name for SR / AI agents (PSI agent-accessibility audit)
          aria-label="Refresh CAPTCHA"
          title="Refresh CAPTCHA"
          className={`${spin ? "animate-spin reverse-spin" : ""}`}
          // onClick={() => fetchCaptcha()}
          onClick={() => handleRefresh(500, setSpin)}
        >
          <RefreshCcw />
        </button>
        <div className="px-4 py-2 w-full h-full focus-within:outline-1 rounded-lg input-container">
          <input
            ref={inputRef}
            id={id}
            name={name}
            type="text"
            placeholder={placeholder}
            className={`focus:outline-none ${inputClass || ""}`}
            value={value}
            onChange={handleInputChange}
            required={required}
            pattern={pattern}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${name}-error` : undefined}
          />
        </div>
      </div>
    </div>
  );
}

export default CaptchaInput;