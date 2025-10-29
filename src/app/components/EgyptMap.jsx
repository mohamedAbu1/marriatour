/* eslint-disable @next/next/no-img-element */
import { useAppContext } from "@/context/AppContext";
import { Button } from "@mui/material";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { useScreenSize } from "../../hooks/screenSize";
import { GiEgyptianTemple } from "react-icons/gi";
import { MdCelebration } from "react-icons/md";
import { GiGreatPyramid } from "react-icons/gi";
import { FaFortAwesome } from "react-icons/fa6";
const EgyptMap = () => {
  const { temples } = useAppContext();
  const { width2 } = useScreenSize();

  const [selectedTemple, setSelectedTemple] = useState(temples[11]);
  const [hoveredTemple, setHoveredTemple] = useState(null);
  const [hoverAnimation, setHoverAnimation] = useState("fade-in");
  const [clickAnimation, setClickAnimation] = useState("fade-in");

  const imageRef = useRef(null);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () => {
      if (imageRef.current) {
        setImageSize({
          width: imageRef.current.offsetWidth,
          height: imageRef.current.offsetHeight,
        });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const getIconComponent = (type) => {
    switch (type) {
      case "temple":
        return GiEgyptianTemple;
      case "pyramid":
        return GiGreatPyramid;
      case "entertainment":
        return MdCelebration;
      case "fort":
        return FaFortAwesome;
      default:
        return GiEgyptianTemple;
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="relative w-full max-w-[1200px] h-auto">
        <img
          ref={imageRef}
          src="/assets/BCO.d8c7b445-267f-45e9-a389-c6e76c52d8c5.webp"
          alt="خريطة مصر"
          className="w-full h-full object-cover opacity-80"
        />

        {temples.map((temple) => {
          const topPx = temple.location.top * imageSize.height;
          const leftPx = temple.location.left * imageSize.width;

          const isHovered = hoveredTemple?.id === temple.id;
          const isSelected = selectedTemple?.id === temple.id;

          const Icon = getIconComponent(temple.type);

          return (
            <Icon
              key={temple.id}
              className="absolute w-6 h-6 transition ease-in hover:scale-150"
              style={{
                top: `${topPx}px`,
                left: `${leftPx}px`,
                cursor: "pointer",
                color: isHovered || isSelected ? "#B8860B" : "#FFD700",
              }}
              onMouseEnter={() => {
                setHoverAnimation("fade-in");
                setHoveredTemple({ ...temple, topPx, leftPx });
              }}
              onMouseLeave={() => {
                setHoverAnimation("fade-out");
                setTimeout(() => setHoveredTemple(null), 400);
              }}
              onClick={() => {
                setSelectedTemple(temple);
                setClickAnimation("fade-in");
              }}
            />
          );
        })}

        {hoveredTemple && (
          <>
            <div
              className={`absolute z-10 bg-opacity-80 text-white rounded-lg w-[280px] shadow-xl transition-all duration-300 ease-out animate-${hoverAnimation}`}
              style={{
                top: `${hoveredTemple.topPx - 20}px`,
                left: `${hoveredTemple.leftPx - 300}px`,
              }}
            >
              <div className="absolute right-[-10px] top-[14%] transform -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-l-8 border-transparent border-l-yellow-400" />
              <h3 className="text-lg font-bold mb-2">{hoveredTemple.name}</h3>
              <Image
                src={hoveredTemple.image}
                width={150}
                height={150}
                alt={hoveredTemple.name}
                loading="eager"
                className="w-full h-40 object-cover rounded-xl"
              />
            </div>

            {width2 <= 1024 && (
              <div className="absolute bottom-4 left-4 bg-opacity-70 text-white p-2 rounded">
                <p>عرض خاص للجوال</p>
              </div>
            )}
          </>
        )}
      </div>

      {selectedTemple && (
        <div
          style={{ border: "1px solid #938465" }}
          className={`absolute right-[10%] top-[50%] transform -translate-y-1/2 bg-opacity-80 text-white p-4 rounded-[40px] w-[22%] h-auto flex flex-col justify-between shadow-xl transition-all duration-300 ease-out animate-${clickAnimation}`}
        >
          <div>
            <Image
              src="/assets/BCO.0db7762f-c5cc-4223-a1d4-2460c5779419.png"
              alt="logo"
              width={250}
              height={250}
              style={{ margin: "auto" }}
              loading="eager"
            />
          </div>
          <div>
            <h1 className="text-lg text-gray-300 font-bold mb-2 uppercase">
              {selectedTemple.name}
            </h1>
            <Image
              src={selectedTemple.image}
              alt={selectedTemple.name}
              width={550}
              height={500}
              style={{ backgroundSize: "cover", borderRadius: "20px" }}
              className="pb-2"
            />
            <p className="text-sm pb-2 capitalize text-gray-400">
              {selectedTemple.description}
            </p>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              marginTop: "auto",
            }}
          >
            <Button variant="outlined">Trips</Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => {
                setClickAnimation("fade-out");
                setTimeout(() => setSelectedTemple(null), 300);
              }}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EgyptMap;
