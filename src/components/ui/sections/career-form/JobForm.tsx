import { careerFormAPI } from "@/lib/forms/api";
import FormV2 from "../../common/forms/v2/FormV2";
import { OBJECT, Option } from "@/types";
import { FormProviderV2 } from "../../common/forms/v2/FormProviderv2";
import { Mail } from "lucide-react";
import Link from "next/link";
import { API_Job_Listing } from "@/interfaces";
import { buildAcceptString, createFileValidator } from "@/utils/helpers";
import { useEffect, useState } from "react";
import { fetchJobList } from "@/lib/career/api";
// import { Field } from "../../common/forms/type";
import LoaderV6 from "../../common/loader/LoaderV6";
import { Field } from "../../common/forms/type";
import { EMAIL_MAX_LENGTH, NAME_MAX_LENGTH } from "@/utils/helpers";

type Props = {
  jobDetails: API_Job_Listing | null;
  jobs: Option[];
  roles: Option[];
  locations: Option[];
  departments: Option[];
};

const defaultInputStyle = {
  containerClass: "",
  inputClass:
    "w-full py-2 px-4 border rounded-md  bg-gray-1 border-gray-4 focus-within:outline-gray-2 text-base",
  labelClass: "block text-black-1 text-lg mb-1",
  showClearButton: false,
};

