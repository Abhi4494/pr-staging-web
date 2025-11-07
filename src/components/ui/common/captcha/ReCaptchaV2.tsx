// components/Captcha.tsx
import { captchaToken } from "@/utils/helpers";
import { RefreshCcw } from "lucide-react";
import React, { useEffect, useState } from "react";

export default function Captcha({
  onChange,
}: {
  onChange: (val: string) => void;
}) {
  const [challenge, setChallenge] = useState<string>(captchaToken);

  useEffect(() => {
    fetch("/api/captcha/generate")
      .then((res) => res.json())
      .then((data) => setChallenge(data.challengeText)); // you could use data.image etc
  }, []);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const refreshToken = () => {
    const newToken = captchaToken;
    setChallenge(newToken);
  };

  return (
    <div className="mt-4 flex gap-2">
      {/* show challenge, maybe image or text */}
      <div className="mb-2 bg-gray-100 p-2 bg-gray-4 text-center order-2">
        {challenge}
      </div>
      <input
        type="text"
        placeholder="Type the text above"
        onChange={handleInput}
        className="w-full px-4 py-2 border rounded order-1"
      />
      <div
        className="order-3 self-start"
        onClick={() => refreshToken()}
        onKeyDown={(e) => {
          if ((e.code = "enter")) {
            refreshToken();
          }
        }}
      >
        <RefreshCcw className="animate-spin" />
      </div>
    </div>
  );
}
