"use client";
import axios from "axios";
import { RefreshCcw } from "lucide-react";
import React from "react";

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
    captcha = "",
    className = "",
    inputContainerclass = "phone-input-wrapper",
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

  const [challenge, setChallenge] = React.useState<string>(captcha);
  const [spin, setSpin] = React.useState<boolean>(false);

  async function fetchCaptcha() {
    setSpin(true);
    try {
      const response = await axios.get("/api/captcha/generate");
      const data = await response.data;
      setChallenge(data.captchaText);
    } catch (error) {
      console.error("Error fetching CAPTCHA:", error);
      setChallenge("");
    } finally {
      setSpin(false);
    }
    
  }

  React.useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);
  };

  return (
    <div ref={captchaContainer} className={`relative ${className || ""} group`}>
      <div
        className={`flex focus-within:outline-1 gap-3 center ${
          inputContainerclass || "p-4"
        } border-b`}
        onClick={() => {
          if (inputRef && inputRef.current) {
            inputRef.current.focus();
          }
        }}
      >
        <div className="bg-amber-500 px-2 -ml-4 -my-2 rounded-l-lg flex items-center justify-center tracking-[2px] min-w-[120px]">
          {challenge}
        </div>
        <button
          className={`${spin ? "animate-spin" : ""}`}
          onClick={() => fetchCaptcha()}
        >
          <RefreshCcw />
        </button>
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
  );
}

export default CaptchaInput;

//   const refreshToken = () => {
//     //   console.log("wkdsm");
//     const newToken = generateCaptchaToken();
//     console.log(newToken, "newtoken");
//     setChallenge(newToken);
//   };
