// PriceFormat.tsx
import React from "react";
import { theme } from "../constants/theme-data";

const PriceFormat = ({ price, isPositive, forceWhite = false }) => {
  const [intPart, decPartRaw] = String(price).split(".");
  const decPart = decPartRaw || "00";

  const intWithoutLast = intPart.slice(0, -1);
  const lastDigit = intPart.slice(-1);

  const color = isPositive ? theme.accent.green : theme.accent.red;
  const finalColor = forceWhite ? theme.text.primary : color;

  return (
    <>
      <span style={{ color: theme.text.primary }}>{intWithoutLast}</span>
      <span style={{ color: finalColor }}>{lastDigit}</span>
      <span style={{ color: finalColor }}>.{decPart}</span>
    </>
  );
};

export default PriceFormat;
