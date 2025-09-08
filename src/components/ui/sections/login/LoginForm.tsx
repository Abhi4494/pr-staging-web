"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, Eye, EyeOff } from "lucide-react";

const LoginForm: React.FC = () => {
    const [showPass, setShowPass] = useState(false);

    return (
        <section className="min-h-screen w-full bg-gray-1 new-login-form flex items-center justify-center px-4 md:px-10 lg:px-16">
            <div className="relative flex flex-col md:flex-row   rounded-2xl overflow-hidden w-full ">
                <div className="absolute top-6 right-6 z-20">
                    <Image
                        src="/PR-Logo.svg"
                        alt="Procurement Resource Logo"
                        width={130}
                        height={36}
                        priority
                        className="object-cover"
                    />
                </div>
                <div className="flex-1 left-new-bg-sec  p-8 md:p-10 lg:p-10 flex flex-col justify-center min-w-[290px]">
                    <header>
                        <h1 className="mb-2 main-inter text-lg font-normal">Welcome to</h1>
                        <h2 className="font-bold text-2xl md:text-3xl text-black-1 mb-4">Procurement Resource</h2>
                    </header>
                    <p className="text-black-2 text-justify md:text-lg text-base leading-relaxed mb-6">
                        In this era of globalisation and continuous economic changes, comprehensive market intelligence and research have become an important aspect of doing a business. Intense competition in all the industries has made the sourcing of various goods and services an important aspect of maintaining profitability and staying at the forefront of one’s industry
                    </p>
                    <address className="not-italic  flex items-center space-x-3 mb-3 md:mb-8">
                        <Phone size={18} className="text-black-2" />
                        <span className="text-black-2 md:text-lg text-base font-medium">+1 307 363 1045</span>
                    </address>
                    <address className="not-italic flex items-center space-x-3">
                        <Mail size={18} className="text-black-2" />
                        <span className="text-black-2 md:text-lg text-base font-medium">sales@procurementresource.com</span>
                    </address>
                </div>

                <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center z-10 min-w-[290px]">
                    <h2 className="md:text-4xl text-3xl font-semibold text-black-1 mb-8">Login</h2>
                    <form className="flex flex-col gap-6" aria-label="Login to Procurement Resource">
                        <div>
                            <label htmlFor="email" className="block text-black-1 mb-2 text-lg">Your email</label>
                            <input
                                id="email"
                                className="w-full rounded-xl bg-white px-5 py-3 text-base placeholder:text-black-1 focus:outline-none focus:ring-2 focus:ring-gray-2"
                                type="email"
                                placeholder="User XYZ"
                                required
                                autoComplete="username"
                            />
                        </div>
                        <div className="relative">
                            <label htmlFor="password" className="block text-black-1 mb-2 text-lg">Create new password</label>
                            <input
                                id="password"
                                className="w-full rounded-xl px-5 py-3  bg-white text-base placeholder:text-black-1 pr-10 focus:outline-none focus:ring-2 focus:ring-gray-2"
                                type={showPass ? "text" : "password"}
                                placeholder="*****"
                                required
                                autoComplete="new-password"
                            />
                            <button
                                type="button"
                                tabIndex={-1}
                                onClick={() => setShowPass((v) => !v)}
                                aria-label={showPass ? "Hide password" : "Show password"}
                                className="absolute right-3 top-12 text-gray-400"
                            >
                                {showPass ? <Eye size={22} className="h-5 w-5" /> : <EyeOff size={22} className="h-5 w-5" />}
                            </button>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-purple-1 text-white rounded-xl py-3 md:text-xl text-lg font-medium mt-2 hover:bg-purple-2 transition"
                        >
                            Login
                        </button>
                    </form>
                    <p className="mt-4 text-left text-black-2 md:text-lg text-base">
                        Don't have an account?{" "}
                        <Link href="/register" className="text-blue-1 font-medium md:text-lg text-base">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default LoginForm;
