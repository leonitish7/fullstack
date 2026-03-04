"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Home, User, Briefcase, Mail, Sun, Moon, Zap } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import clsx from "clsx";

const navItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: User, label: "About", href: "#about" },
  { icon: Briefcase, label: "Projects", href: "#projects" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

export const Dock = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { theme, setTheme } = useTheme();

  const handleThemeCycle = () => {
    if (theme === "dark") setTheme("light");
    else if (theme === "light") setTheme("cyberpunk");
    else setTheme("dark");
  };

  const getThemeIcon = () => {
    if (theme === "light") return <Sun className="w-5 h-5 text-foreground" />;
    if (theme === "cyberpunk") return <Zap className="w-5 h-5 text-accent" />;
    return <Moon className="w-5 h-5 text-foreground" />;
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div
        className="flex items-center gap-2 p-2 rounded-full glass"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {navItems.map((item, i) => {
          const Icon = item.icon;
          const isHovered = hoveredIndex === i;
          const isNeighbor =
            hoveredIndex !== null && Math.abs(hoveredIndex - i) === 1;

          return (
            <Link
              key={item.label}
              href={item.href}
              className="relative flex items-center justify-center interactive group"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.div
                className={clsx(
                  "flex items-center justify-center rounded-full bg-foreground/5 text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
                  isHovered ? "w-14 h-14" : isNeighbor ? "w-12 h-12" : "w-10 h-10"
                )}
                layout
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Icon
                  className={clsx(
                    "transition-all",
                    isHovered ? "w-6 h-6" : isNeighbor ? "w-5 h-5" : "w-4 h-4"
                  )}
                />
              </motion.div>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-10 px-2 py-1 text-xs font-medium rounded-md glass bg-background/80 text-foreground whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </Link>
          );
        })}

        <div className="w-[1px] h-8 bg-foreground/20 mx-1" />

        <button
          onClick={handleThemeCycle}
          className="relative flex items-center justify-center w-10 h-10 rounded-full bg-foreground/5 text-foreground hover:bg-foreground/10 transition-colors interactive group"
        >
          {getThemeIcon()}
          <span className="absolute -top-10 px-2 py-1 text-xs font-medium rounded-md glass bg-background/80 text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Theme
          </span>
        </button>
      </motion.div>
    </div>
  );
};
