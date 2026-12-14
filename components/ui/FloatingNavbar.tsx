"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
    children?: { name: string; link: string }[];
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current - scrollYProgress.getPrevious()!;
      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        setVisible(direction < 0);
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
  ref={navRef}
  initial={{ opacity: 1, y: -100 }}
  animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
  transition={{ duration: 0.2 }}
  className={cn(
    "flex max-w-[95vw] sm:max-w-fit md:min-w-[70vw] lg:min-w-fit fixed z-[5000] top-10 inset-x-0 mx-auto px-4 sm:px-10 py-3 rounded-xl items-center justify-between",
    "border border-white/15 bg-white/6 backdrop-blur-xl shadow-2xl",
    className
  )}
  style={{
    backdropFilter: "blur(20px) saturate(180%)",
    WebkitBackdropFilter: "blur(20px) saturate(180%)",
    background:
      "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    boxShadow:
      "0 8px 32px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.2)",
  }}
>
  {/* 🔥 Optional glow layer */}
  <div className="absolute inset-0 -z-10 blur-2xl opacity-20 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500" />
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-3 sm:mr-8 flex-shrink-0">
          <Image
            src="/logo.png"
            alt="Optisutar - SEO & Digital Marketing Agency"
            width={35}
            height={32}
            className="rounded-md"
          />
          <span className="text-white font-bold text-sm hidden sm:block">
            Optisutar
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center space-x-3 sm:space-x-6">
          {navItems.map((navItem, idx) =>
            navItem.children && navItem.children.length > 0 ? (
              <div
                key={idx}
                className="relative"
                onMouseEnter={() => setOpenDropdown(navItem.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === navItem.name ? null : navItem.name
                    )
                  }
                  aria-expanded={openDropdown === navItem.name}
                  aria-haspopup="menu"
                  className="relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500 transition-colors duration-200"
                >
                  <span className="text-xs sm:text-sm cursor-pointer">
                    {navItem.name}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200",
                      openDropdown === navItem.name && "rotate-180"
                    )}
                  />
                </button>

                {openDropdown === navItem.name && (
                  <div
                    role="menu"
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 min-w-[170px] z-50"
                  >
                    <div className="rounded-xl border border-white/15 bg-[#0c0e23]/95 backdrop-blur-xl shadow-2xl p-1.5">
                      {navItem.children.map((child) => (
                        <Link
                          key={child.link}
                          href={child.link}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3.5 py-2 rounded-lg text-xs sm:text-sm text-neutral-200 hover:text-white hover:bg-white/10 transition-colors duration-150 whitespace-nowrap"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={idx}
                href={navItem.link}
                className="relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-600 dark:hover:text-neutral-300 hover:text-neutral-500 transition-colors duration-200"
              >
                <span className="block sm:hidden">{navItem.icon}</span>
                <span className="text-xs sm:text-sm cursor-pointer">
                  {navItem.name}
                </span>
              </Link>
            )
          )}
        </div>

        {/* CTA — links to /contact */}
        <Link
          href="/contact"
          className="ml-8 text-sm font-medium px-4 py-2 rounded-lg text-white hidden sm:block hover:opacity-90 transition-opacity duration-200"
          style={{ background: "linear-gradient(90deg, #10b981, #059669)" }}
        >
          Free Audit
        </Link>
      </motion.div>
    </AnimatePresence>
  );
};