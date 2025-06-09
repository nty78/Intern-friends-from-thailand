"use client";
import { Fab, SxProps } from "@mui/material";
import React, { useEffect, useState } from "react";
import UpIcon from "@mui/icons-material/KeyboardArrowUp";

const fabStyle = {
  position: "fixed",
  bottom: 16,
  right: 16,
  zIndex: 50,
  width: 40,
  height: 40,
  minHeight: 40,
};

function ScrollToTopFab() {
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowFab(true);
      } else {
        setShowFab(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {showFab && (
        <Fab
          sx={fabStyle as SxProps}
          aria-label="Scroll to top"
          color="primary"
          onClick={handleScrollToTop}
          size="small">
          <UpIcon sx={{ fontSize: 18 }} />
        </Fab>
      )}
    </>
  );
}

export default ScrollToTopFab;
