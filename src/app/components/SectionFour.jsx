/* eslint-disable react/jsx-key */
import React from "react";
import Image from "next/image";

const trip = [
  {
    id: 101,
    title: "Mystical Pyramids Tour",
    description:
      "Discover the secrets of the ancient pyramids and enjoy a guided journey through Giza’s wonders.",
    image: "/assets/Copilot_20251013_211242.webp",
    duration: "1 Day",
    price: "$55",
  },
  {
    id: 10,
    title: "Mystical Pyramids Tour",
    description:
      "Discover the secrets of the ancient pyramids and enjoy a guided journey through Giza’s wonders.",
    image: "/assets/Copilot_20251013_211242.webp",
    duration: "1 Day",
    price: "$55",
  },
  {
    id: 102,
    title: "Mystical Pyramids Tour",
    description:
      "Discover the secrets of the ancient pyramids and enjoy a guided journey through Giza’s wonders.",
    image: "/assets/Copilot_20251013_211242.webp",
    duration: "1 Day",
    price: "$55",
  },
  {
    id: 11,
    title: "Mystical Pyramids Tour",
    description:
      "Discover the secrets of the ancient pyramids and enjoy a guided journey through Giza’s wonders.",
    image: "/assets/Copilot_20251013_211242.webp",
    duration: "1 Day",
    price: "$55",
  },
  {
    id: 151,
    title: "Mystical Pyramids Tour",
    description:
      "Discover the secrets of the ancient pyramids and enjoy a guided journey through Giza’s wonders.",
    image: "/assets/Copilot_20251013_211242.webp",
    duration: "1 Day",
    price: "$55",
  },
];

const SectionFour = () => {
  return (
    <div className="container min-h-screen flex items-center justify-center p-6 m-auto flex-wrap gap-6">
      {trip.map((i) => (
        <div className="relative w-[32%] h-[420px] group overflow-hidden rounded-xl shadow-xl">
          {/* الصورة الخلفية */}
          <Image
            src={i.image}
            alt={i.title}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500 group-hover:scale-105"
          />

          {/* طبقة التعتيم عند الوقوف */}
          <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-50 transition duration-500"></div>

          {/* المحتوى النصي والزر */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-white">
            <h2 className="text-2xl font-bold mb-2">{i.title}</h2>
            <p className="text-sm mb-2">{i.description}</p>
            <div className="flex justify-between text-sm mb-4">
              <span>Duration: {i.duration}</span>
              <span>Price: {i.price}</span>
            </div>
            <button className="bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded transition">
              Book This Trip
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SectionFour;
