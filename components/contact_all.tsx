"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { WobbleCard } from "./ui/wooble-card";
import Form from "@/components/ui/form";
import {
  SlSocialGithub,
  SlSocialFacebook,
  SlSocialLinkedin,
} from "react-icons/sl";
import { SiX } from "react-icons/si";

import { twMerge } from "tailwind-merge";
import { motion, MotionProps } from "framer-motion";

export default function WobbleCardF() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ ease: "easeInOut", duration: 1 }}
      className="grid grid-cols-1 pb-2 font-playfair  lg:grid-cols-3 gap-4 md:max-w-[92vw] md:mx-[4vw] xl:max-w-[67vw] xl:mx-[16.5vw] w-full"
    >
      <motion.div
        initial="initial"
        animate="animate"
        transition={{
          staggerChildren: 0.05,
        }}
        className=" lg:flex lg:justify-between  col-span-1"
      >
        <div className=" grid grid-flow-dense grid-cols-12  lg:w-full gap-4">
          {" "}
          <SocialsBlock />{" "}
        </div>
      </motion.div>
      {/* ---- OLD TEXT CARDS (flat #7e7e7e, "Blockchain and AI" wording) ----
      <WobbleCard
        containerClassName="col-span-1 border border-darker/[0.1] lg:col-span-2 h-full bg-black min-h-[500px] lg:min-h-[300px]"
        className=""
      >
        <div className=" max-w-[90%]  ">
          <h2 className="text-left text-balance  text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-[#7e7e7e]">
            Innovate with Blockchain and AI—Transform Tomorrow
          </h2>
          <p className="mt-4 text-left  text-base/6 text-[#7e7e7e]">
            Reach out today to start a conversation on how we can revolutionize
            industries with cutting-edge Web3 and AI technologies.
          </p>
        </div>
      </WobbleCard>

      <WobbleCard containerClassName="col-span-1 border border-darker/[0.1] lg:col-span-2 bg-[#000] min-h-[500px] lg:max-h-[401px] xl:min-h-[300px]">
        <div className="max-w-[90%]">
          <h2 className="max-w-sm md:max-w-xl  text-left text-balance  font-semibold text-base md:text-xl lg:text-3xl  tracking-[-0.015em] text-[#7e7e7e]">
            Let’s Build the Future Together with Web3, Blockchain, and AI
          </h2>
          <p className="mt-4   text-left  text-base/6 text-[#7e7e7e]">
            Connect with me to explore groundbreaking solutions that harness the
            power of decentralized technology and artificial intelligence.
          </p>
        </div>
      </WobbleCard>
      ---- END OLD TEXT CARDS ---- */}

      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-[#E5E5E5]/5 backdrop-blur-md border border-[#E5E5E5]/15 hover:border-[#E5E5E5]/30 transition-colors duration-300 min-h-[300px]"
        className=""
      >
        <div className=" max-w-[90%]  ">
          <h2 className="text-left text-balance text-2xl md:text-3xl lg:text-4xl tracking-[-0.015em] text-[#E5E5E5]">
            Innovate with Blockchain—Transform Tomorrow
          </h2>
          <p className="mt-4 text-left font-sans text-sm md:text-base/6 text-[#A3A3A3]">
            Reach out to start a conversation on how decentralized technology
            can make products more transparent, secure and trustworthy.
          </p>
        </div>
      </WobbleCard>

      <WobbleCard containerClassName="col-span-1 lg:col-span-2 bg-[#E5E5E5]/5 backdrop-blur-md border border-[#E5E5E5]/15 hover:border-[#E5E5E5]/30 transition-colors duration-300 min-h-[300px]">
        <div className="max-w-[90%]">
          <h2 className="max-w-sm md:max-w-xl text-left text-balance text-2xl md:text-3xl lg:text-4xl tracking-[-0.015em] text-[#E5E5E5]">
            Let’s Build Trustworthy Systems with Web3 and Decentralized Identity
          </h2>
          <p className="mt-4 text-left font-sans text-sm md:text-base/6 text-[#A3A3A3]">
            Whether it&apos;s a research collaboration, a smart contract or a
            full-stack dApp, I&apos;d love to hear what you&apos;re building.
          </p>
        </div>
      </WobbleCard>

      {/* ---- OLD FORM (never sent anything: submit only did console.log) ----
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
        className="cols-span-1 max-h-[400px]"
      >
        <Form />
      </motion.div>
      ---- END OLD FORM ---- */}
      <div className="col-span-1">
        <SayHello />
      </div>
    </motion.main>
  );
}

type BlockProps = {
  className?: string;
} & MotionProps;

const Block = ({ className, ...rest }: BlockProps) => {
  return (
    <motion.div
      variants={{
        initial: {
          scale: 0.5,
          y: 50,
          opacity: 0,
        },
        animate: {
          scale: 1,
          y: 0,
          opacity: 1,
        },
      }}
      transition={{
        type: "spring",
        mass: 3,
        stiffness: 400,
        damping: 50,
      }}
      className={twMerge("col-span-4 rounded-lg  p-6", className)}
      {...rest}
    />
  );
};

// The email shown on the "Say hello" card. While this is empty the card
// points visitors to LinkedIn instead, so no broken or fake address shows.
// const CONTACT_EMAIL = "";
const CONTACT_EMAIL = "amramil.amr@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/amramil";

