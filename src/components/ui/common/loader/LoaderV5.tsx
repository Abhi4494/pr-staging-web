import React from "react";
import "./loading.css";

type Props = {
  width?: string;
  height?: string;
  border?: string;
  borderRadius?: string;
  borderTop?: string;
  borderColor?: string;
  borderTopColor?: string;
  animation?: string;
  className?: string;
};

const CustomLoader = (props: Props) => {
  const {
    width = "50px",
    height = "50px",
    border = "5px solid #f3f3f3",
    borderRadius = "50%",
    borderTop = "5px solid blue",
    borderColor = "#f3f3f3",
    borderTopColor = "blue",
    animation = "spin 1s linear infinite",
    className = "p-2",
  } = props;

  const loaderStyle = {
    width,
    height,
    border,
    borderRadius,
    borderTop,
    borderColor,
    borderTopColor,
    animation,
  };

  return (
    <>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      <div className={`${className}`} style={loaderStyle}></div>
    </>
  );
};

export default CustomLoader;

// import React from 'react';

// const CustomLoader = () => {
//   return (
//     <>
//       {/* Adding @keyframes directly within a <style> tag */}
//       <style>
//         {`
//           @keyframes spin {
//             0% { transform: rotate(0deg); }
//             100% { transform: rotate(360deg); }
//           }

//           .loader {
//             width: 50px;
//             height: 50px;
//             border: 5px solid #f3f3f3;
//             border-top: 5px solid blue;
//             border-radius: 50%;
//             animation: spin 1s linear infinite;
//           }
//         `}
//       </style>

//       <div className="loader"></div>
//     </>
//   );
// };

// export default CustomLoader;