function JobSubmitForm(props: Props) {
  const { jobDetails: job, jobs, roles, locations, departments } = props;
  const [jobDetails, setJobDetails] = useState<API_Job_Listing | null>(job);
  const [formData, setFormData] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!formData.job) return;
    const jobId = Number(formData.job);
    fetchJobList({ CareerID: jobId })
      .then((res) => {
        if (res.statusCode === 200)
          setJobDetails(
            res.data.find(
              (job: API_Job_Listing) => Number(job.CareerID) === jobId
            )
          );
      })
      .catch((err) => console.log(err));
  }, [formData.job]);

  const fields = [
    {
      name: "fullName",
      label: "Name",
      placeholder: "Full Name",
      apiField: "name",
      type: "name",
      maxLength: NAME_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Full Name is required" : null,
      style: defaultInputStyle,
    },
    {
      name: "department",
      label: "Department",
      apiField: "department_id",
      type: "single-select-id",
      dropdown: departments,
      value: jobDetails ? jobDetails.job_department_id : "",
      required: true,
      style: defaultInputStyle,
    },
    {
      name: "phone",
      label: "Phone Number",
      placeholder: "Phone Number",
      apiField: "mobile",
      type: "phone",
      value: "",
      required: true,
      countryCodeRequired: true,
      customValidator: (value: string) =>
        value.trim() === "" ? "Mobile Number is required" : null,
      style: defaultInputStyle,
    },
    {
      name: "location",
      label: "Location",
      apiField: "location_id",
      type: "single-select-id",
      value: jobDetails ? jobDetails.location_id : "",
      dropdown: locations,
      required: true,
      style: defaultInputStyle,
    },
    {
      name: "email",
      label: "Email",
      placeholder: "Your Email",
      apiField: "email",
      type: "email",
      maxLength: EMAIL_MAX_LENGTH,
      value: "",
      required: true,
      customValidator: (value: string) =>
        !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
      style: defaultInputStyle,
    },
    {
      name: "resume",
      label: "Upload Resume",
      apiField: "ResumeFile",
      type: "upload",
      value: "",
      required: true,
      customValidator: createFileValidator(["pdf", "doc", "docx"], 5, "resume"),
      acceptedFiles: buildAcceptString(["pdf", "doc", "docx"]),
      style: defaultInputStyle,
    },
    {
      name: "job",
      label: "Job",
      apiField: "job_id",
      type: "single-select-id",
      dropdown: jobs,
      value: jobDetails ? jobDetails.CareerID : "",
      required: true,
      style: defaultInputStyle,
    },
    {
      name: "role",
      label: "Role",
      apiField: "role_id",
      type: "single-select-id",
      value: jobDetails ? jobDetails.job_role_id : "",
      dropdown: roles,
      required: true,
      style: defaultInputStyle,
    },
    {
      name: "request",
      label: "Message",
      placeholder: "Type here",
      apiField: "message",
      type: "textarea",
      value: "",
      required: true,
      style: {
        ...defaultInputStyle,
        containerClass: "col-span-full",
      },
    },
    {
      name: "captchaInput",
      label: "Please enter the captcha",
      placeholder: "Enter the captcha",
      apiField: "CaptchaInput",
      type: "captchaV2",
      captcha: "",
      value: "",
      required: true,
      customValidator: (v: string) =>
        v.trim() === "" ? "Captcha is required" : null,
      parentClass: `captcha-priceindex-subscription`,
      style: {
        ...defaultInputStyle,
        inputClass: `border-0`,
        containerClass: "tab-md:col-span-full",
      },
    },
  ];
  const [formFields, setFormFields] = useState<Field[]>(fields);

  useEffect(() => {
    if (jobDetails) {
      const updatedFields = fields.map((field) => {
        if (field.name === "department") {
          return {
            ...field,
            value: jobDetails.job_department_id,
            dropdown: departments,
          };
        }
        if (field.name === "location") {
          return {
            ...field,
            value: jobDetails.location_id,
            dropdown: locations,
          };
        }
        if (field.name === "role") {
          return { ...field, value: jobDetails.job_role_id, dropdown: roles };
        }
        if (field.name === "job") {
          return { ...field, value: jobDetails.CareerID, dropdown: jobs };
        }
        return { ...field, value: formData[field.name] };
      });
      setFormFields(updatedFields);
    } else {
      setFormFields(fields);
    }
  }, [jobDetails, jobs, roles, departments, locations]);

  const handleFormSubmit = async (body: OBJECT) => {
    // Create a FormData object to handle file uploads
    const formDataObject = new FormData();
    // Loop over each key-value pair in the body object
    for (const key in body) {
      formDataObject.append(key, body[key]);
    }

    await careerFormAPI(formDataObject);
  };

  return (
    <section className="xl:py-[40px] py-[20px] bg-gray-1 px-4 xl:px-0">
      <div className=" max-w-5xl mx-auto rounded-md shadow bg-white xl:px-0 md:px-4">
        <div className="p-4 md:p-5 w-full">
          {!!fields ? (
            <FormProviderV2
              isFieldsForceUpdate={true}
              getFormData={setFormData}
              fields={formFields}
              buttonText="Send Message"
              apiEndpoint="/api/submit" // Update with your actual API endpoint
              onSubmit={handleFormSubmit}
              isCountryDataNeeded={true} // Indicate that this field is a phone input
              style={{
                gridCols: 2, // Single column for mobile, can be changed dynamically
                gap: 4, // Gap between fields
                SubmitbuttonClass:
                  "w-full mt-4 py-3 mb-1 bg-purple-1 hover:bg-purple-2 text-white font-medium rounded text-center md:text-lg text-base transition shadow",
              }}
            >
              <FormV2 />
            </FormProviderV2>
          ) : (
            <div className="py-6 flex justify-center items-center">
              <LoaderV6 />
            </div>
          )}
        </div>
      </div>
      {/* reach us === */}
      <div className="reach-bg w-full mt-5 md:mt-10 py-8 md:py-12">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center px-3 gap-4 md:gap-8">
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white bg-opacity-30">
              <Mail size={26} className="text-purple-1" />
            </span>
            <span className="text-white text-lg md:text-xl font-medium select-none">
              Mail us at
            </span>
          </span>
          <Link
            href="mailto:careers@procurementresource.com"
            className="rounded-xl bg-white bg-opacity-90 px-6 py-4 text-purple-1 text-base md:text-lg font-medium break-all shadow transition hover:text-purple-2 text-center min-w-[240px]"
          >
            careers@procurementresource.com
          </Link>
        </div>
      </div>
    </section>
  );
}

