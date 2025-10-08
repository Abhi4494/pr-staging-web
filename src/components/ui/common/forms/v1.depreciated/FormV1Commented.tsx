// // components/Form.tsx
// import { X } from "lucide-react";
// import React, { useState } from "react";
// import FieldInput from "./FieldInput";
// // import usePhoneInput from "@/hooks/usePhoneInput";
// import { OBJECT } from "@/types";
// // import useCountryData from "@/hooks/useCountryData";
// // import useCounntryData from "@/hooks/useCountryData";

// type Field = {
//   name: string;
//   label: string;
//   apiField: string;
//   type: string;
//   value: string;
//   placeholder?: string;
//   required?: boolean;
//   pattern?: string; // For pattern validation (e.g., for email, password)
//   customValidator?: (value: string) => string | null; // Custom validation function
//   row?: number;
//   countryCodeRequired?: boolean;
//   style?: {
//     containerClass?: string;
//     inputClass?: string;
//     labelClass?: string;
//     errorClass?: string;
//     colSpan?: number;
//     placeholderClass?: string;
//     showClearButton?: boolean;
//   };
// };

// interface FormProps {
//   fields: Field[];
//   buttonText: string;
//   apiEndpoint: string;
//   // onSubmit?:  (body: OBJECT) => void; // Callback for success
//   onSubmit?: (body: OBJECT) => Promise<unknown>; // Callback for success
//   isCountryCodeNeeded?: boolean;
//   style?: {
//     gridCols?: number;
//     gap?: number;
//     submitErrorClass?: string;
//     SubmitbuttonClass?: string;
//   };
// }

// const Form: React.FC<FormProps> = ({
//   fields,
//   buttonText,
//   // isCountryCodeNeeded = false,
//   //   apiEndpoint,
//   onSubmit,
//   style = { gridCols: 1, gap: 4, submitErrorClass: "", SubmitbuttonClass: "" },
// }) => {
//   const [countryCode, setCountryCode] = useState<string>("");
//   const [formData, setFormData] = useState<Record<string, string>>(
//     fields.reduce(
//       (acc, field) => ({ ...acc, [field.name]: field.value }),
//       {} as Record<string, string>
//     )
//   );
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [validationErrors, setValidationErrors] = useState<
//     Record<string, string>
//   >({});
//   const [showClearButton, setShowClearButton] = useState(false); // Show "Clear Form" button after submission

//   // Handle input changes
//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
//     code: string = ""
//   ) => {
//     console.log(e);
//     const { name, value } = e.target;
//     const field = fields.find((f) => f.name === name);
//     if (field?.type === "phone") {
//       setCountryCode(code);
//       // For phone input, ensure only numeric characters are allowed
//       // const validPhoneNumber = value.replace(/[^0-9]/g, ""); // Remove any non-numeric characters
//       setFormData((prev) => ({ ...prev, [name]: value }));
//     }
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Validate fields
//   const validate = () => {
//     const errors: Record<string, string> = {};

//     fields.forEach((field) => {
//       const value = formData[field.name];

//       // Check if required field is filled
//       if (field.required && !value.trim()) {
//         errors[field.name] = `${field.label} is required`;
//       }

//       // Check for custom validation function
//       if (field.customValidator) {
//         const error = field.customValidator(value);
//         if (error) {
//           errors[field.name] = error;
//         }
//       }

//       // Check for pattern match (e.g., email, password regex)
//       if (field.pattern && value && !new RegExp(field.pattern).test(value)) {
//         errors[field.name] = `${field.label} is not valid`;
//       }
//     });

//     setValidationErrors(errors);
//     return Object.keys(errors).length === 0; // Returns true if no errors
//   };

//   // Handle form submission
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     // Run validation before submitting
//     if (!validate()) {
//       return;
//     }

//     const apiBody = fields.reduce((acc, field) => {
//       if (field.countryCodeRequired && field.type === "phone") {
//         return {
//           ...acc,
//           [field.apiField]: countryCode + " " + formData[field.name],
//         };
//       } else {
//         return { ...acc, [field.apiField]: formData[field.name] };
//       }
//     }, {});

//     setLoading(true);
//     setError(null);

//     try {
//       if (onSubmit) {
//         await onSubmit(apiBody);
//         alert("Form submitted successfully!");
//       }
//       //   setIsSubmitted(true); // Set form submission status
//       setShowClearButton(true); // Show the "Clear Form" button
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle form clearing
//   const handleClearForm = () => {
//     setFormData(
//       fields.reduce((acc, field) => ({ ...acc, [field.name]: field.value }), {})
//     );
//     setShowClearButton(false); // Hide the "Clear Form" button after clearing
//   };

