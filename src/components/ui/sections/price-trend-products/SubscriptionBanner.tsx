const SubscriptionBanner = () => {
    return (
        <div className="w-full py-6 bg-gradient-to-l from-violet-800 to-slate-900 shadow-[1px_2px_8px_0px_rgba(218,218,218,0.25)] flex items-center justify-center flex-wrap  gap-4">
            <span className="text-white md:text-xl text-base">Not Subscribed ?</span>
            <button className="bg-purple-1 md:text-xl text-base rounded-lg text-white  px-4 py-4  flex items-center gap-2 capitalize">
                View Subscription Plan
                <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
        </div>
    );
};
export default SubscriptionBanner;