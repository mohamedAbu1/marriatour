"use client";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
// ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

const AppContext = createContext();
// ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

export const AppProvider = ({ children }) => {
  // ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [showLogin, setShowLogin] = useState(false); // ← حالة التحكم
  const loginRef = useRef(null); // ← مرجع للمكون
  const [showProfile, setShowProfile] = useState(false);
  // ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (loginRef.current && !loginRef.current.contains(event.target)) {
        setShowLogin(false);
      }
    };

    if (showLogin) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showLogin]);
  // ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
  useEffect(() => {
    if (theme) {
    }
  }, [theme]);
  // ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
  const temples = [
    {
      id: 1,
      name: "Karnak Temple",
      location: { top: 0.63, left: 0.56 },
      image: "/assets/2h-media-JAe2BHOCGeM-unsplash.webp",
      description: "Karnak Temple is one of the largest religious complexes ever built, located in Luxor, Egypt. Dedicated primarily to the god Amun-Ra, it features colossal columns, grand pylons, and sacred lakes spanning over 2,000 years of construction.",
      type: "temple",
    },
    {
      id: 2,
      name: "Abu Simbel Temple",
      location: { top: 0.85, left: 0.52 },
      image: "/assets/michael-starkie-jKbHZwXIVcg-unsplash.webp",
      description: "Abu Simbel Temple is a monumental rock-cut structure in southern Egypt, built by Pharaoh Ramses II. Famous for its colossal statues and solar alignment, it honors the gods Ra-Horakhty and Ptah and commemorates Ramses’ legacy.",
      type: "temple",
    },
    {
      id: 3,
      name: "Temple of Philae",
      location: { top: 0.81, left: 0.57 },
      image: "/assets/Temple_of_the_Elephants.webp",
      description: "The Temple of Philae is a stunning ancient sanctuary dedicated to the goddess Isis, located on Agilkia Island in Aswan. Renowned for its elegant columns and mythological reliefs, it was relocated to save it from flooding after the Aswan High Dam was built.",
      type: "temple",
    },
    {
      id: 4,
      name: "Temple of Dendera",
      location: { top: 0.55, left: 0.52 },
      image: "/assets/Copilot_20251026_191652.webp",
      description: "The Temple of Dendera is one of Egypt’s best-preserved ancient complexes, dedicated to the goddess Hathor. It features richly decorated ceilings, zodiac carvings, and Roman-era additions that reflect centuries of religious significance",
      type: "temple",
    },
    {
      id: 5,
      name: "Temple of Edfu",
      location: { top: 0.72, left: 0.57 },
      image: "/assets/Copilot_20251026_191039.webp",
      description: "The Temple of Edfu is one of the best-preserved ancient temples in Egypt, dedicated to the falcon god Horus. Built during the Ptolemaic period, it features towering pylons, detailed reliefs, and a grand courtyard symbolizing divine power and protection.",
      type: "temple",
    },
    {
      id: 6,
      name: "Kom Ombo Temple",
      location: { top: 0.75, left: 0.57 },
      image: "/assets/Copilot_20251026_191320.webp",
      description: "Kom Ombo Temple is a unique double temple in southern Egypt, dedicated to both the falcon god Horus and the crocodile god Sobek. Its symmetrical design features twin entrances, halls, and sanctuaries, reflecting the dual worship of two powerful deities.",
      type: "temple",
    },
    {
      id: 7,
      name: "Pyramids",
      location: { top: 0.25, left: 0.48 },
      image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
      description:
        "The Pyramids of Egypt are ancient monumental tombs built over 4,500 years ago, most famously at Giza, showcasing the architectural genius of the pharaohs and symbolizing Egypt’s rich cultural legacy.",
      type: "pyramid",
    },
    {
      id: 8,
      name: "Luxor Temple",
      location: { top: 0.58, left: 0.57 },
      image: "/assets/—Pngtree—egypt luxor temple view_15459371.webp",
      description: "Luxor Temple is a majestic ancient complex in the heart of modern Luxor, built primarily during the New Kingdom. Dedicated to the rejuvenation of kingship and the god Amun-Ra, it features grand colonnades, massive statues, and ceremonial avenues linking it to Karnak.",
      type: "temple",
    },
    {
      id: 9,
      name: "Hurghada",
      location: { top: 0.49, left: 0.61 },
      image: "/assets/bahaa-mourad-JQJ2MTtL_TU-unsplash.webp",
      description: "Hurghada is a vibrant Red Sea resort town in Egypt, known for its crystal-clear waters and coral reefs. It offers world-class diving, sandy beaches, and a lively nightlife scene, making it a top destination for relaxation and adventure.",
      type: "entertainment",
    },
    {
      id: 10,
      name: "Marsa Alam",
      location: { top: 0.66, left: 0.67 },
      image: "/assets/youhana-nassif-9BZVf-jEDwU-unsplash.webp",
      description: "Marsa Alam is a serene coastal town on Egypt’s Red Sea, known for its pristine beaches and vibrant marine life. It’s a paradise for divers and nature lovers, offering coral reefs, dolphin encounters, and untouched desert landscapes.",
      type: "entertainment",
    },
    {
      id: 11,
      name: "Sharm El Sheikh",
      location: { top: 0.42, left: 0.66 },
      image: "/assets/mohamed-elnaggar-th__BHn4Bu0-unsplash.webp",
      description: "Sharm El Sheikh is a world-renowned resort city on Egypt’s Sinai Peninsula, famous for its crystal-clear waters and coral reefs. It offers luxury resorts, vibrant nightlife, and exceptional diving spots like Ras Mohammed National Park.",
      type: "entertainment",
    },
    {
      id: 12,
      name: "Qaitbay Citadel",
      location: { top: 0.12, left: 0.44 },
      image: "/assets/Copilot_20251013_211242.webp",
      description: "Sharm El Sheikh is a world-renowned resort city on Egypt’s Sinai Peninsula, famous for its crystal-clear waters and coral reefs. It offers luxury resorts, vibrant nightlife, and exceptional diving spots like Ras Mohammed National Park.",
      type: "fort",
    },
  ];

  // ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

  return (
    <AppContext.Provider
      value={{
        theme,
        showProfile,
        setShowProfile,
        showLogin,
        setShowLogin,
        loginRef,
        temples,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
