"use client";
import Image from "next/image";
import React from "react";
import { FaFacebookF, FaGoogle } from "react-icons/fa";
import { FiLogIn } from "react-icons/fi";
import { motion } from "framer-motion";
import Dividering from "../Dividering";

const LoginDiv = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 100, filter: "blur(10px)" }} // ← تأثير الخروج
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ borderRadius: "20px", border: "1px solid #938465" }}
      className="absolute w-[20%] h-[63%] top-[150px] right-9 shadow-[0_0_60px_rgba(146,123,84,0.3)] p-6 z-50 flex flex-col items-center gap-6"
    >
      <div className="w-full felx items-center justify-center">
        <Image
          src="/assets/BCO.0db7762f-c5cc-4223-a1d4-2460c5779419.webp"
          alt="logo"
          width={200}
          height={200}
          style={{margin:"auto"}}
          loading="eager"
        />
        <Dividering />
      </div>
      {/* حقول الإدخال */}
      <div>
        <div className="w-full">
          {["Name", "Email", "Password"].map((placeholder, i) => (
            <input
              key={i}
              type={placeholder === "Password" ? "password" : "text"}
              placeholder={placeholder}
              className="w-full mb-3 px-4 py-2 rounded-md border border-[#ccc] dark:border-[#555] bg-white dark:bg-[#2a2a2a] text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#c2a76d] transition-all duration-200"
            />
          ))}
        </div>

        {/* زر الدخول */}
        <button
          style={{ cursor: "pointer" }}
          className="w-full bg-[#c2a76d] text-white py-2 rounded-md hover:bg-[#a88b5d] transition-all duration-200 mb-4 font-semibold flex items-center justify-center gap-2"
        >
          <FiLogIn size={18} />
          Login
        </button>
        <Dividering />
      </div>

      {/* أزرار الشبكات */}
      <div className="flex flex-col gap-2 w-full">
        <button
          style={{ cursor: "pointer" }}
          className="w-full bg-[#3b5998] text-white py-2 rounded-md hover:opacity-90 transition-all duration-200 font-medium flex items-center justify-center gap-2"
        >
          <FaFacebookF size={18} />
          Login with Facebook
        </button>
        <button
          style={{ cursor: "pointer" }}
          className="w-full bg-[#db4437] text-white py-2 rounded-md hover:opacity-90 transition-all duration-200 font-medium flex items-center justify-center gap-2"
        >
          <FaGoogle size={18} />
          Login with Google
        </button>
      </div>
    </motion.div>
  );
};

export default LoginDiv;
