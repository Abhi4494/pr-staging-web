import React from 'react'
import { Send, Mail, Sparkles, MessageSquare, ChartColumn, UserRound, CircleHelp, ShoppingCart } from 'lucide-react';

const PoupupOne = () => {
  return (
    <section className="stn-pad-x py-[25px] md:py-[50px] xl:flex-row flex-col flex wrap justify-between gap-4 space-y-4">

      {/* =====poupup ==1  */}
      <div className="mx-auto max-w-md bg-gray-1 rounded-2xl shadow-lg px-6 py-8 flex flex-col items-center">
        {/* Top circle icon */}
        <div className="bg-[linear-gradient(135deg,_#2B7FFF_0%,_#9810FA_100%)] rounded-full w-12 h-12 flex items-center justify-center mb-4">
          <Sparkles className="text-white" size={26} />
        </div>
        {/* Heading */}
        <h2 className="text-lg md:text-2xl font-medium main-inter text-black-1 text-center mb-1">
          Request Customisation
        </h2>
        <p className="text-black-2 text-sm text-center md:mb-8 mb-6">
          Tell us about your specific needs and we&apos;ll get back to you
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
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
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
              placeholder="Describe your customization needs in detail..."
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
            />
          </div>
          <button
            type="submit"
            className="mt-1 py-3 rounded-md bg-[linear-gradient(90deg,_#2B7FFF_0%,_#9810FA_100%)] text-white font-normal flex items-center justify-center gap-2 text-base shadow shadow-purple-200 hover:from-[#4677d6] hover:to-[#9820fe] transition"
          >
            <Send size={18} />
            Send Request
          </button>
        </form>
      </div>

      {/* =====poupup ==2  */}
      <div className="mx-auto max-w-md bg-gray-1 rounded-2xl shadow-lg px-6 py-8 flex flex-col items-center">
        {/* Top circle icon */}
        <div className="bg-[linear-gradient(135deg,_#615FFF_0%,_#AD46FF_50%,_#F6339A_100%)] rounded-full w-12 h-12 flex items-center justify-center mb-4">
          <ChartColumn className="text-white" size={26} />
        </div>
        {/* Heading */}
        <h2 className="text-lg md:text-2xl font-medium main-inter text-black-1 text-center mb-1">
          Ask Our Analyst
        </h2>
        <p className="text-black-2 text-sm text-center md:mb-8 mb-6">
          Get expert insights and personalized recommendations from our data analysts
        </p>

        <form className="w-full flex flex-col gap-4">
          <div>
            <label
              htmlFor="email"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <UserRound className="text-purple-1" size={16} />
              Full Name
            </label>
            <input
              type="email"
              id="email"
              required
              placeholder="Enter your full name.."
              className="w-full border text-sm border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
            />
          </div>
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
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="request"
              className="flex items-center gap-2 text-sm font-medium text-black-1 mb-1"
            >
              <CircleHelp className="text-purple-1" size={16} />
              Ask Your Question
            </label>
            <textarea
              id="request"
              rows={4}
              required
              placeholder="What insights or analysis would you like our team to provide? Please be as specific as possible..."
              className="w-full text-sm border border-gray-4 bg-gray-50 rounded-md px-4 py-2 focus:border-gray-2 focus:ring-1 focus:ring-gray-1 outline-none transition placeholder:text-sm"
            />
          </div>
          <button
            type="submit"
            className="mt-1 py-3 rounded-md bg-[linear-gradient(135deg,_#615FFF_0%,_#AD46FF_50%,_#F6339A_100%)] text-white font-normal flex items-center justify-center gap-2 text-base shadow shadow-purple-200 hover:from-[#4677d6] hover:to-[#9820fe] transition"
          >
            <Send size={18} />
            Send Request
          </button>
        </form>
      </div>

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
         Have questions before making a purchase? We&apos;re here to help you make the right decision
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

    </section>
  );
};

export default PoupupOne;