"use client";
import { RefreshCcw } from "lucide-react";
import React, { useCallback } from "react";
import LoaderV6 from "../../../loader/LoaderV6";
import { useFormContextV2 } from "../FormProviderv2";
import {
  CAPTCHA_CANVAS_HEIGHT,
  CAPTCHA_CANVAS_WIDTH,
  CAPTCHA_LENGTH,
  sanitizeCaptchaInput,
} from "@/utils/helpers";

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

    // OLD (pre-2026-05-19): const maxLength = 7;  // hard-coded — truncated longer codes and over-spaced shorter ones.
    // Now we draw whatever the FormProvider generated. Length is controlled centrally via
    // CAPTCHA_LENGTH in src/utils/helpers.ts (the "back door" — flip there, the canvas adapts).
    const maxLength = code.length || 1; // guard against div-by-zero in charSpacing below if code is ever empty
    const text = code; // no slicing — render the full generated token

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
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- kept: rollback palette for the colourful captcha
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
      // 2026-12-16: black characters site-wide (was the colourful `colors` set). Old: ctx.fillStyle = colors[i % colors.length];
      ctx.fillStyle = "#000000";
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
    // Cap what can ever be typed to the real captcha's charset/length — a
    // 4-digit numeric captcha shouldn't accept letters or a 20-char string.
    e.target.value = sanitizeCaptchaInput(e.target.value);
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
            // Loader placeholder sized to match canvas (+2px for border) so there's no layout shift when refresh toggles.
            // OLD: w-[232px] h-[44px] (hardcoded for 230×42 canvas).
            <div
              style={{ width: CAPTCHA_CANVAS_WIDTH + 2, height: CAPTCHA_CANVAS_HEIGHT + 2 }}
              className="flex items-center justify-center"
            >
              <LoaderV6 dotBG="bg-gray-6" />
            </div>
          ) : (
            // canvas dimensions come from central config in src/utils/helpers.ts.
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
        </div>
        <button
          type="button"
          // a11y: icon-only button — give it a discernible name for screen readers / AI agents
          // (fixes PSI "Buttons must have discernible text" agent-accessibility audit).
          aria-label="Refresh CAPTCHA"
          title="Refresh CAPTCHA"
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
            maxLength={CAPTCHA_LENGTH}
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
