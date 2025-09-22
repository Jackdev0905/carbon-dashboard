"use client";
import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline";
};

export default function Button({ variant = "primary", className = "", ...props }: Props) {
  const base = "text-xs px-2 py-1 sm:text-sm inline-flex items-center justify-center cursor-pointer sm:px-4 sm:py-2 rounded-md font-medium focus:outline-none";
  const v =
    variant === "primary"
      ? "bg-green-600 text-white hover:bg-green-700"
      : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50";
  return <button className={`${base} ${v} ${className}`} {...props} />;
}
