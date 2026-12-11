"use client"
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";


const DURATION = 0.25;
const STAGGER = 0.025;

// const FlipLink = ({ children}: { children: string; }) => {
const FlipLink = ({
  children,
  className,
  lineHeight = 0.75,
}: {
  children: string;
  className?: string;
  lineHeight?: number;
}) => {
  return (
    <motion.a
      initial="initial"
      whileHover="hovered"
    
      
      // className="relative block overflow-hidden whitespace-nowrap  font-black uppercase "
      className={cn("relative block overflow-hidden whitespace-nowrap  font-black uppercase ", className)}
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
