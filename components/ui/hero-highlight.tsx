"use client";
import { cn } from "@/utils/cn";
import { useMotionValue, motion, useMotionTemplate } from "framer-motion";
import React from "react";

export const HeroHighlight = ({
  children,
  className,
  containerClassName,
  dotClassName = "bg-dot-thick-darker",
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  // colour of the dot pattern revealed under the cursor (default keeps the old look)
  dotClassName?: string;
}) => {
  let mouseX = useMotionValue(0);
  let mouseY = useMotionValue(0);

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    if (!currentTarget) return;
    let { left, top } = currentTarget.getBoundingClientRect();

    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }
  return (
    <div
      className={cn(
        // "relative h-full flex items-center  justify-center w-full group",
        // named group, so wrapping a whole page doesn't trigger every other "group-hover" inside it
        "relative h-full flex items-center  justify-center w-full group/highlight",
        containerClassName,
      )}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        // className="pointer-events-none bg-dot-thick-darker  absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100"
        className={cn(
          "pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover/highlight:opacity-100",
          dotClassName,
        )}
        style={{
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              150px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
          maskImage: useMotionTemplate`
            radial-gradient(
              150px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
        }}
      />

      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
};

export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.span
      initial={{
        backgroundSize: "0% 100%",
      }}
      animate={{
        backgroundSize: "100% 100%",
      }}
      transition={{
        duration: 2,
        ease: "linear",
        delay: 0.5,
      }}
      style={{
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        display: "inline",
      }}
      className={cn(
        `relative inline-block pb-1   px-1 rounded-lg bg-gradient-to-r from-white to-red-500 `,
        className,
      )}
    >
      {children}
    </motion.span>
  );
};
