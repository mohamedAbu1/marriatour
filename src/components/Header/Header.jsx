/* eslint-disable jsx-a11y/alt-text */
import React from "react";
import ThemeToggle from "./ThemeToggle";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";

const Header = ({ onSignInClick }) => {
  const { theme } = useAppContext();

  return (
    <header className="container flex justify-between items-center px-6 py-4 ">
      <Image
        style={{ cursor: "pointer" }}
        src="/assets/BCO.0db7762f-c5cc-4223-a1d4-2460c5779419.webp"
        alt="logo"
        width={200}
        height={200}
        loading="eager"
      />
      <nav className="flex gap-9 text-[17px] items-center text-[#fff] dark:text-[#938465] dark:font-bold">
        <a href="#" className="hover:underline">
          Home
        </a>
        <a href="#" className="hover:underline">
          Trips
        </a>
        <a href="#" className="hover:underline">
          About Us
        </a>
        <a href="#" className="hover:underline">
          Contact Us
        </a>
        <a href="#" className="hover:underline">
          Admin
        </a>
        <button
          style={{ cursor: "pointer" }}
          onClick={onSignInClick}
          className="border px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          Sign in
        </button>
        <ThemeToggle />
      </nav>
    </header>
  );
};

export default Header;
