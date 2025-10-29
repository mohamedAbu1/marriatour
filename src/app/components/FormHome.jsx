"use client"
import React from "react";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import Image from "next/image";
import SearchIcon from "@mui/icons-material/Search";
import { IconButton, TextField, Button, InputAdornment } from "@mui/material";
import { useRef } from "react";
import { useAppContext } from "@/context/AppContext";
// ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

const FormHome = () => {
  const inputRef = useRef();
  const inputRef2 = useRef();
  // ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
  const { theme } = useAppContext();

  const goldInputStyle = {
    "& .MuiOutlinedInput-root": {
      color: "#c2a76d", // لون النص داخل الانبوت
      "& fieldset": {
        borderColor: "#c2a76d", // لون الإطار
      },
      "&:hover fieldset": {
        borderColor: "#d4b16a", // عند الـ hover
      },
      "&.Mui-focused fieldset": {
        borderColor: "#e0c88f", // عند التركيز
      },
    },
    "& .MuiInputLabel-root": {
      color: "#c2a76d", // لون الليبل
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#e0c88f", // لون الليبل عند التركيز
    },
  };
  // ? $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

  return (
    <>
      {/* صورة نفرتيتي */}
      <div className="relative mb-0 z-10">
        <Image
          src={
            theme === "dark"
              ? "/assets/BCO.10a8897a-b214-4de2-a095-d1513badcc52.webp"
              : "/assets/BCO.86fa5893-5568-42cd-a0cb-6adee3e365b9.webp"
          }
          width={1200}
          height={1200}
          loading="eager"
          alt="Nefertiti"
          className="w-[500px] h-auto object-contain drop-shadow-2xl"
        />
      </div>

      {/* نموذج الحجز */}
      <div className="max-w-5xl mx-auto p-6 rounded-lg shadow-xl relative z-20">
        <div className="flex flex-col md:flex-row flex-wrap gap-2">
          <TextField
            label="Destination"
            variant="outlined"
            sx={goldInputStyle}
            className="md:col-span-2"
          />

          <TextField
            label="Moving Date"
            type="date"
            inputRef={inputRef}
            InputLabelProps={{ shrink: true }}
            className="w-[300px] md:col-span-1 md:w-auto"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => inputRef.current?.showPicker?.()}>
                    <CalendarMonthIcon sx={{ color: "#c2a76d" }} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              ...goldInputStyle,
              "& input::-webkit-calendar-picker-indicator": {
                display: "none", // إخفاء أيقونة المتصفح الافتراضية
              },
              "& .MuiInputAdornment-root svg": {
                color: "#c2a76d",
              },
            }}
          />

          <TextField
            label="Return Date"
            type="date"
            inputRef={inputRef2}
            InputLabelProps={{ shrink: true }}
            className="md:col-span-1"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => inputRef2.current?.showPicker?.()}>
                    <CalendarMonthIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              ...goldInputStyle,
              "& input::-webkit-calendar-picker-indicator": {
                display: "none", // إخفاء أيقونة المتصفح الافتراضية
              },
              "& .MuiInputAdornment-root svg": {
                color: "#c2a76d",
              },
            }}
          />

          <TextField
            label="Guests"
            variant="outlined"
            sx={goldInputStyle}
            className="md:col-span-1"
          />

          <Button
            variant="contained"
            className="hover:scale-90"
            style={{
              color: "#fff",
              borderColor: "#c2a76d",
              backgroundColor: "#c2a76d",
              transition: "all 0.5s",
            }}
            startIcon={<SearchIcon />}
          >
            Search
          </Button>
        </div>
      </div>
      <div
        style={{ marginTop: "20px" }}
        className="hidden lg:flex flex-wrap gap-2 justify-center font-[Cinzel] text-[64px] text-[#c2a76d] [text-shadow:1px_1px_2px_#000000]"
      >
        {["M", "A", "R", "I", "A"].map((char, i) => (
          <span
            key={i}
            className="relative px-[10px] font-bold border-2 border-[#c2a76d] rounded-md [text-shadow:0_0_6px_rgba(194,167,109,0.6)] bg-gradient-to-br from-[#c2a76d] to-[#a88b5d] text-transparent bg-clip-text [box-shadow:inset_0_0_10px_rgba(194,167,109,0.5)] after:content-['𓂀'] after:absolute after:-bottom-5 after:left-1/2 after:-translate-x-1/2 after:text-[24px] after:text-[#c2a76d] after:opacity-60"
          >
            {char}
          </span>
        ))}

        {/* رمز الشركة الفرعوني */}
        <span className="text-[48px] text-[#938465] dark:text-[#c2a76d] [text-shadow:0_0_6px_rgba(194,167,109,0.6)] translate-y-[10px]">
          𓂀
        </span>

        {["T", "O", "U", "R","S"].map((char, i) => (
          <span
            key={i + 5}
            className="relative px-[10px] font-bold border-2  [text-shadow:0_0_6px_rgba(194,167,109,0.6)] border-[#c2a76d] rounded-md bg-gradient-to-br from-[#c2a76d] to-[#a88b5d] text-transparent bg-clip-text [box-shadow:inset_0_0_10px_rgba(194,167,109,0.5)] after:content-['𓂀'] after:absolute after:-bottom-5 after:left-1/2 after:-translate-x-1/2 after:text-[24px] after:text-[#c2a76d] after:opacity-60"
          >
            {char}
          </span>
        ))}
      </div>
    </>
  );
};

export default FormHome;
