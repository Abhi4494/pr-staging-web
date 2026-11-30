import React from 'react'
import Btn from '../../common/Btn'

const infoSections = [
    {
        label: 'Service Overview:',
        content:
            'Your transactions are governed by the terms effective at the time of purchase. Access to services may be limited or terminated at our discretion.',
    },
    {
        label: 'Intellectual Property:',
        content:
            'Our content is for personal, non-commercial use. Reproduction or distribution without permission is prohibited.',
    },
    {
        label: 'Usage and Licenses:',
        content:
            'We grant a non-exclusive, non-transferable license for internal use of our services and content. Resale or commercial exploitation is not allowed.',
    },
    {
        label: 'Orders and Refunds:',
        content:
            'Full payment is required upfront, and services commence typically within 24 hours. All purchases made through Procurement Resource are final. Due to the nature of our digital products, we do not allow cancellations or refunds once an order is processed. We may offer credits for future purchases in special cases.',
    },
    {
        label: 'Liability:',
        content:
            'Should the information in a report from Procurement Resource be found incomplete, absent, or divergent from the initial agreement between the company and the client, we encourage reaching out to our sales department. Our team will promptly address and rectify the issue.',
    }
];


const ReturnInfoBox = () => {
    return (
        <section className="stn-pad-x mb-0 md:py-10 py-6 space-y-4 text-justify md:space-y-6">
            <div className="w-full bg-white border border-gray-4 rounded-xl p-4 md:p-6  space-y-6">
                {infoSections.map((item, idx) => (
                    <div key={idx}>
                        <span className="block mb-1 text-purple-1 font-medium text-base md:text-lg">{item.label}</span>
                        <p className="block text-black-1 leading-relaxed  text-[15px] md:text-base">{item.content}</p>
                    </div>
                ))}
            </div>

            <div className="w-full faq-con-bg p-4 md:p-6 rounded-2xl">
                <div className="  text-black-2 text-base leading-relaxed space-y-5">
                    <div className="leading-relaxed">
                        <p>Your engagement with Procurement Resource, through purchasing reports or utilizing our website, signifies your acceptance of these terms.
                            We encourage a thorough review of these terms, as we reserve the right to amend them at our discretion without notice.</p>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
                        <span className="font-medium text-lg text-black">
                            In case of any queries contact
                        </span>
                        <Btn
                            href="mailto:sales@procurementresource.com"
                            pressScale={0.98}
                            className="text-purple-1 text-base hover:underline font-medium break-all"
                        >
                            sales@procurementresource.com
                        </Btn>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReturnInfoBox;

