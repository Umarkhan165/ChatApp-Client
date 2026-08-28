import React from "react";

const Loading = () => {
  return (
    <div className="loader-container">
      <style>{`
        .loader-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          width: 100%;
        }

        .dotted-loader {
          width: 100px;
          height: 100px;
          border-width: 4px;
          border-color: #0075ff;
          border-style: solid solid dotted dotted;
          border-radius: 50%;
          position: relative;
          animation: rotate-right 2s linear infinite;
        }

        .dotted-loader::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          right: 0;
          bottom: 0;
          margin: auto;
          border-width: 4px;
          border-color: #009688;
          border-style: solid dotted solid dotted;
          border-radius: 50%;
          width: 60px;
          height: 60px;
          animation: rotate-left 1s linear infinite;
        }

        @keyframes rotate-right {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes rotate-left {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }
      `}</style>
      <div className="dotted-loader"></div>
    </div>
  );
};

export default Loading;