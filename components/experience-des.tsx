"use client";
import { useMotionValue, motion, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Modal, ModalTrigger } from "@/components/ui/modalexp";

import {
  Education,
  Blockchain,
  Seo,
  Webdev,
  Workexp,
} from "@/app/experience/skeletons";

export const HoverImageExperiences = () => {
  return (
    <section className="  p-4 md:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Work Experience + Education moved to the top (current role first).
            Their old positions further down are commented out. */}
        <Modal>
          <ModalTrigger>
            <Experience
              heading="Work Experience"
              subheading="Research Assistant @ BRAC University"
              imgSrc="/experience/12.png"
            />
          </ModalTrigger>
          <Workexp />
        </Modal>

        <Modal>
          <ModalTrigger>
            <Experience
              heading="Education"
              subheading="BSc in CSE, BRAC University"
              imgSrc="/experience/13.png"
            />
          </ModalTrigger>
          <Education />
        </Modal>

        <Modal>
          <ModalTrigger>
            <Experience
              heading="BlockChain"
              // subheading="Why it is passion"
              subheading="Why it's my passion"
              imgSrc="/experience/9.png"
            />
          </ModalTrigger>
          <Blockchain />
        </Modal>

        <Modal>
          <ModalTrigger>
            <Experience
              heading="SEO"
              subheading="How Corona affected"
              imgSrc="/experience/10.png"
            />
          </ModalTrigger>
          <Seo />
        </Modal>

        <Modal>
          <ModalTrigger>
            <Experience
              heading="Web Development"
              subheading="Full Journey to Web Development"
              imgSrc="/experience/11.png"
            />
          </ModalTrigger>
          <Webdev />
        </Modal>
        {/* Old positions (moved to the top):
        <Modal>
          <ModalTrigger>
            <Experience
              heading="Work Experience"
              subheading="Previous Work Experience"
              imgSrc="/experience/12.png"
            />
          </ModalTrigger>
          <Workexp />
        </Modal>

        <Modal>
          <ModalTrigger>
            <Experience
              heading="Education"
              subheading="How I became Me"
              imgSrc="/experience/13.png"
            />
          </ModalTrigger>
          <Education />
        </Modal>
        */}
      </div>
    </section>
  );
};

interface ExperienceProps {
  heading: string;
  imgSrc: string;
  subheading: string;
}

const Experience = ({ heading, imgSrc, subheading }: ExperienceProps) => {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const top = useTransform(mouseYSpring, [0.5, -0.5], ["40%", "60%"]);
  const left = useTransform(mouseXSpring, [0.5, -0.5], ["60%", "70%"]);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    const rect = ref.current!.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.a
      ref={ref}
      onMouseMove={handleMouseMove}
      initial="initial"
      whileHover="whileHover"
      // className="group relative flex items-center justify-between border-b-2 border-darker/[0.7] py-4 transition-colors duration-500 hover:border-black md:py-8"
      className="group relative flex items-center justify-between border-b border-[#E5E5E5]/15 py-4 transition-colors duration-500 hover:border-[#E5E5E5]/60 md:py-8"
    >
      <div>
        <motion.span
          variants={{
            initial: { x: 0 },
            whileHover: { x: -16 },
          }}
          transition={{
            type: "spring",
            staggerChildren: 0.075,
            delayChildren: 0.25,
          }}
          // className="relative  block text-4xl font-bold text-darker/[0.7] transition-colors duration-500 group-hover:text-black md:text-6xl"
          className="relative block text-left font-playfair text-4xl max-sm:text-[8vw] text-[#E5E5E5]/50 max-sm:text-[#E5E5E5]/85 transition-colors duration-500 group-hover:text-white md:text-6xl"
        >
          {heading.split("").map((l, i) => (
            <motion.span
              variants={{
                initial: { x: 0 },
                whileHover: { x: 16 },
              }}
              transition={{ type: "spring" }}
              className="inline-block"
              key={i}
            >
              {/* {l} */}
              {/* inline-block spans swallow a plain space ("WorkExperience"), so use a non-breaking one */}
              {l === " " ? "\u00A0" : l}
            </motion.span>
          ))}
        </motion.span>
        {/* <span className="  mt-2 block text-base text-5 transition-colors duration-500 group-hover:text-black"></span> */}
        <span className="mt-2 block text-left text-sm md:text-base text-[#A3A3A3]/50 max-sm:text-[#A3A3A3] transition-colors duration-500 group-hover:text-[#A3A3A3]">
          {subheading}
        </span>
      </div>

      <motion.img
        style={{
          top,
          left,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={{
          initial: { scale: 0, rotate: "-12.5deg" },
          whileHover: { scale: 1, rotate: "12.5deg" },
        }}
        transition={{ type: "spring" }}
        src={imgSrc}
        className="absolute z-0 h-24 w-32 rounded-lg object-cover md:h-48 md:w-64"
        alt={`Image representing a Experience for ${heading}`}
      />

      <motion.div
        variants={{
          initial: {
            x: "25%",
            opacity: 0,
          },
          whileHover: {
            x: "0%",
            opacity: 1,
          },
        }}
        transition={{ type: "spring" }}
        className="relative z-10 p-4"
      >
        {/* <FiArrowRight className="text-5xl text-black" /> */}
        <FiArrowRight className="text-5xl text-[#E5E5E5]" />
      </motion.div>
    </motion.a>
  );
};

export default HoverImageExperiences;
