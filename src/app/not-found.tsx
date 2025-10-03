"use client";

import ErrorSec from "./error-404/page";

function NotFound() {
  // const handleBack = () => {
  //   if (window.history.length > 1) {
  //     window.history.back();
  //   } else {
  //     window.location.href = "/"; // or use router.push('/')
  //   }
  // };
  return (
    <>
      <ErrorSec />
      {/*<section>
        <div className="h-[50vh] text-center flex flex-col items-center justify-center text-black bg-white dark:text-white dark:bg-black-2 m-0">
           <div className="">
            {false && (
              <h1 className="border-r border-r-black/30 dark:border-r-white/30 inline-block mr-5 pr-6 text-2xl font-medium align-top leading-[49px]">
                404
              </h1>
            )}
            <div className="inline-block">
              <h2 className="text-lg font-normal leading-[49px] m-0">
                {true
                  ? "This Page is in Progress!!! Come Back Later"
                  : "This page could not be found."}
              </h2>
              <button className="underline" onClick={handleBack}>
              Go Back
              </button>
              </div>
              </div> 
        </div>
      </section>*/}
    </>
  );
}

export default NotFound;
