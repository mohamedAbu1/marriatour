import React from "react";

const SectionDivider = ({ text = "𓂀 𓆣 𓉐 𓏏 𓂋" }) => {
  return (
    <div className="my-12 flex justify-center">
      <div className="w-[80%] flex items-center relative">
        {/* الخط الأيسر */}
        <div
          style={{ borderRadius: "10px" }}
          className="flex-grow border-t border-[3px] border-[#B8860B]"
        ></div>

        {/* النص الفرعوني */}
        <span
          style={{ color: "#FFD700", fontSize: "1.6rem" }}
          className="mx-4 font-semibold tracking-widest whitespace-nowrap flex items-center gap-2"
        >
          𓅃 ☥ 𓅃
        </span>

        {/* الخط الأيمن */}
        <div
          style={{ borderRadius: "10px" }}
          className="flex-grow border-t border-[3px] border-[#B8860B]"
        ></div>
      </div>
    </div>
  );
};

export default SectionDivider;
