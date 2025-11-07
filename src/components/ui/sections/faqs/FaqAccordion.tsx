'use client'
import React, { useState } from 'react'
import { HelpCircle, ChevronRight, ChevronDown, } from 'lucide-react'
import Link from 'next/link'

const faqData = [
    {
        id: 1,
        icon: ChevronRight,
        question: 'How do I find your office address ?',
        answer: 'For the address, please go to:',
        link: { text: 'Contact details', href: '/contact' }
    },
    {
        id: 2,
        icon: ChevronRight,
        question: 'How can I subscribe to your market updates and newsletters ?',
        answer: 'You can subscribe to our market updates and newsletters by visiting our subscription page and entering your email address. You will receive regular updates about market trends, industry insights, and exclusive content.'
    },
    {
        id: 3,
        icon: ChevronRight,
        question: 'How can I get a sample of your products/services ?',
        answer: 'To request a sample of our products or services, please contact our sales team through our website or email us directly. We will be happy to provide you with detailed information and samples based on your requirements.'
    },
    {
        id: 4,
        icon: ChevronRight,
        question: 'How do I contact Procurement Resource ?',
        answer: 'You can contact Procurement Resource through multiple channels: email, phone, or by filling out the contact form on our website. Our team is available to assist you with any inquiries you may have.'
    },
    {
        id: 5,
        icon: ChevronRight,
        question: 'How do you gather the information ?',
        answer: 'We gather information through comprehensive market research, industry reports, expert interviews, and data analysis from reliable sources. Our team ensures all information is verified and up-to-date before publication.'
    },
    {
        id: 6,
        icon: ChevronRight,
        question: 'How often do you update your Resource Centre?',
        answer: 'Our Resource Centre is updated regularly with new reports, market insights, and industry analysis. We strive to provide the most current information to help you make informed business decisions.'
    },
    {
        id: 7,
        icon: ChevronRight,
        question: 'How do I find out what coverage Procurement Resource offers on a commodity?',
        answer: 'You can explore our comprehensive coverage by visiting our commodity database or using the search function on our website. Each commodity page provides detailed information about our research scope and available reports.'
    }
];

const FaqAccordion = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="stn-pad-x bg-gray-1 py-6 md:py-12 space-y-4 md:space-y-8">
              
            <div className="heading-area text-center mx-auto">
                <div className="flex justify-center mb-6">
                    <div className="w-18 h-18 shadow-sm rounded-full faq-bg flex items-center justify-center">
                        <HelpCircle className="w-10 h-10 text-white" strokeWidth={2.5} />
                    </div>
                </div>
                <h2 className="stn-h2 font-medium text-black mb-4">
                    How can we help you?
                </h2>
                <p className="text-base md:text-lg text-black-2 leading-relaxed max-w-2xl mx-auto">
                    Find answers to commonly asked questions about our services, processes, and support.
                </p>
            </div>

            <div className="w-full accordion-area  mx-auto">
                <div className="space-y-3 md:space-y-4">
                    {faqData.map((faq, index) => {
                        const IconComponent = faq.icon;
                        const isOpen = openIndex === index;

                        return (
                            <div
                                key={faq.id}
                                className="bg-white rounded-lg border border-gray-4 overflow-hidden transition-all duration-300"
                            >
                                {/* Accordion Header */}
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="w-full flex items-center gap-3 md:gap-4 p-4 md:p-5 text-left  transition-colors duration-200"
                                >
                                    {/* Icon */}
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 rounded-full ind-bg flex items-center justify-center">
                                            <IconComponent className="w-5 h-5  text-purple-1" strokeWidth={2} />
                                        </div>
                                    </div>

                                    {/* Question */}
                                    <div className="flex-1 min-w-0 ">
                                        <h3 className="text-base md:text-lg font-medium main-inter text-purple-1 pr-2 ">
                                            {faq.question}
                                        </h3>
                                    </div>

                                    {/* Toggle Icon */}
                                    <div className="flex-shrink-0">
                                        <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                                            <ChevronDown className="w-5 h-5 md:w-6 md:h-6 text-black" strokeWidth={2} />
                                        </div>
                                    </div>
                                </button>

                                {/* Accordion Content with Smooth Animation */}
                                <div
                                    className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 '
                                        }`}
                                    style={{
                                        overflow: 'hidden',
                                    }}
                                >
                                    <div className="px-4 md:px-5 pb-4 md:pb-5  pt-0">
                                        <div className="pl-0 md:pl-16 ">
                                            <p className="text-sm border-t border-gray-4 md:text-base text-black-1 leading-relaxed pt-3 md:pt-5">
                                                {faq.answer}
                                                {faq.link && (
                                                    <>
                                                        {' '}
                                                        <Link
                                                            href={faq.link.href}
                                                            className="text-blue-1 font-medium"
                                                        >
                                                            {faq.link.text}
                                                        </Link>
                                                    </>
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="w-full faq-con-bg px-4  py-6 md:py-10 flex flex-col items-center justify-center text-center">
                {/* Heading */}
                <h3 className="text-lg md:text-xl  font-medium text-black main-inter mb-2">
                    Still have questions?
                </h3>
                {/* Subheading */}
                <p className="mb-4 text-base text-black-2 leading-relaxed">
                    Can't find the answer you're looking for? Please chat to our friendly team.
                </p>
                {/* CTA Button */}
                <Link href="/contact">
                    <button className="bg-purple-1 text-white text-base md:text-lg font-medium px-8 py-3 rounded-xl shadow-sm hover:bg-purple-2 transition-all duration-200">
                        Contact Us
                    </button>
                </Link>
            </div>

        </section>
    );
};

export default FaqAccordion;