const SayHello = () => {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  const hasEmail = CONTACT_EMAIL.length > 0;

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "numeric",
          minute: "2-digit",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the mailto link still works
    }
  };

  const primaryBtn =
    "px-4 py-2 rounded-xl text-sm font-bold font-sans bg-[#E5E5E5] text-black border border-[#E5E5E5] transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,229,229,0.3)]";
  const secondaryBtn =
    "px-4 py-2 rounded-xl text-sm font-bold font-sans bg-[#E5E5E5]/5 text-[#E5E5E5] border border-[#E5E5E5]/20 transition-colors duration-300 hover:bg-[#E5E5E5]/10 hover:border-[#E5E5E5]/40";

  return (
    <div className="h-full w-full flex flex-col justify-between gap-6 rounded-2xl p-6 md:p-8 bg-[#E5E5E5]/5 backdrop-blur-md border border-[#E5E5E5]/15 transition-colors duration-300 hover:bg-[#E5E5E5]/10 hover:border-[#E5E5E5]/30">
      <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#E5E5E5]/10 border border-[#E5E5E5]/20 text-xs text-[#E5E5E5] font-sans">
        {/* Old blinking green dot:
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        */}
        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#E5E5E5]" />
        Open to research collaborations &amp; Web3 projects
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#A3A3A3] font-sans">
          Say hello
        </p>
        {hasEmail ? (
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-2 block break-all text-2xl md:text-3xl text-[#E5E5E5] transition-colors duration-300 hover:text-white"
          >
            {CONTACT_EMAIL}
          </a>
        ) : (
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-2xl md:text-3xl text-[#E5E5E5] transition-colors duration-300 hover:text-white"
          >
            Message me on LinkedIn
          </a>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {hasEmail ? (
          <>
            {/* mailto: does nothing when no desktop mail app is set up (common on Windows),
                so the button opens Gmail's compose window instead. The address above stays mailto.
            <a href={`mailto:${CONTACT_EMAIL}`} className={primaryBtn}>
              Send an email
            </a>
            */}
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryBtn}
            >
              Send an email
            </a>
            <button type="button" onClick={copyEmail} className={secondaryBtn}>
              {copied ? "Copied ✓" : "Copy email"}
            </button>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryBtn}
            >
              LinkedIn
            </a>
          </>
        ) : (
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryBtn}
          >
            Open LinkedIn
          </a>
        )}
      </div>

      <p className="text-xs text-[#A3A3A3] font-sans">
        Dhaka, Bangladesh{time && ` · ${time} local time`}
      </p>
    </div>
  );
};

const socials = [
  { label: "LinkedIn", href: LINKEDIN_URL, icon: <SlSocialLinkedin />, rotate: "2.5deg" },
  { label: "GitHub", href: "https://github.com/A-M-Ramil", icon: <SlSocialGithub />, rotate: "-2.5deg" },
  { label: "Facebook", href: "https://www.facebook.com/ahammodmunim.ramil", icon: <SlSocialFacebook />, rotate: "-2.5deg" },
  { label: "X", href: "https://x.com/A_M_Ramil", icon: <SiX />, rotate: "2.5deg" },
];

const SocialsBlock = () => (
  <>
    {socials.map((s) => (
      <Block
        key={s.label}
        whileHover={{ rotate: s.rotate, scale: 1.05 }}
        className="group/social col-span-6 md:col-span-3 lg:col-span-6 bg-[#E5E5E5]/5 backdrop-blur-md border border-[#E5E5E5]/15 transition-colors duration-300 hover:bg-[#E5E5E5]/10 hover:border-[#E5E5E5]/30"
      >
        <a
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="grid h-full place-content-center justify-items-center gap-2 text-3xl text-[#E5E5E5]/60 transition-colors duration-500 group-hover/social:text-white"
        >
          {s.icon}
          <span className="text-xs font-sans tracking-wide text-[#A3A3A3]/60 transition-colors duration-500 group-hover/social:text-[#A3A3A3]">
            {s.label}
          </span>
        </a>
      </Block>
    ))}
  </>
);

/* ---- OLD SOCIALS BLOCK (dark #0e0e0e tiles, no labels) ----
const SocialsBlockOld = () => (
  <>
    <Block
      whileHover={{
        rotate: "2.5deg",
        scale: 1.1,
      }}
      className="cols-span-6 bg-[#0e0e0e]  border-[#1f1f1f]  md:col-span-3"
    >
      <a
        href="https://bd.linkedin.com/in/amramil"
        className="grid h-full place-content-center text-3xl text-[#7e7e7e]"
      >
        <SlSocialLinkedin />
      </a>
    </Block>
    <Block
      whileHover={{
        rotate: "-2.5deg",
        scale: 1.1,
      }}
      className="col-span-6 bg-[#0e0e0e]  border-[#1f1f1f] md:col-span-3"
    >
      <a
        href="https://github.com/A-M-Ramil"
        className="grid h-full place-content-center text-3xl text-[#7e7e7e]"
      >
        <SlSocialGithub />
      </a>
    </Block>
    <Block
      whileHover={{
        rotate: "-2.5deg",
        scale: 1.1,
      }}
      className="col-span-6 bg-[#0e0e0e]  border-[#1f1f1f] md:col-span-3"
    >
      <a
        href="https://www.facebook.com/ahammodmunim.ramil"
        className="grid h-full place-content-center text-3xl text-[#7e7e7e]"
      >
        <SlSocialFacebook />
      </a>
    </Block>
    <Block
      whileHover={{
        rotate: "2.5deg",
        scale: 1.1,
      }}
      className="col-span-6 bg-[#0e0e0e]  border-[#1f1f1f] md:col-span-3"
    >
      <a
        href="https://x.com/A_M_Ramil"
        className="grid h-full place-content-center text-3xl text-[#7e7e7e]"
      >
        <SiX />
      </a>
    </Block>
  </>
);
---- END OLD SOCIALS BLOCK ---- */
