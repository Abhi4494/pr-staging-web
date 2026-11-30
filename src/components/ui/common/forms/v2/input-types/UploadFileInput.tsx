"use client";
import { Upload } from "lucide-react";
import React, { useRef, useState } from "react";

type Props = {
  id: string;
  name: string;
  className?: string;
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
  acceptedFiles?:string;
};

function UploadFileInput(props: Props) {
  const {
    id,
    name,
    className = "",
    inputContainerclass = "phone-input-wrapper",
    inputClass = "focus:outline-none ml-0",
    placeholder = "Enter phone number",
    // value = "",
    onChange,
    required = false,
    error = "",
    acceptedFiles="",
  } = props;

  const [resume, setResume] = useState("");
  const containerInputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handdleUploadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setResume(e.target.files?.[0]?.name || "");
    onChange?.({
      target: {
        name,
        value: e.target.files?.[0] || "",
      },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === "Enter") {
    e.preventDefault();
    inputRef.current?.click(); // triggers the file picker
  }
};

  return (
    <>
      <div ref={containerInputRef} className={`relative ${className || ""}`}>
        {/* <div className="relative flex items-center"> */}
        <div
          className={`relative flex items-center focus-within:outline-1 ${
            inputContainerclass || "p-4"
          }`}
        >
          <input
            id={id}
            ref={inputRef}
            name={name}
            type="file"
            className={`absolute left-0 top-0 w-full h-full opacity-0 cursor-pointer z-1 focus:outline-none ${inputClass || ""}`}
            tabIndex={-1} // <-- prevents focus
            // value={value}
            onChange={handdleUploadChange}
            accept={acceptedFiles ||  ""}
            required={required}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${name}-error` : undefined}
          />
          <input
            type="text"
            placeholder={placeholder || "No file choosen"}
            value={resume}
            readOnly
            className={`focus:outline-none ${inputClass || ""} mr-6 truncate`}
            onKeyDown={handleKeyDown}
            // className={
            //   "w-full rounded-md border bg-gray-1 border-gray-4 focus:outline-gray-2 px-4 py-2 pr-10 text-base"
            // }
          />
          <Upload
            className="absolute right-2 top-1/2 -translate-y-1/2 text-black-1 pointer-events-none"
            size={20}
          />
        </div>
      </div>
    </>
  );
}

export default UploadFileInput;