export default JobSubmitForm;

//   useEffect(() => {
//     // if (!jobDetails) return;
//     // setFields((prev) => {
//     //   return prev.map((field) => {
//     //     if (field.type === "single-select-id") {
//     //       if (field.name === "department") {
//     //         return {
//     //           ...field,
//     //           value: jobDetails?jobDetails.job_department_id:"",
//     //         };
//     //       }
//     //     }
//     //     return field;
//     //   });
//     // });

//   const fields = [
//     {
//       name: "fullName",
//       label: "Name",
//       placeholder: "Full Name",
//       apiField: "name",
//       type: "text",
//       value: "",
//       required: true,
//       customValidator: (value: string) =>
//         value.trim() === "" ? "Full Name is required" : null,
//       style: defaultInputStyle,
//     },
//     {
//       name: "department",
//       label: "Department",
//       apiField: "department_id",
//       type: "single-select-id",
//       dropdown: departments,
//       value: jobDetails ? jobDetails.job_department_id : "",
//       required: true,
//       style: defaultInputStyle,
//     },
//     {
//       name: "phone",
//       label: "Phone Number",
//       placeholder: "Phone Number",
//       apiField: "mobile",
//       type: "phone",
//       value: "",
//       required: true,
//       countryCodeRequired: true,
//       customValidator: (value: string) =>
//         value.trim() === "" ? "Mobile Number is required" : null,
//       style: defaultInputStyle,
//     },
//     {
//       name: "location",
//       label: "Location",
//       apiField: "location_id",
//       type: "single-select-id",
//       value: jobDetails ? jobDetails.location_id : "",
//       dropdown: locations,
//       required: true,
//       style: defaultInputStyle,
//     },
//     {
//       name: "email",
//       label: "Email",
//       placeholder: "Your Email",
//       apiField: "email",
//       type: "email",
//       value: "",
//       required: true,
//       customValidator: (value: string) =>
//         !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : null,
//       style: defaultInputStyle,
//     },
//     {
//       name: "resume",
//       label: "Upload Resume",
//       apiField: "ResumeFile",
//       type: "upload",
//       value: "",
//       required: true,
//       customValidator: createFileValidator(["pdf", "doc", "docx"], 5, "resume"),
//       acceptedFiles: buildAcceptString(["pdf", "doc", "docx"]),
//       style: defaultInputStyle,
//     },
//     {
//       name: "role",
//       label: "Role",
//       apiField: "role_id",
//       type: "single-select-id",
//       value: jobDetails ? jobDetails.job_role_id : "",
//       dropdown: roles,
//       required: true,
//       style: defaultInputStyle,
//     },
//     {
//       name: "job",
//       label: "Job",
//       apiField: "job_id",
//       type: "single-select-id",
//       dropdown: jobs,
//       value: jobDetails ? jobDetails.CareerID : "",
//       required: true,
//       style: defaultInputStyle,
//     },
//     {
//       name: "request",
//       label: "Message",
//       placeholder: "Type here",
//       apiField: "message",
//       type: "textarea",
//       value: "",
//       required: true,
//       style: {
//         ...defaultInputStyle,
//         containerClass: "col-span-full",
//       },
//     },
//     {
//       name: "captchaInput",
//       label: "Please enter the Captcha",
//       placeholder: "Enter the captcha",
//       apiField: "CaptchaInput",
//       type: "captcha",
//       captcha: "",
//       value: "",
//       required: false,
//       customValidator: (v: string) =>
//         v.trim() === "" ? "Captcha is required" : null,
//       parentClass: `captcha-priceindex-subscription`,
//       style: {
//         ...defaultInputStyle,
//         inputClass: `border-0`,
//         containerClass: "tab-md:col-span-full",
//       },
//     },
//   ];
