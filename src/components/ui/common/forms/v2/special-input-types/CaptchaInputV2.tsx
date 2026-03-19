"use client";
import { RefreshCcw } from "lucide-react";
import React, { useCallback } from "react";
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
  parentClass?: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    countryCode?: string,
  ) => void;
  required?: boolean;
  pattern?: string;
  error?: string;
};

function CaptchaInputV2(props: Props) {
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
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  //   const [challenge, setChallenge] = React.useState<string>("");
  const { captcha = "", handleCaptchaRefresh: handleRefresh } =
    useFormContextV2() || {};
  const [spin, setSpin] = React.useState<boolean>(false);
  const isCaptchaLoading = spin;

  const drawCaptcha = useCallback((code: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maxLength = 7;
    const text = code.slice(0, maxLength);

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = "#f3f4f6";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Noise lines
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = `rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 100}, ${Math.random() * 100 + 100}, 0.5)`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Noise dots
    for (let i = 0; i < 25; i++) {
      ctx.fillStyle = `rgba(${Math.random() * 150 + 50}, ${Math.random() * 150 + 50}, ${Math.random() * 150 + 50}, 0.5)`;
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        1,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }

    // Draw characters
    const colors = [
      "#1e3a5f",
      "#0d9488",
      "#7c3aed",
      "#dc2626",
      "#ea580c",
      "#16a34a",
      "#ca8a04",
    ];
    ctx.font = "bold 18px Arial";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";

    const charSpacing = canvas.width / (maxLength + 1);

    for (let i = 0; i < text.length; i++) {
      ctx.fillStyle = colors[i % colors.length];
      ctx.save();

      const x = charSpacing * (i + 1);
      const y = canvas.height / 2 + (Math.random() * 6 - 3);
      const angle = (Math.random() * 16 - 8) * (Math.PI / 180);

      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillText(text[i], 0, 0);

      ctx.restore();
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);
  };

  // Ensure captcha only appears client-side
  React.useEffect(() => {
    // setChallenge(captcha);
    if (captcha) {
      drawCaptcha(captcha);
    }
  }, [captcha]);

  return (
    <div
      ref={captchaContainer}
      className={`relative ${className || ""} group ${parentClass || ""}`}
    >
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
          className={`md:py-auto rounded-lg select-none pointer-events-none child-wrapper`}
        >
          {isCaptchaLoading ? (
            <div className="w-[232px] h-[44px] flex items-center justify-center">
              <LoaderV6 dotBG="bg-gray-6" />
            </div>
          ) : (
            <canvas
              ref={canvasRef}
              width={230}
              height={42}
              className="border border-gray-200 rounded-md"
              role="img"
              aria-label="Imagen de captcha"
            />
          )}
        </div>
        <button
          type="button"
          className={`${spin ? "animate-spin reverse-spin" : ""} `}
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

export default CaptchaInputV2;
