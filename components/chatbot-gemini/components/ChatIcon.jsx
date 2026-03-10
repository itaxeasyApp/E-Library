
"use client";

import React from "react";

const ChatIcon = ({ onClick, isOpen }) => {
  return (
    <div
      className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg cursor-pointer transition-all duration-300 
      ${isOpen ? "bg-red-500" : "bg-indigo-600 hover:bg-indigo-700"}`}
      onClick={onClick}
      aria-label="Open chat"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="text-white"
        xmlns="http://www.w3.org/2000/svg"
      >
        {isOpen ? (
          /* Close Icon */
          <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        ) : (
          /* Chat Icon */
          <path d="M21 15a4 4 0 0 1-4 4H8l-5 4V5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>
        )}
      </svg>
    </div>
  );
};

export default ChatIcon;