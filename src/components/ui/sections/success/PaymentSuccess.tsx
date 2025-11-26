import React from 'react';

const PaymentSuccess = () => {
    return (
        <section className='stn-x'>
            <div className="flex  stn-pad-x items-center justify-center min-h-screen bg-green-50">
                <div className="text-center border border-gray-4 p-8 max-w-xl mx-auto bg-white shadow-xl rounded-lg">
                    <h1 className="md:text-4xl text-2xl font-semibold text-green-600 mb-4">Thank You for Ordering!</h1>
                    <p className="md:text-lg text-base text-black-2 mb-6">Your order has been successfully placed. We appreciate your business!</p>
                    <div className="flex justify-center items-center">
                        <svg
                            className="w-24 h-24 text-green-700 checkmark-circle"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {/* Circle around the checkmark */}
                            <circle
                                cx="12"
                                cy="12"
                                r="11"
                                stroke="green"
                                strokeWidth="1.2"
                                fill="none"
                                className="circle-animation"
                            />
                            {/* Checkmark */}
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.3"
                                d="M5 13l4 4L19 7"
                                className="checkmark-animation checkmark-small"
                            />
                        </svg>
                    </div>
                    <p className="md:text-lg text-base text-black-2 mt-4">We will send you an email confirmation soon.</p>
                    <button
                        onClick={() => window.location.href = "/"}
                        className="mt-8 px-6 py-3 text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-300"
                    >
                        Return to Home
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PaymentSuccess;
