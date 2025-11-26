import React from 'react';

const PaymentFailed = () => {
    return (
       <section className=''>
            {/* Payment Failed section */}
            <div className="flex items-center stn-pad-x justify-center min-h-screen bg-red-50">
                <div className="text-center border border-gray-4 p-8 max-w-xl mx-auto bg-white shadow-xl rounded-lg">
                    <h1 className="md:text-4xl text-2xl font-semibold text-red-600 mb-4">Payment Failed</h1>
                    <p className="md:text-lg text-base text-black-2 mb-6">Unfortunately, your payment was not successful. Please try again.</p>
                    <div className="flex justify-center items-center">
                        <svg
                            className="w-24 h-24 text-red-600 error-icon"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {/* Error Circle */}
                            <circle
                                cx="12"
                                cy="12"
                                r="11"
                                stroke="red"
                                strokeWidth="1.3"
                                fill="none"
                                className="circle-error"
                            />
                            {/* Error X icon */}
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.2"
                                d="M6 18L18 6M6 6l12 12"
                                className="error-cross error-cross-small"
                            />
                        </svg>
                    </div>
                    <p className="md:text-lg text-base text-black-2 mt-4">Please check your payment method and try again.</p>
                    <button
                        onClick={() => window.location.href = "/"}
                        className="mt-8 px-6 py-3 text-white bg-red-600 rounded-lg hover:bg-red-700 transition duration-300"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PaymentFailed;
