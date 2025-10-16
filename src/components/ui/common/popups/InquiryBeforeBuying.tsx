import { Mail, MessageSquare, Send, ShoppingCart } from "lucide-react";

function InquiryBeforeBuying() {
  return (
    <>
      {/* =====poupup ==3  */}
      <div className="mx-auto max-w-md bg-gray-1 rounded-2xl shadow-lg px-6 py-8 flex flex-col items-center">
        {/* Top circle icon */}
        <div className="bg-[linear-gradient(135deg,_#AD46FF_0%,_#8E51FF_50%,_#615FFF_100%)] rounded-full w-12 h-12 flex items-center justify-center mb-4">
          <ShoppingCart className="text-white" size={26} />
        </div>
        {/* Heading */}
        <h2 className="text-lg md:text-2xl font-medium main-inter text-black-1 text-center mb-1">
          Inquiry Before Buying
        </h2>
        <p className="text-black-2 text-sm text-center md:mb-8 mb-6">
          Have questions before making a purchase? We&apos;re here to help you
          make the right decision
        </p>

        <form className="w-full flex flex-col gap-4">
          <div>
            <label
              htmlFor="email"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <Mail className="text-purple-1" size={16} />
              Business E-mail
            </label>
            <input
              type="email"
              id="email"
              required
              placeholder="your.email@company.com"
              className="w-full border border-gray-4 text-sm bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="request"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <MessageSquare className="text-purple-1" size={16} />
              Ask Specific Request
            </label>
            <textarea
              id="request"
              rows={4}
              required
              placeholder="What would you like to know about our products or services? Please include any specific requirements or questions..."
              className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
            />
          </div>
          <button
            type="submit"
            className="mt-1 py-3 rounded-md bg-[linear-gradient(135deg,_#AD46FF_0%,_#8E51FF_50%,_#615FFF_100%)] text-white font-normal flex items-center justify-center gap-2 text-base shadow shadow-purple-200 hover:from-[#4677d6] hover:to-[#9820fe] transition"
          >
            <Send size={18} />
            Send Request
          </button>
        </form>
      </div>
    </>
  );
}

export default InquiryBeforeBuying;
