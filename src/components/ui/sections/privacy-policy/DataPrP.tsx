import React from "react";
import Btn from "../../common/Btn";

const DataPrP = () => {
  return (
    <section className="stn-pad-x md:py-[50px] py-[25px]">
      <div className="space-y-6 text-justify">
        <h2 className="text-xl md:text-2xl stn-h2 text-purple-1 font-normal hidden">
          Privacy Policy
        </h2>
        {/* New Content Start */}
        <div>
          <h3 className="md:text-3xl text-xl text-purple-1 mb-6 hidden">
            Home / Privacy Policy
          </h3>

          <div className="mb-6">
            <p className="text-base text-black-1 leading-relaxed">
              Procurement Resource respects your privacy and takes all necessary
              steps to protect the personal information you share while using
              our website&nbsp;
              <Btn href="https://www.procurementresource.com" external pressScale={0.98}>
                <span className="text-purple-1 hover:underline cursor-pointer">
                  (procurementresource.com)
                </span>
              </Btn>
              &nbsp; or availing of our services. This Privacy Policy explains
              how we collect, use, and safeguard your information.
            </p>
          </div>
        </div>
        <div>
          <h3 className="md:text-3xl text-xl text-purple-1 mb-6">
            Information We Collect
          </h3>
          <div className="mb-6">
            <span className="block font-semibold text-xl main-lora text-black-1 mb-1">
              Anonymous Information
            </span>
            <p className="text-base text-black-1 leading-relaxed">
              We may monitor user sessions on our website, but{" "}
              <strong>no personal information is collected</strong> during these
              sessions.
            </p>
          </div>
          <div className="mb-6">
            <span className="block font-semibold text-xl main-lora text-black-1 mb-1">
              Personal information
            </span>
            <p className="text-base text-black-1 leading-relaxed">
              Any personal information you provide is treated as strictly
              confidential. We may use it to:
            </p>
            <ul className="list-disc pl-4 my-2 space-y-2">
              <li>Verify your identity</li>
              <li>Assess your qualifications</li>
              <li>Follow up on transactions initiated on the website</li>
            </ul>
            <p className="text-base text-black-1 leading-relaxed">
              We may also send promotional emails about our services or latest
              industry reports. You can <strong>opt in or unsubscribe</strong>{" "}
              from these communications at any time.
            </p>
          </div>
        </div>

        <div>
          <h3 className="md:text-3xl text-xl text-purple-1 mb-6">
            How We Use Your Information
          </h3>

          <div className="mb-6">
            <span className="block font-semibold main-lora text-xl text-black-1 mb-1">
              Anonymous information
            </span>
            <p className="text-base text-black-1 leading-relaxed">
              Data collected anonymously is{" "}
              <strong>
                not shared with third parties for commercial purposes
              </strong>
              . This information is solely collected to facilitate the user
              experience on the website.
            </p>
          </div>

          <div className="mb-6">
            <span className="block font-semibold text-xl main-lora text-black-1 mb-1">
              Personal information
            </span>
            <p className="text-base text-black-1 leading-relaxed">
              Your personal information is kept confidential and may be used to
              verify identity, assess qualifications, follow up on transactions,
              and send promotional emails. You can withdraw your subscription to
              such communications at any time.
            </p>
          </div>
        </div>

        <div>
          <h3 className="md:text-3xl text-xl text-purple-1 mb-2">
            Information Security
          </h3>
          <p className="text-base text-black-1 leading-relaxed mb-6">
            We follow{" "}
            <strong>
              industry-standard operational and technological safeguards
            </strong>
            to protect your data from misuse, alteration, damage, or loss.
            However, while we strive to keep your information secure, we{" "}
            <strong>cannot guarantee complete security</strong> and are not
            liable for any breach or loss.
          </p>

          <h3 className="md:text-3xl text-xl text-purple-1 mb-2">
            Sharing, Disclosure, and Legal Requirements
          </h3>
          <p className="text-base text-black-1 leading-relaxed mb-2">
            We may share your personal information with our employees or
            business partners to provide the services you request. This will
            generally be done <strong>with prior notice</strong>.
          </p>
          <p className="text-base text-black-1 leading-relaxed mb-6">
            In certain circumstances, we may disclose personal information{" "}
            <strong>without notice</strong> if required by law.
          </p>

          <h3 className="md:text-3xl text-xl text-purple-1 mb-2">
            Links to Other Websites
          </h3>
          <p className="text-base text-black-1 leading-relaxed mb-6">
            Our website may contain links to third-party websites. These sites
            are <strong>not governed by our Privacy Policy</strong>, and we
            recommend reviewing their privacy policies and terms before use. The
            presence of a link does <strong>not imply endorsement</strong> of
            the site or its content.
          </p>

          <h3 className="md:text-3xl text-xl text-purple-1 mb-2">
            Changes and Amendments
          </h3>
          <p className="text-base text-black-1 leading-relaxed">
            Procurement Resource reserves the right to amend or change this
            Privacy Policy without any prior notice to you. The changes will be
            updated on this page and will be in immediate effect. In order to
            stay abreast with any changes or amendments, Procurement Resource
            urges you to review this page from time-to-time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DataPrP;
