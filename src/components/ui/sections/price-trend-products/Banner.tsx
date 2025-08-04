'use client';
import React from 'react'
import BreadCrumb, { BreadCrumbs } from "../../common/BreadCrumbs";

 const Banner = () => {
    return (
        <section className="mb-0">
            <div className="stn-pad-x pr-gradient-1 py-[25px]">
                <div>
                    <h1 className="stn-h1 text-white">Product</h1>
                    <BreadCrumbs>
                        <BreadCrumb
                            name="Home"
                            classes="text-gray-2/100"
                            href="/"
                            separator={<span className={`mx-1 text-gray-2`}>/</span>}
                        />
                          <BreadCrumb   classes="text-gray-2/100" href={"/"} name="Resource Center" />
                        <BreadCrumb name="Industrial Products Covered" isCurrent={true} />
                    </BreadCrumbs>
                </div>
            </div>
        </section>
    );
};

export default Banner;