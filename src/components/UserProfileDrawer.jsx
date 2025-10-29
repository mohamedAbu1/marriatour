/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import { FaUserCircle } from "react-icons/fa";

export default function UserProfileDrawer({ open, onClose }) {
  const drawerRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        onClose(); // إغلاق عند الضغط خارج الديف
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, onClose]);
  return (
    <div
      ref={drawerRef}
      className={`fixed top-0 left-0 h-full w-72 bg-[#00000075] text-white p-6 shadow-lg z-40 transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex flex-col items-center">
        <img
          src="/images/user.jpg"
          alt="User"
          className="w-24 h-24 rounded-full border-4 border-yellow-600 mb-4"
        />
        <h2 className="text-xl font-bold">Mohamed SolDelNilo</h2>
        <p className="text-sm text-gray-300">mohamed@example.com</p>

        <div className="mt-6 w-full">
          <button className="w-full bg-yellow-600 py-2 rounded mb-2">
            Edit Profile
          </button>
          <button className="w-full bg-red-600 py-2 rounded">Logout</button>
        </div>
      </div>
    </div>
  );
}
