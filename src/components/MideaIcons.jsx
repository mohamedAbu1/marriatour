import React from "react";
import { IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { useAppContext } from "@/context/AppContext";
const MideaIcons = () => {
  const { theme } = useAppContext();

  return (
    <div className="absolute left-22 md:left-6 bottom-1 md:bottom-5 flex flex-row md:flex-col gap-4 z-30">
      <IconButton style={{ transition: "all 0.5s" }} className="hover:scale-90">
        <FacebookIcon
          style={{ color: theme === "dark" ? "#e0c88f" : "#938465" }}
        />
      </IconButton>
      <IconButton style={{ transition: "all 0.5s" }} className="hover:scale-90">
        <TwitterIcon
          style={{ color: theme === "dark" ? "#e0c88f" : "#938465" }}
        />
      </IconButton>
      <IconButton style={{ transition: "all 0.5s" }} className="hover:scale-90">
        <InstagramIcon
          style={{ color: theme === "dark" ? "#e0c88f" : "#938465" }}
        />
      </IconButton>
      <IconButton style={{ transition: "all 0.5s" }} className="hover:scale-90">
        <YouTubeIcon
          style={{ color: theme === "dark" ? "#e0c88f" : "#938465" }}
        />
      </IconButton>
    </div>
  );
};

export default MideaIcons;