//   const { gridCols, gap, submitErrorClass, SubmitbuttonClass } = style;
//   return (
//     <form onSubmit={handleSubmit} className="space-y-4">
//       <div className={`grid grid-cols-${gridCols} gap-${gap}`}>
//         {fields.map((field) => {
//           const {
//             containerClass,
//             inputClass,
//             labelClass,
//             errorClass,
//             colSpan,
//             placeholderClass,
//             showClearButton = true,
//           } = field.style || {};
//           return (
//             <div
//               key={field.name}
//               className={`${colSpan || ""} flex flex-col relative ${
//                 containerClass || "tab-sm:col-span-full"
//               }`}
//             >
//               <label
//                 htmlFor={field.name}
//                 className={` ${labelClass || "text-gray-700"}`}
//               >
//                 {field.label}
//                 {field.required && <span className="text-red-500">*</span>}{" "}
//                 {/* Indicating required fields */}
//               </label>
//               <div
//                 // ref={field.countryCodeRequired ? inputRef : null}
//                 className="relative"
//               >
//                 <FieldInput
//                   id={field.name}
//                   name={field.name}
//                   type={field.type}
//                   value={formData[field.name]}
//                   placeholder={field.placeholder || ""}
//                   onChange={handleChange}
//                   required={field.required}
//                   pattern={field.pattern}
//                   aria-invalid={validationErrors[field.name] ? "true" : "false"}
//                   aria-describedby={
//                     validationErrors[field.name]
//                       ? `${field.name}-error`
//                       : undefined
//                   }
//                   className={` px-4 py-2 ${
//                     validationErrors[field.name] ? "border-red-500" : ""
//                   } ${
//                     inputClass ||
//                     "mt-1 border rounded-md focus:outline-none focus:ring-2"
//                   } ${placeholderClass || ""}`}
//                   row={field.row}
//                   // isPhoneInput={}
//                 />
//                 {formData[field.name] && showClearButton && (
//                   <button
//                     type="button"
//                     tabIndex={-1}
//                     onClick={() =>
//                       setFormData((prev) => ({ ...prev, [field.name]: "" }))
//                     }
//                     className="absolute top-2 right-1 border border-[#4b5ece] rounded-full transition-all hover:scale-105"
//                     aria-label="Clear input"
//                   >
//                     <X color="#4b5ece" size={11} />
//                   </button>
//                 )}
//               </div>
//               {validationErrors[field.name] && (
//                 <p className={`text-red-500 text-sm ${errorClass || ""}`}>
//                   {validationErrors[field.name]}
//                 </p>
//               )}
//             </div>
//           );
//         })}
//       </div>
//       {error && (
//         <div className={`text-red-500 text-sm ${submitErrorClass}`}>
//           {error}
//         </div>
//       )}
//       <div className="flex gap-2 mt-2">
//         <button
//           type="submit"
//           disabled={loading}
//           className={`w-full py-2 px-4 ${loading ? "animate-pulse" : ""} ${
//             SubmitbuttonClass ||
//             "bg-blue-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           } disabled:bg-gray-400`}
//         >
//           {loading ? "Submitting..." : buttonText}
//         </button>
//         {/* Conditionally render "Clear Form" button after successful form submission */}
//         {showClearButton && (
//           <button
//             type="button"
//             onClick={handleClearForm}
//             className="w-full py-2 px-4 bg-gray-400 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
//           >
//             Clear Form
//           </button>
//         )}
//       </div>
//     </form>
//   );
// };

// export default Form;

// //   const response = await fetch(apiEndpoint, {
// //     method: "POST",
// //     headers: {
// //       "Content-Type": "application/json",
// //     },
// //     body: JSON.stringify(formData),
// //   });

// //   if (!response.ok) {
// //     throw new Error("Something went wrong");
// //   }
// //   // Optionally clear the form on success
// //   setFormData(
// //     fields.reduce(
// //       (acc, field) => ({ ...acc, [field.name]: field.value }),
// //       {}
// //     )
// //   );

// {
//   /* <input
//       id={field.name}
//       name={field.name}
//       type={field.type}
//       value={formData[field.name]}
//       onChange={handleChange}
//       required={field.required}
//       pattern={field.pattern}
//       aria-invalid={validationErrors[field.name] ? "true" : "false"}
//       aria-describedby={
//         validationErrors[field.name]
//           ? `${field.name}-error`
//           : undefined
//       }
//       className={`w-full px-4 py-2 mt-1 border rounded-md focus:outline-none focus:ring-2 ${
//         validationErrors[field.name]
//           ? "border-red-500"
//           : "border-gray-300"
//       } ${inputClass || ""} ${placeholderClass || ""}`}
//     /> */
// }

// //       if (
// //   err &&
// //   err instanceof Error &&
// //   err.message ===
// //     "Name, Email,Country,Mobile Number,Job Title,Specific and ReportId Request are required"
// // ) {
// //   setError(
// //     "Name, Email, Country, Mobile Number, Job Title and Specific Request are required"
// //   );
// // } else
