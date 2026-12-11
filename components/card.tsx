"use client";

import Image from "next/image";
import React from "react";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";
import Link from "next/link";
import { cn } from "@/utils/cn";

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className={cn(" grid sm:grid-cols-2     ", className)}>{children}</div>
  );
};

export const CardItemz = ({
  className,
  title,
  description,
  pic,
  itemlink,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  pic?: string | React.ReactNode;
  itemlink?: string;
}) => {
  return (
    <CardContainer className="inter-var ">
      {/* <CardBody className="bg-third relative group/card  h-fit dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] w-[90vw] min-[500px]:w-[70vw]  gap-x-2  sm:w-fit     rounded-xl p-6   "> */}
      <CardBody className="bg-[#E5E5E5]/5 backdrop-blur-md border border-[#E5E5E5]/15 hover:bg-[#E5E5E5]/10 hover:border-[#E5E5E5]/30 transition-colors duration-300 relative group/card  h-fit hover:shadow-2xl hover:shadow-[#E5E5E5]/[0.05] w-[90vw] min-[500px]:w-[70vw]  gap-x-2  sm:w-fit     rounded-xl p-6   ">
        <CardItem
          translateZ="50"
          // className="text-2xl h-[2vh] leading-[1rem] font-bold text-[#E5E5E5] dark:text-white"
          className="text-2xl h-[2vh] leading-[1rem] font-bold text-[#E5E5E5]/60 transition-colors duration-500 group-hover/card:text-white dark:text-white"
        >
          {title}
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          // className="text-[#E5E5E5] h-[3vh] text-sm  max-w-sm mt-2 dark:text-neutral-300"
          className="text-[#A3A3A3]/60 h-[3vh] text-sm  max-w-sm mt-2 transition-colors duration-500 group-hover/card:text-[#A3A3A3] dark:text-neutral-300"
        >
          {description}
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-4">
          <Image
            src={pic?.toString() || ""}
            height="1000"
            width="1000"
            // className="h-33  w-full object-cover rounded-xl group-hover/card:shadow-xl"
            className="h-33  w-full object-cover rounded-xl group-hover/card:shadow-xl opacity-70 brightness-75 saturate-[0.6] transition-all duration-500 group-hover/card:opacity-100 group-hover/card:brightness-100 group-hover/card:saturate-100"
            alt="thumbnail"
          />
        </CardItem>
        <div className="flex justify-end items-center mt-4 md:mt-8">
          <CardItem
            href={itemlink}
            translateZ={60}
            as={Link}
            // className="px-4 py-2 rounded-xl bg-darker   text-1 text-xs font-bold"
            // className="px-4 py-2 rounded-xl bg-[#E5E5E5] text-black text-xs font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,229,229,0.3)]"
            // className="px-4 py-2 rounded-xl bg-[#E5E5E5]/10 text-[#E5E5E5] border border-[#E5E5E5]/20 text-xs font-bold transition-all duration-500 group-hover/card:bg-[#E5E5E5] group-hover/card:text-black group-hover/card:border-[#E5E5E5] hover:shadow-[0_0_20px_rgba(229,229,229,0.3)]"
            className="px-4 py-2 rounded-xl bg-[#E5E5E5]/5 text-[#E5E5E5]/60 border border-[#E5E5E5]/10 text-xs font-bold transition-all duration-500 group-hover/card:bg-[#E5E5E5] group-hover/card:text-black group-hover/card:border-[#E5E5E5] hover:shadow-[0_0_20px_rgba(229,229,229,0.3)]"
          >
            Explore More →
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
};
