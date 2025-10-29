import Image from "next/image";
import React from "react";

const trips = [
  {
    id: 1,
    type: "Pyramids Tour",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
  {
    id: 2,
    type: "Nile Felucca Ride",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
  {
    id: 3,
    type: "Spice Market Walk",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
  {
    id: 4,
    type: "Pyramids Tour",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
  {
    id: 5,
    type: "Nile Felucca Ride",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
  {
    id: 6,
    type: "Spice Market Walk",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
  {
    id: 7,
    type: "Pyramids Tour",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
  {
    id: 8,
    type: "Nile Felucca Ride",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
  {
    id: 9,
    type: "Spice Market Walk",
    image: "/assets/—Pngtree—the statue of sphinx in_15550987.webp",
  },
];

const SectionThree = () => {
  return (
    <div className="container min-h-screen py-10 px-4 m-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Explore Our Trips</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.map((trip) => (
          <div
            key={trip.id}
            style={{ height: "350px", borderRadius:"20px"}}
            className="relative shadow-md rounded-lg bg-amber-700"
          >
            <Image
              src={trip.image}
              alt={trip.type}
              fill
              style={{borderRadius:"20px"}}
              className="w-full h-48 object-cover"
            />
            <div className="absolute bottom-0 left-0 p-4">
              <h3 className="text-xl font-semibold mb-2">{trip.type}</h3>
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionThree;
