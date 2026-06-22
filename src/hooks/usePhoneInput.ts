import { useEffect, useRef, useState } from "react";
import intlTelInput from "intl-tel-input"; // Import the intl-tel-input library
import "intl-tel-input/build/css/intlTelInput.css"; // Import the CSS for the library

// interface UsePhoneInputReturn {
//   inputRef: React.RefObject<HTMLInputElement>;
//   countryCode: string;
//   setCountryCode: React.Dispatch<React.SetStateAction<string>>;
// }

const usePhoneInput = (isNeeded = true) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [countryCode, setCountryCode] = useState<string>("");

  useEffect(() => {
    if (!isNeeded) return; // If phone input is not needed, skip initialization
    const inputEl = inputRef.current;
    // Check if inputRef is available and the intlTelInput function exists
    if (inputEl) {
      // Initialize the intlTelInput plugin
      const iti = intlTelInput(inputEl, {
        initialCountry: "auto",
        geoIpLookup: function (callback) {
          // Was a direct browser call to ipapi.co — blocked by CORS (ipapi's
          // free tier omits Access-Control-Allow-Origin for our origin). Now
          // routed through our same-origin /api/geo proxy (Vercel geo header →
          // ipapi server-to-server fallback). See src/app/api/geo/route.ts.
          // fetch("https://ipapi.co/json/", {
          //   headers: { Accept: "application/json" },
          // })
          fetch("/api/geo", {
            headers: { Accept: "application/json" },
          })
            .then((resp) => resp.json())
            .then((resp) => {
              const countryCode = resp?.country || "us";
              callback(countryCode);
            })
            .catch(() => {
              callback("us");
            });
        },
        separateDialCode: true, // Ensure the dial code is separated
        nationalMode: false, // Ensures the country code is always present
        // utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js", // Uncomment if you want the utils script
      });

      // Set the initial country code based on the selected country
      setCountryCode(iti.getSelectedCountryData().dialCodePlus);

      // Event listener to track country code changes
      inputEl.addEventListener("countrychange", function () {
        const selectedCountryData = iti.getSelectedCountryData();
        setCountryCode(selectedCountryData.dialCodePlus); // Add '+' sign
      });

      const allCountryData = intlTelInput.getCountryData();  

      const handleInput = () => {
        // const value = inputEl.value;
        // iti.setNumber("1232");
        if(false) console.log(allCountryData, "input value");
        // // Sync the value manually with the component state (this ensures React control)
        // if (inputEl) {
        //   inputEl.value = iti.getNumber(); // Ensure the formatted number is displayed
        // }
      };
      inputEl.addEventListener("input", handleInput);
      // Cleanup: Destroy the intlTelInput instance when the component unmounts
      return () => {
        if (inputEl) {
          iti.destroy();
        }
      };
    }
  }, []);
  if (isNeeded) {
    return { inputRef, countryCode, setCountryCode };
  } else {
    return { inputRef: null, countryCode: "", setCountryCode: () => {} };
  }
};

export default usePhoneInput;

//   // Handle input changes for syncing with React state
