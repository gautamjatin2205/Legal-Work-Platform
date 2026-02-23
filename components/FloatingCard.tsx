"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export interface FloatingCardProps {
  color: "blue" | "orange" | "dark" | "purple" | "green";
  rotation: number;
  icon?: LucideIcon;
  label?: string;
  position: {
    top?: string;
    left?: string;
    right?: string;
    bottom?: string;
  };
  delay?: number;
  children?: ReactNode;
  variant?: "default" | "portal";
}

const colorClasses = {
  blue: "bg-blue-500 text-white",
  orange: "bg-orange-500 text-white",
  dark: "bg-gray-800 dark:bg-gray-700 text-white",
  purple: "bg-purple-500 text-white",
  green: "bg-green-500 text-white",
};

export default function FloatingCard({
  color,
  rotation,
  icon: Icon,
  label,
  position,
  delay = 0,
  children,
  variant = "default",
}: FloatingCardProps) {
  const colorClass = colorClasses[color];

  return (
    <motion.div
      className="absolute"
      style={position}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
        rotate: rotation,
      }}
      transition={{
        duration: 0.6,
        delay: delay,
        ease: "easeOut",
      }}
      whileHover={{
        scale: 1.05,
        rotate: rotation + 2,
        transition: { duration: 0.2 },
      }}
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay,
        }}
        className={`${colorClass} rounded-2xl shadow-2xl backdrop-blur-sm ${
          variant === "portal"
            ? "px-6 py-4"
            : "px-6 py-3"
        } flex items-center gap-3 hover:shadow-3xl transition-shadow duration-300`}
      >
        {variant === "default" && Icon && label && (
          <>
            <Icon className="w-5 h-5" />
            <span className="font-semibold text-sm whitespace-nowrap">
              {label}
            </span>
          </>
        )}
        {variant === "portal" && children}
      </motion.div>
    </motion.div>
  );
}
