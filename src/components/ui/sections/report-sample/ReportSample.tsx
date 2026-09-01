"use client";

import { useState } from "react";
import Btn from "../../common/Btn";
// import { ActiveTabContext } from "./ReportOverview";

type Props = {
  className?: string;
  // tab: number;
};

function ReportSample({ className }: Props) {
  // const { activeTab } = useContext(ActiveTabContext);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    company: "",
    country: "",
    customization: "",
    request: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your submission logic here
  };

  return (
    // activeTab === tab && (
    true && (
      <>
        <div className={`${className}`}>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-black-2 mb-1">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
                />
              </div>
              <div>
                <label className="block text-black-2 mb-1">
                  Business E-mail
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
                />
              </div>
              <div>
                <label className="block text-black-2 mb-1">Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
                />
              </div>
              <div>
                <label className="block text-black-2 mb-1">Company Name</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
                />
              </div>
              <div>
                <label className="block text-black-2 mb-1">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
                />
              </div>
              <div>
                <label className="block text-black-2 mb-1">
                  Additional Customization (Report Region)
                </label>
                <input
                  type="text"
                  name="customization"
                  value={formData.customization}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-black-2 mb-1">
                Any Specific Request
              </label>
              <textarea
                name="request"
                value={formData.request}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 rounded-lg bg-gray-1 border border-gray-4 focus:outline-none focus:ring-1"
              ></textarea>
            </div>

            <Btn
              type="submit"
              pressScale={0.97}
              className="mt-6 w-full bg-purple-3 text-white py-3 rounded hover:bg-purple-43 transition"
            >
              Send Message
            </Btn>
          </form>
        </div>
      </>
    )
  );
}

export default ReportSample;
