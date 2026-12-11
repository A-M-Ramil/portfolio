"use client";
import React from "react";
import { cn } from "@/utils/cn";

type As = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

type KineticTextProps = React.HTMLAttributes<HTMLElement> & {
  text: string;
  as?: As;
};

export function KineticText({
  text,
  as: Tag = "h1",
  className = "",
  style,
  ...rest
}: KineticTextProps) {
  const mergedStyle = {
    "--hover-padding": "calc(1em / 12)",
    "--text-stroke-width": "calc(1em * 125 / 6000)",
    ...(style as React.CSSProperties | undefined),
  } as React.CSSProperties;

  let letterIndex = 0; // running index across words, for the phone entrance stagger
  return (
    <Tag
      {...rest}
      className={cn("flex flex-wrap font-[300]", className)}
      style={mergedStyle}
    >
      {/* Old: every letter was its own flex item, so the name could wrap mid-word
          ("munim ra / mil") on narrow screens. Now letters are grouped per word and
          lines can only break between words.
      {text.split("").map((letter, i) => ( ... ))}
      */}
      {text.split(" ").map((word, w, words) => (
        <span key={w} aria-hidden="true" className="inline-flex whitespace-nowrap">
          {(w < words.length - 1 ? word + " " : word).split("").map((letter, i) => (
        <span
          key={i}
          aria-hidden="true"
          // phones only: letters rise in one after another (no hover on touch screens)
          style={{ animationDelay: `${0.9 + letterIndex++ * 0.045}s` }}
          // Updated the transition below to include a fluid cubic-bezier easing
          className="max-sm:animate-[kinetic-rise_0.8s_cubic-bezier(0.22,1,0.36,1)_both] [will-change:font-weight,-webkit-text-stroke-width,padding] [-webkit-text-stroke-color:transparent] [-webkit-text-stroke-width:var(--text-stroke-width)] [transition:font-weight_0.4s_cubic-bezier(0.25,1,0.5,1),_-webkit-text-stroke-color_0.4s_ease,_padding_0.4s_cubic-bezier(0.25,1,0.5,1)] hover:[padding-inline:var(--hover-padding)] hover:font-[900] hover:[-webkit-text-stroke-color:currentcolor] hover:[-webkit-text-stroke-width:calc(var(--text-stroke-width)*2)] has-[+span+span:hover]:font-[400] has-[+span:hover]:[padding-inline:var(--hover-padding)] has-[+span:hover]:font-[600] [:hover+&]:[padding-inline:var(--hover-padding)] [:hover+&]:font-[600] [:hover+span+&]:font-[400]"
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
          ))}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}
