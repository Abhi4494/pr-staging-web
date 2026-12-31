import { X } from "lucide-react";
import FieldInputV2 from "./fieldInputV2";
import { useFormContextV2 } from "./FormProviderv2";
import Btn from "../../Btn";

type Props = {
  clearBtn?: boolean;
  showApiError?: boolean;
};

const FormV2: React.FC = (props: Props) => {
  const { clearBtn = false, showApiError = false } = props;

  const {
    handleSubmit,
    style,
    fields,
    formData,
    setFormData,
    validationErrors,
    loading,
    error,
    showClearButton,
    clearForm: handleClearForm,
    handleChange,
    buttonText,
    additionalData,
  } = useFormContextV2() || {};

  const {
    gridCols,
    gap,
    submitErrorClass,
    SubmitbuttonClass,
    defaultGridClass = "",
  } = style || {
    gridCols: 1,
    gap: 4,
    submitErrorClass: "",
    SubmitbuttonClass: "",
  };

  // 2026-12-24: OPT-IN `additionalData.idPrefix`. Input ids / label `for` default to the bare field name, so two forms on one page (the v6 hero form
  // + the bottom "Request Callback" form) shared ids and a click on a bottom-form label focused the FIRST match = the hero field (scroll-jump).
  // A caller that renders a 2nd copy of a form sets a prefix; `name` (payload / Freshworks scrape) is untouched. No prefix -> ids unchanged.
  const idPrefix = typeof additionalData?.idPrefix === "string" ? additionalData.idPrefix : "";
  const fid = (n: string) => (idPrefix ? `${idPrefix}${n}` : n);

  const displayClearBtn = showClearButton && clearBtn;
  const displayApiErrors = showApiError && error;

  if (fields && fields.length > 0) {
    return (
      <>
        <form
          id={
            (additionalData?.formId as string)
              ? `${additionalData?.formId as string}-v2`
              : ""
          }
          data-fw-form={additionalData?.fw as boolean}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div
            className={`${
              defaultGridClass ||
              `grid grid-cols-1 md:grid-cols-${gridCols} gap-${gap}`
            }`}
          >
            {fields.map((field) => {
              // Hidden fields (type: "hidden") skip ALL wrapper chrome —
              // no <div>, no <label>, no clear button, no error message slot.
              // We just emit the bare <input type="hidden" /> directly into
              // the grid; browser default `display: none` keeps it from
              // occupying a grid cell, so the visible layout is unaffected.
              // Mirrors the existing one-off cf_lead_source / cf_query_type
              // hidden inputs further down — this just routes the same idea
              // through the framework's field abstraction so callers can
              // declare hidden values in the `fields` array like any other.
              if (field.type === "hidden") {
                return (
                  <FieldInputV2
                    key={field.name}
                    id={fid(field.name)}
                    name={field.name}
                    type="hidden"
                    value={formData[field.name] ?? ""}
                  />
                );
              }
              const {
                containerClass,
                inputClass,
                labelClass,
                errorClass,
                colSpan,
                placeholderClass,
                showClearButton = true,
              } = field.style || {};
              // `showField: false` keeps the field component mounted (so its
              // own effects/context-syncs keep firing — e.g. CountryInputV2's
              // useEffect that mirrors selectedCountryData into formData) but
              // hides the wrapping container via `display: none`. Validators
              // also skip the field (see FormProviderV2.validate). Forces the
              // hidden class to win over any author-supplied containerClass.
              const hideContainer = field.showField === false;
              return (
                <div
                  key={field.name}
                  className={`${colSpan || ""} flex flex-col relative ${
                    hideContainer
                      ? "hidden"
                      : containerClass || "tab-sm:col-span-full"
                  }`}
                >
                  {/* W3C: a `showField: false` field renders an inner
                      <input type="hidden">; a <label for> pointing at a hidden
                      input is invalid (and the wrapper is display:none anyway),
                      so the label is skipped for hidden fields. */}
                  {!hideContainer && (
                    <label
                      htmlFor={fid(field.name)}
                      className={` ${labelClass || "text-gray-700"}`}
                    >
                      {field.label}
                      {field.required && (
                        <span className="text-red-500">*</span>
                      )}{" "}
                      {/* Indicating required fields */}
                    </label>
                  )}
                  <div
                    // ref={field.countryCodeRequired ? inputRef : null}
                    className="relative"
                  >
                    <FieldInputV2
                      id={fid(field.name)}
                      name={field.name}
                      type={field.type}
                      dropdown={field.dropdown}
                      acceptedFiles={field.acceptedFiles}
                      value={formData[field.name]}
                      placeholder={
                        hideContainer ? undefined : field.placeholder || ""
                      }
                      onChange={handleChange}
                      required={field.required}
                      pattern={field.pattern}
                      maxLength={field.maxLength}
                      // W3C: type="hidden" inputs must not carry placeholder /
                      // aria-* attributes, so they are dropped for hidden fields.
                      aria-invalid={
                        hideContainer
                          ? undefined
                          : validationErrors[field.name]
                            ? "true"
                            : "false"
                      }
                      aria-describedby={
                        !hideContainer && validationErrors[field.name]
                          ? `${fid(field.name)}-error`
                          : undefined
                      }
                      parentClass={field.parentClass}
                      // Pass-through for `single-select-id` dropdowns only. `hideSelectOption`
                      // removes the "Select" reset row; `neutralTheme` swaps the blue hover/
                      // selected colors for neutral gray (to match country / phone dropdowns).
                      hideSelectOption={field.hideSelectOption}
                      neutralTheme={field.neutralTheme}
                      // Pass-through for the `showField: false` pattern. The
                      // wrapper-div hide above takes care of visual hiding;
                      // forwarding the flag lets input components (currently
                      // CountryInputV2) ALSO swap their inner <input> to
                      // type="hidden" for autofill / focus safety.
                      showField={field.showField}
                      className={` px-4 py-2 ${
                        validationErrors[field.name] ? "border-red-500" : ""
                      } ${
                        inputClass ||
                        "mt-1 border rounded-md focus:outline-none focus:ring-2"
                      } ${placeholderClass || ""}`}
                      row={field.row}
                    />
                    {formData[field.name] && showClearButton && (
                      <Btn
                        type="button"
                        tabIndex={-1}
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, [field.name]: "" }))
                        }
                        pressScale={0.9}
                        className="absolute top-2 right-1 border border-[#4b5ece] rounded-full transition-all hover:scale-105"
                        aria-label="Clear input"
                      >
                        <X color="#4b5ece" size={11} />
                      </Btn>
                    )}
                  </div>
                  {validationErrors[field.name] && (
                    <p className={`text-red-500 text-sm ${errorClass || ""}`}>
                      {validationErrors[field.name]}
                    </p>
                  )}
                </div>
              );
            })}
            <input
              type="hidden"
              id="cf_lead_source"
              name="cf_lead_source"
              value="PR"
            ></input>
            {(additionalData?.queryType as string) && (
              <input
                type="hidden"
                id="cf_query_type"
                name="cf_query_type"
                value={additionalData?.queryType as string}
              ></input>
            )}
            {(additionalData?.hiddenField as boolean) && (
              <input
                type="hidden"
                name={(additionalData?.name as string) || "cf_report_name"}
                id={(additionalData?.name as string) || "cf_report_name"}
                value={additionalData?.resourceName as string}
              />
            )}
            {(additionalData?.hiddenField as boolean) && (
              <input
                type="hidden"
                name={
                  (additionalData?.category as string) || "cf_report_segment"
                }
                id={(additionalData?.category as string) || "cf_report_segment"}
                value={additionalData?.resourceCategory as string}
              />
            )}
            {(additionalData?.title as string) && (
              <input
                type="hidden"
                name={(additionalData?.cf_title as string) || "cf_title"}
                id={(additionalData?.cf_title as string) || "cf_title"}
                value={additionalData?.title as string}
              />
            )}
          </div>
          {displayApiErrors && (
            <div className={`text-red-500 text-sm ${submitErrorClass}`}>
              {error}
            </div>
          )}
          <div className="flex gap-2 mt-2">
            <Btn
              type="submit"
              disabled={loading}
              pressScale={0.97}
              className={`w-full py-2 px-4 ${loading ? "animate-pulse cursor-not-allowed pointer-events-none" : ""} ${
                SubmitbuttonClass ||
                "bg-blue-600 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              } disabled:bg-gray-400`}
            >
              {loading ? "Submitting..." : buttonText}
            </Btn>
            {/* Conditionally render "Clear Form" button after successful form submission */}
            {displayClearBtn && (
              <Btn
                type="button"
                onClick={handleClearForm}
                pressScale={0.97}
                className="w-full py-2 px-4 bg-gray-400 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Clear Form
              </Btn>
            )}
          </div>
        </form>
      </>
    );
  }
};

export default FormV2;
