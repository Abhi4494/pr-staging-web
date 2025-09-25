import React from 'react'
import Link from 'next/link';

const DataPrP = () => {
    return (
        <section className="stn-pad-x  md:py-[50px] py-[25px]">
            <div className="space-y-6 text-justify">
                <h2 className="text-xl md:text-2xl stn-h2 text-purple-1 font-normal">
                    Privacy Policy
                </h2>
                <p className="text-base text-black-1 leading-relaxed">
                    Procurement Resource respects your privacy rights and takes the utmost care in protecting the personal information you share with us while using the Website&nbsp;
                    <Link href="https://www.procurementresource.com">
                        <span className="text-purple-1 hover:underline cursor-pointer">
                            (procurementresource.com)
                        </span>
                    </Link>&nbsp;or availing its services. The Privacy Policy below outlines how Procurement Resource uses and protects your information.
                </p>

                <div>
                    <h3 className="md:text-3xl text-xl text-purple-1 mb-6">
                        What information does Procurement Resource collect?
                    </h3>

                    <div className="mb-6">
                        <span className="block font-semibold main-lora text-xl text-black-1 mb-1">
                            Anonymous information
                        </span>
                        <p className="text-base text-black-1 leading-relaxed">
                            Procurement Resource may monitor the sessions of the users to the website, however, no personal information will be collected during these sessions.
                        </p>
                    </div>

                    <div className="mb-6">
                        <span className="block font-semibold text-xl main-lora text-black-1 mb-1">
                            Personal information
                        </span>
                        <p className="text-base text-black-1 leading-relaxed">
                            Procurement Resource treats the personal information provided by the users as entirely confidential. Procurement Resource may use this information in order to verify the user&apos;s identity, to check their qualifications, or to follow up with transactions initiated on the Website. Procurement Resource may also send the user promotional emails regarding our service offerings and latest Industry Reports. The user may choose to receive such materials or withdraw their subscription at any time.
                        </p>
                    </div>
                </div>

                <div>
                    <h3 className="md:text-3xl text-xl text-purple-1 mb-6">
                        What is done with the information
                    </h3>

                    <div className="mb-6">
                        <span className="block font-semibold main-lora text-xl text-black-1 mb-1">
                            Anonymous information
                        </span>
                        <p className="text-base text-black-1 leading-relaxed">
                            Procurement Resource does not share the information collected anonymously with other companies for commercial purposes. This information is solely collected in order to facilitate the user experience on the website.
                        </p>
                    </div>

                    <div className="mb-6">
                        <span className="block font-semibold text-xl main-lora text-black-1 mb-1">
                            Personal information
                        </span>
                        <p className="text-base text-black-1 leading-relaxed">
                            Procurement Resource treats the personal information provided by the users as entirely confidential. Procurement Resource may use this information in order to verify the user&apos;s identity, to check their qualifications, or to follow up with transactions initiated on the Website. Procurement Resource may also send the user promotional emails regarding our service offerings and latest Industry Reports. The user may choose to receive such materials or withdraw their subscription at any time.
                        </p>
                    </div>
                </div>

                <div>
                    <h3 className="md:text-3xl text-xl text-purple-1 mb-2">
                        Information Safety
                    </h3>
                    <p className="text-base text-black-1 leading-relaxed mb-6">
                        Procurement Resource values the privacy of your information and follows generally accepted operational and technological safety measures so as to safeguard your data from misuse, alteration, damage or loss. In spite of these safety measures, however, we cannot guarantee the security of your personal information, and will not be liable for any breach of safety or loss of information.
                    </p>

                    <h3 className="md:text-3xl text-xl text-purple-1 mb-2">
                        Sharing, Disclosure and Legal Terms
                    </h3>
                    <p className="text-base text-black-1 leading-relaxed mb-2">
                        Procurement Resource may need to share your personal information with our employees or business partners in order to provide you with the required services. However, this shall not be done without first notifying you regarding the same.
                    </p>
                    <p className="text-base text-black-1 leading-relaxed mb-6">
                        Procurement Resource reserves the right to disclose your personal information without giving any prior notice, under certain circumstances, as applicable or required by law.
                    </p>

                    <h3 className="md:text-3xl text-xl text-purple-1 mb-2">
                        Links to Other Websites
                    </h3>
                    <p className="text-base text-black-1 leading-relaxed mb-6">
                        The Website may contain certain links which may redirect you to third-party websites. As these sites are not subject to our Privacy Policy, Procurement Resource recommends that you read their related policies and terms prior to using their services. The inclusion of the link does not imply our endorsement of the website or the content published on them.
                    </p>

                    <h3 className="md:text-3xl text-xl text-purple-1 mb-2">
                        Changes and Amendments
                    </h3>
                    <p className="text-base text-black-1 leading-relaxed">
                        Procurement Resource reserves the right to amend or change this Privacy Policy without any prior notice to you. The changes will be updated on this page and will be in immediate effect. In order to stay abreast with any changes or amendments, Procurement Resource urges you to review this page from time-to-time.
                    </p>
                </div>
            </div>
        </section>

    );
};

export default DataPrP;