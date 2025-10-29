/* eslint-disable react/jsx-no-duplicate-props */
"use client";
import Header from "@/components/Header/Header";
import FormHome from "./FormHome";
import MideaIcons from "@/components/MideaIcons";
import LoginDiv from "@/components/LoginDiv/LoginDiv";
import { AnimatePresence } from "framer-motion";
import { FaUserCircle } from "react-icons/fa";
import { useAppContext } from "@/context/AppContext";
import PharaonicBackground from "@/components/PharaonicBackground";
// ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
const HeroHome = () => {
  const { setShowProfile,showLogin,setShowLogin,loginRef,theme  } = useAppContext();
// ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

  return (
    <>
      <section style={{   }} className="h-screen flex flex-col items-center text-black dark:text-white relative">

        <Header onSignInClick={() => setShowLogin(true)} />
        <FormHome />

        {/* أيقونات السوشيال ميديا */}
        <MideaIcons />
        <AnimatePresence>
          {showLogin && (
            <div ref={loginRef}>
              <LoginDiv />
            </div>
          )}
        </AnimatePresence>
      </section>
      <button
        onClick={() => setShowProfile(true)}
        style={{cursor:"pointer"}}
        className="fixed top-5 left-5 z-50 bg-yellow-600 text-white p-3 rounded-full shadow-lg hover:scale-105 transition"
      >
        <FaUserCircle size={24} />
      </button>
    </>
  );
};

export default HeroHome;
