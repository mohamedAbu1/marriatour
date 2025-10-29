/* eslint-disable react/jsx-no-duplicate-props */
"use client";
import PharaonicBackground from "@/components/PharaonicBackground";
import { useAppContext } from "@/context/AppContext";
import UserProfileDrawer from "@/components/UserProfileDrawer";
import HeroHome from "./components/HeroHome";
import SectionTwo from "./components/SectionTwo";
import SectionThree from "./components/SectionThree";
import SectionFour from "./components/SectionFour";
import Footer from "@/components/Footer";
import SectionDivider from "./components/SectionDivider";
// ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
function App() {
  const { theme, showProfile, setShowProfile } = useAppContext();
  // ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

  return (
    <main
      className="w-full h-auto relative overflow-x-hidden z-1"
      style={{
        backgroundColor: theme === "dark" ? "#181a1b" : "#f8f8f8",
        backgroundImage:
          theme === "dark"
            ? "repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(210, 180, 140, 0.08) 40px,rgba(210, 180, 140, 0.08) 80px)"
            : "repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(194,167,109,0.05) 40px, rgba(194,167,109,0.05) 80px)",
      }}
    >
      <PharaonicBackground />

      {/* محتوى الصفحة */}
      <HeroHome />
      <SectionDivider />

      {/* محتوى الصفحة الثانيه */}
      <SectionTwo />
      <SectionDivider />

      <SectionThree />
      <SectionDivider />

      <SectionFour />

      <Footer />
      <UserProfileDrawer
        open={showProfile}
        onClose={() => setShowProfile(false)}
      />
    </main>
  );
}

export default App;
