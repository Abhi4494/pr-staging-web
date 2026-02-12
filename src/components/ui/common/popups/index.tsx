import React from "react";
import RequestCustomisation from "./RequestCustomisation";
import { SetState } from "@/types";
import AskOurAnalyst from "./AskOurAnalyst";
import { X } from "lucide-react";
import InquiryBeforeBuying from "./InquiryBeforeBuying";
import { useOutsideClickV2 } from "@/hooks/useOutsideClickV2";

type Props = {
  popUpName: string;
  isOpen: boolean;
  setIsOpen: SetState<boolean>;
  apiEndPoint?: string;
  productId?: string;
  reportId?: string;
};

const PopUpList = [
  {
    id: 1,
    popUpName: "request-customisation",
  },
  {
    id: 2,
    popUpName: "ask-an-analyst",
  },
  {
    id: 3,
    popUpName: "inquiry-before-buying",
  },
];

function RenderPopUp({
  popUpName,
  isOpen,
  setIsOpen,
  apiEndPoint,
  productId,
  reportId,
}: Props) {
  const popupContainerRef = React.useRef<HTMLDivElement | null>(null);

  // Effect to manage overflow and scroll-gutter
  React.useEffect(() => {
    if (isOpen) {
      // Prevent scrolling and apply scroll-gutter for stable scrollbar space
      document.body.style.overflow = "hidden";
      document.body.style.scrollbarGutter = "stable"; // Apply scroll-gutter dynamically
    } else {
      // Re-enable scrolling when popup is closed
      document.body.style.overflow = "";
      document.body.style.scrollbarGutter = ""; // Reset scroll-gutter to default
    }

    // Cleanup effect on component unmount or popup close
    return () => {
      document.body.style.overflow = "";
      document.body.style.scrollbarGutter = "";
    };
  }, [isOpen]);

  function handleClose() {
    setIsOpen(false);
  }

  const isValidPopUp = PopUpList.some((popUp) => popUp.popUpName === popUpName);
  
  useOutsideClickV2(popupContainerRef, handleClose);
  
  if (popUpName === "") {
    return <></>;
  }


  return (
    <>
      {isOpen && isValidPopUp && (
        <div className="fixed z-99 top-0 left-0 w-full h-full bg-black/70 flex items-center justify-center">
          <div
            ref={popupContainerRef}
            className="m-4 absolute h-[500px] overflow-y-auto scrollbar-hide rounded-2xl shadow-lg"
          >
            <button
              className="absolute  bg-white right-1 top-1 border border-purple-1 rounded-full hover:scale-105"
              onClick={handleClose} // Close popup when overlay is clicked
            >
              <X color="var(--color-purple-1)" />
            </button>
            <>
              {popUpName === "request-customisation" && (
                <>
                  <RequestCustomisation
                    apiEndPoint={apiEndPoint}
                    ProductId={productId}
                    ReportId={reportId}
                    closeForm={handleClose}
                  />
                </>
              )}
              {popUpName === "ask-an-analyst" && (
                <>
                  <AskOurAnalyst
                    apiEndPoint={apiEndPoint}
                    ProductId={productId}
                    ReportId={reportId}
                    closeForm={handleClose}
                  />
                </>
              )}
              {popUpName === "inquiry-before-buying" && (
                <>
                  <InquiryBeforeBuying
                    apiEndPoint={apiEndPoint}
                    ProductId={productId}
                    ReportId={reportId}
                    closeForm={handleClose}
                  />
                </>
              )}
            </>
          </div>
        </div>
      )}
    </>
  );
}

export default RenderPopUp;
