import React from "react";
import { Backdrop, CircularProgress } from "@mui/material";

function LoadingBackdrop({ open }) {
  return (
    <Backdrop
      open={open}
      sx={{ zIndex: 1300, color: "#fff", backgroundColor: "rgba(0, 0, 0, 0.4)" }}
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}

export default LoadingBackdrop;
