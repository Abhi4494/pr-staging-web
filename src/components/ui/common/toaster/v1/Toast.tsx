"use client";
import React from "react";
import { ToastContainer } from "react-toastify";

interface Props extends Partial<React.ComponentProps<typeof ToastContainer>> {
  type?: "Default" | "info" | "success" | "warning" | "error";
  message?: string;
}

export default function Toastify(props: Props) {
  return (
    <div>
      <ToastContainer {...props} />
    </div>
  );
}













//   const { position, autoClose, type, message, transition } = props;
{
  /* <button onClick={handleNotify}>Notify !</button> */
}

//   position?:
//     | "top-left"
//     | "top-right"
//     | "top-center"
//     | "bottom-left"
//     | "bottom-right"
//     | "bottom-center";
//   transition?: "bounce" | "slide" | "zoom" | "flip";
//   autoClose?: number | false;

//   const handleNotify = () => {
//     const msg = message ?? "This is a toast notification !";
//     switch (type) {
//       case "error":
//         toast.error(msg, {
//           icon: icon,
//           className:className,
//         });
//         break;
//       case "warning":
//         toast.warn(msg, {
//           icon: icon,
//           className:className,
//         });
//         break;
//       case "info":
//         toast.info(msg, {
//           icon: icon,
//           className:className,
//         });
//         break;
//       case "success":
//         toast.success(msg, {
//           icon: icon,
//           className:className,
//         });
//         break;
//       default:
//         toast(msg, {
//           icon: icon,
//           className:className,
//         });
//         break;
//     }
//   };
