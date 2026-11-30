import React, { useState } from 'react';
import { ChevronDown, Upload, Mail } from 'lucide-react';
import Btn from "../../common/Btn";

const SubmitForm = () => {
    const [resume, setResume] = useState('');

    return (
        <section className="xl:py-[40px] py-[20px] bg-gray-1 px-4 xl:px-0">
            {/* submit form == */}
            <div className="max-w-5xl mx-auto rounded-md shadow bg-white xl:px-0 md:px-4">
                <form className="p-4 md:p-5 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                        {/* Name */}
                        <div>
                            <label className="block text-black-1 text-lg mb-1">Name</label>
                            <input type="text" placeholder="Full Name" className="w-full py-2 px-4 border rounded-md  bg-gray-1 border-gray-4  focus:outline-gray-2 text-base" />
                        </div>
                        {/* Department */}
                        <div>
                            <label className="block text-black-1 text-lg mb-1">Department</label>
                            <div className="relative">
                                <select className="w-full appearance-none border rounded-md  bg-gray-1 border-gray-4  focus:outline-gray-2  px-4 py-2 pr-8 text-base  ">
                                    <option>Designer</option>
                                    <option>Developer</option>
                                    <option>Marketing</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-black-1 pointer-events-none" size={20} />
                            </div>
                        </div>
                        {/* Phone Number */}
                        <div>
                            <label className="block text-black-1 text-lg mb-1">Phone Number</label>
                            <div className="relative flex items-center">
                                <span className="absolute left-2 flex items-center h-full">
                                    <img src="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.4.6/flags/4x3/in.svg" alt="IN" className="w-6 h-4" />
                                    <ChevronDown className="ml-1 text-black-1" size={17} />
                                </span>
                                <input type="text" placeholder="Phone Number" className="pl-16 w-full border rounded-md  bg-gray-1 border-gray-4  focus:outline-gray-2 px-4 py-2 text-base" />
                            </div>
                        </div>
                        {/* Location */}
                        <div>
                            <label className="block text-black-1 text-lg mb-1">Location</label>
                            <div className="relative">
                                <input type="text" placeholder="Your Location" className="w-full px-4 py-2 text-base border rounded-md  bg-gray-1 border-gray-4  focus:outline-gray-2" />
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-black-1 pointer-events-none" size={20} />
                            </div>
                        </div>
                        {/* Email */}
                        <div>
                            <label className="block text-black-1 text-lg mb-1">Email</label>
                            <input type="email" placeholder="Your Email" className="w-full border rounded-md  bg-gray-1 border-gray-4  focus:outline-gray-2 px-4 py-2 text-base" />
                        </div>
                        {/* Upload Resume */}
                        <div>
                            <label className="block text-black-1 text-lg mb-1">Upload Resume</label>
                            <div className="relative flex items-center">
                                <input
                                    type="file"
                                    className="absolute left-0 top-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    onChange={e => setResume(e.target.files?.[0]?.name || '')}
                                />
                                <input
                                    type="text"
                                    placeholder="No file chosen"
                                    value={resume}
                                    readOnly
                                    className="w-full rounded-md border bg-gray-1 border-gray-4 focus:outline-gray-2 px-4 py-2 pr-10 text-base"
                                />
                                <Upload className="absolute right-2 top-1/2 -translate-y-1/2 text-black-1 pointer-events-none" size={20} />
                            </div>
                        </div>
                        {/* Role */}
                        <div>
                            <label className="block text-black-1 text-lg mb-1">Role</label>
                            <div className="relative">
                                <select className="w-full appearance-none rounded-md border bg-gray-1 border-gray-4  focus:outline-gray-2 px-4 py-2 pr-8 text-base ">
                                    <option>Designer</option>
                                    <option>Developer</option>
                                    <option>Manager</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-black-1 pointer-events-none" size={20} />
                            </div>
                        </div>
                        {/* Industry */}
                        <div>
                            <label className="block text-black-1 text-lg mb-1">Industry</label>
                            <div className="relative">
                                <select className="w-full appearance-none border rounded-md  bg-gray-1 border-gray-4  focus:outline-gray-2 px-4 py-2 pr-8 text-base ">
                                    <option>All</option>
                                    <option>Tech</option>
                                    <option>Finance</option>
                                    <option>Design</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-black-1 pointer-events-none" size={20} />
                            </div>
                        </div>
                    </div>
                    {/* Message */}
                    <div className="mt-3">
                        <label className="block text-black-1 text-lg mb-1">Message</label>
                        <textarea rows={3} placeholder="Mention Your required Product and region" className="w-full rounded-md border bg-gray-1 border-gray-4  focus:outline-gray-2 px-4 py-2  resize-none" />
                    </div>
                    {/* Submit Button */}
                    <Btn type="submit" pressScale={0.97} className="w-full mt-4 py-3 mb-1 bg-purple-1 hover:bg-purple-2 text-white font-medium rounded text-center md:text-lg text-base transition shadow">
                        Send Message
                    </Btn>
                </form>
            </div>

            {/* reach us === */}
            <div className="reach-bg w-full mt-5 md:mt-10 py-8 md:py-12">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center px-3 gap-4 md:gap-8">
                    <span className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white bg-opacity-30">
                            <Mail size={26} className="text-purple-1" />
                        </span>
                        <span className="text-white text-lg md:text-xl font-medium select-none">Mail us at</span>
                    </span>
                    <Btn
                        href="mailto:careers@procurementresource.com"
                        pressScale={0.98}
                        className="rounded-xl bg-white bg-opacity-90 px-6 py-4 text-purple-1 text-base md:text-lg font-medium break-all shadow transition hover:text-purple-2 text-center min-w-[240px]"
                    >
                        careers@procurementresource.com
                    </Btn>
                </div>
            </div>
        </section>
    );
};

export default SubmitForm;


