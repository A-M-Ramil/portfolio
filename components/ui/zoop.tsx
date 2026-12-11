"use client"
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";



const DURATION = 0.25;
const STAGGER = 0.025;

// const FlipLink = ({ children,href}: { children: string; href:string}) => {
const FlipLink = ({
  children,
  href,
  target,
  rel,
  className,
  lineHeight = 0.75,
}: {
  children: string;
  href: string;
  target?: string;
  rel?: string;
  className?: string;
  // 0.75 crops descenders (p, g, y); pass ~1.15 for serif text
  lineHeight?: number;
}) => {
  return (
    <motion.a
    initial="initial"
    whileHover="hovered"
    href={href}
    target={target}
    rel={rel}
    // className="relative block overflow-hidden whitespace-nowrap font-black uppercase cursor-pointer"
    className={cn("relative block overflow-hidden whitespace-nowrap font-black uppercase cursor-pointer", className)}
    style={{
      // lineHeight: 0.75,
      lineHeight,
      }}
    >
      <div>
        {children.split("").map((l, i) => (
          <motion.span
            variants={{
              initial: {
                y: 0,
              },
              hovered: {
                y: "-100%",
              },
            }}
            transition={{
              duration: DURATION,
              ease: "easeInOut",
              delay: STAGGER * i,
            }}
            className="inline-block"
            key={i}
          >
            {l}
          </motion.span>
        ))}
      </div>
      <div className="absolute inset-0">
        {children.split("").map((l, i) => (
          <motion.span
            variants={{
              initial: {
                y: "100%",
              },
              hovered: {
                y: 0,
              },
            }}
            transition={{
              duration: DURATION,
              ease: "easeInOut",
              delay: STAGGER * i,
            }}
            className="inline-block"
            key={i}
          >
            {l}
          </motion.span>
        ))}
      </div>
    </motion.a>
  );
};
export default FlipLink;
