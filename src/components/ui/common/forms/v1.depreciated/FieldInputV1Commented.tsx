// // import usePhoneInput from "@/hooks/usePhoneInput";
// import React from "react";
// import PhoneNumberInput from "./PhoneNumberInput";

// type FieldInputProps = {
//   id: string;
//   name: string;
//   value: string;
//   type: string;
//   placeholder?: string;
//   required?: boolean;
//   pattern?: string;
//   error?: string;
//   onChange?: (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
//     countryCode?: string
//   ) => void;
//   className?: string;
//   row?: number;
// };

// const FieldInput: React.FC<FieldInputProps> = ({
//   id,
//   name,
//   value,
//   type,
//   placeholder="",
//   required,
//   pattern,
//   error,
//   onChange,
//   className,
//   row = 4,
//   // isPhoneInput = false, // Check if it's a phone input field
// }) => {
//   const isTextArea = type === "textarea";
//   const isPhoneInput = type === "phone";

//   // Handle the change for both input and textarea
//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
//     countryCode: string = ""
//   ) => {
//     onChange?.(e, countryCode); // Pass the event up to the parent component
//   };

//   if (isTextArea) {
//     return (
//       <textarea
//         id={id}
//         name={name}
//         value={value}
//         placeholder={placeholder}
//         onChange={handleChange}
//         required={required}
//         aria-invalid={error ? "true" : "false"}
//         aria-describedby={error ? `${name}-error` : undefined}
//         rows={row} // Adjust the rows as needed
//         className={className}
//       />
//     );
//   }
//   if (isPhoneInput) {
//     return (
//       <PhoneNumberInput
//         inputContainerclass={className}
//         inputClass={"w-full"}
//         placeholder={placeholder}
//         id={id}
//         name={name}
//         value={value}
//         onChange={handleChange}
//         required={required}
//         pattern={pattern}
//         error={error}
//       />
//     );
//   }

//   return (
//     <input
//       id={name}
//       name={name}
//       type={type}
//       value={value}
//       placeholder={placeholder}
//       onChange={handleChange}
//       required={required}
//       pattern={pattern}
//       aria-invalid={error ? "true" : "false"}
//       aria-describedby={error ? `${name}-error` : undefined}
//       className={className}
//     />
//   );
// };

// export default FieldInput;
