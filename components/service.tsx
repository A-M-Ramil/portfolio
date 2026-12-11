import React from "react";
import { cn } from "@/utils/cn";
import Image from "next/image";
import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { IconBrandYoutubeFilled } from "@tabler/icons-react";
import Link from "next/link";
import Testimonials from "@/components/vertical_testamonials";
import { HeroHighlight } from "@/components/ui/hero-highlight";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiSolidity,
  SiEthereum,
  SiWeb3Dotjs,
  SiPrisma,
  SiMongodb,
  SiDocker,
} from "react-icons/si";

export default function FeaturesSectionDemo() {
  const features = [
    {
      title: "End-to-End Web3 Solutions",
      description:
        "Providing full-stack Web3 development to create decentralized and scalable applications.",
      // skeleton: <SkeletonOne />,
      skeleton: <SkeletonWeb3Stack />,
      // className:
      //   "col-span-1 lg:col-span-4 border-b lg:border-r border-darker/[0.2]",
      className: "col-span-1 lg:col-span-4",
    },
    {
      title: "Empowering Users with Decentralized Identity",
      description:
        "Developing self-sovereign identity solutions that give users control over their personal data.",
      // skeleton: <Skeleton />,
      skeleton: <SkeletonIdentity />,
      // className: "border-b col-span-1 lg:col-span-2 border-darker/[0.2]",
      className: "col-span-1 lg:col-span-2",
    },
    {
      title: "Ensuring Smart Contract Security",
      description:
        "Conducting thorough smart contract audits to prevent vulnerabilities and ensure reliability",
      // skeleton: <SkeletonThree />,
      skeleton: <SkeletonAudit />,
      // className: "col-span-1 lg:col-span-3 lg:border-r  border-darker/[0.2]",
      className: "col-span-1 lg:col-span-3",
    },
    {
      title: "My Stack",
      description: "Tools that makes me the Dev I am so proud of",
      // skeleton: <SkeletonThree />,
      skeleton: <SkeletonStack />,
      // className: "col-span-1 lg:col-span-3  pb-10 lg:border-none",
      className: "col-span-1 lg:col-span-3",
    },
  ];
  return (
    <main>
      {/* <HeroHighlight> */}
      <HeroHighlight dotClassName="bg-dot-thick-neutral-700">
        <div className="relative z-20  pb-10 lg:py-10 max-w-7xl mx-auto">
          {/* <div className="px-8 font-futural "> */}
          <div className="px-8 pt-8 lg:pt-0">
            {/* <h4 className="text-3xl lg:text-5xl lg:leading-tight max-w-5xl mx-auto text-center tracking-tight font-bold text-darker"> */}
            <h4 className="font-playfair text-3xl lg:text-5xl lg:leading-tight max-w-5xl mx-auto text-center tracking-tight text-[#E5E5E5]">
              Blockchain & Smart Contract Development
            </h4>

            {/* <p className="capitalize text-sm lg:text-base  max-w-2xl  my-4 mx-auto text-5 text-center font-normal "> */}
            <p className="text-sm lg:text-base max-w-2xl my-4 mx-auto text-[#A3A3A3] text-center font-normal">
              Helping businesses leverage the power of blockchain technology
              to enhance transparency and security.
            </p>
          </div>

          <div className="relative px-2 sm:px-4">
            {/* <div className="grid grid-cols-1  font-futural font-semibold lg:grid-cols-6 mt-12 xl:border rounded-md border-darker/[0.2]"> */}
            <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 mt-12">
              {features.map((feature) => (
                <FeatureCard key={feature.title} className={feature.className}>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDescription>{feature.description}</FeatureDescription>
                  <div className=" h-content w-full">{feature.skeleton}</div>
                </FeatureCard>
              ))}
            </div>
          </div>
        </div>
      </HeroHighlight>
      {/* Testimonials hidden: the reviews are placeholder data (Jack / Jill / John).
          Uncomment once there are real client reviews.
      <div className="relative z-20  pb-10 lg:py-10 max-w-7xl lg:max-w-[80%] mx-auto">
        <Testimonials />
      </div>
      */}
    </main>
  );
}

const FeatureCard = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    // <div className={cn(`p-4 sm:p-8 relative overflow-hidden`, className)}>
    <div
      className={cn(
        `group/feature p-6 sm:p-8 relative overflow-hidden rounded-2xl bg-[#E5E5E5]/5 backdrop-blur-sm border border-[#E5E5E5]/10 transition-colors duration-500 hover:bg-[#E5E5E5]/[0.07] hover:border-[#E5E5E5]/30`,
        className,
      )}
    >
      {children}
    </div>
  );
};

const FeatureTitle = ({ children }: { children?: React.ReactNode }) => {
  return (
    // <p className=" max-w-5xl mx-auto text-left tracking-tight text-darker text-xl md:text-2xl md:leading-snug">
    <p className="font-playfair max-w-5xl mx-auto text-left tracking-tight text-[#E5E5E5] text-xl md:text-2xl md:leading-snug">
      {children}
    </p>
  );
};

const FeatureDescription = ({ children }: { children?: React.ReactNode }) => {
  return (
    <p
      // className={cn(
      //   "text-sm md:text-base  max-w-4xl text-left mx-auto",
      //   "text-5 text-center font-normal ",
      //   "text-left max-w-sm mx-0 md:text-sm my-2"
      // )}
      className="text-sm max-w-sm text-left mx-0 my-2 text-[#A3A3A3] font-normal"
    >
      {children}
    </p>
  );
};

export const SkeletonOne = () => {
  return (
    <div className="relative flex py-8 px-2 gap-10 h-full">
      <div className="w-full  p-5  mx-auto bg-60 shadow-2xl group h-full">
        <div className="flex flex-1 w-full  flex-col space-y-2  ">
          <Image
            src="/services_1.png"
            alt="header"
            width={800}
            height={800}
            className="h-full w-full aspect-square object-cover object-left-top rounded-sm"
          />
        </div>
      </div>

      <div className="absolute bottom-0 z-40 inset-x-0 h-60 bg-gradient-to-t from-60 via-60 to-transparent w-full pointer-events-none" />
      <div className="absolute top-0 z-40 inset-x-0 h-60 bg-gradient-to-b from-60  via-transparent to-transparent w-full pointer-events-none" />
    </div>
  );
};

export const SkeletonThree = () => {
  return (
    <div className="w-full  mx-auto bg-transparent dark:bg-transparent group h-full">
      <div className="flex flex-1 w-full  flex-col space-y-2  relative">
        <Image
          src="/services_3.png"
          alt="header"
          width={800}
          height={800}
          className="h-full w-full aspect-square object-cover object-center rounded-sm blur-none group-hover/image:blur-md transition-all duration-200"
        />
      </div>
    </div>
  );
};

export const SkeletonTwo = () => {
  const images = ["/services_2_01.jpg", "/k.jpg", "/k.jpg", ,];

  const imageVariants = {
    whileHover: {
      scale: 1.1,
      rotate: 0,
      zIndex: 100,
    },
    whileTap: {
      scale: 1.1,
      rotate: 0,
      zIndex: 100,
    },
  };
  return (
    <div className="relative flex flex-col items-start p-8 gap-10 h-full overflow-hidden">
      <div className="flex flex-row -ml-20">
        {images.map((image, idx) => (
          <motion.div
            variants={imageVariants}
            key={"images-first" + idx}
            style={{
              rotate: Math.random() * 20 - 10,
            }}
            whileHover="whileHover"
            whileTap="whileTap"
            className="rounded-xl -mr-4 mt-4 p-1 bg-20/[0.15]   border border-darker/[0.2] flex-shrink-0 overflow-hidden"
          >
            <Image
              src={image || ""}
              alt="SSI Images"
              width="500"
              height="500"
              className="rounded-lg h-20 w-20 md:h-40 md:w-40 object-cover flex-shrink-0"
            />
          </motion.div>
        ))}
      </div>
      <div className="flex flex-row">
        {images.map((image, idx) => (
          <motion.div
            key={"images-second" + idx}
            style={{
              rotate: Math.random() * 20 - 10,
            }}
            variants={imageVariants}
            whileHover="whileHover"
            whileTap="whileTap"
            className="rounded-xl -mr-4 mt-4 p-1 bg-20/[0.15]    flex-shrink-0 overflow-hidden"
          >
            <Image
              src={image || ""}
              alt="SSI Images"
              width="500"
              height="500"
              className="rounded-lg h-20 w-20 md:h-40 md:w-40 object-cover flex-shrink-0"
            />
          </motion.div>
        ))}
      </div>

      <div className="absolute left-0 z-[100] inset-y-0 w-20 bg-gradient-to-r from-60  to-transparent  h-full pointer-events-none" />
      <div className="absolute right-0 z-[100] inset-y-0 w-20 bg-gradient-to-l from-60   to-transparent h-full pointer-events-none" />
    </div>
  );
};

const Skeleton = () => {
  return (
    <div className="h-screen  flex justify-center overflow-hidden items-center">
      <Image
        alt="dummy"
        src="/sevices_2.png"
        width={1000}
        height={1000}
        className="w-full max-w-xs sm:max-w-xs md:max-w-sm lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl h-auto"
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Dark-theme visuals (replace the cream poster images above, which    */
/* are kept unchanged in case you want them back)                      */
/* ------------------------------------------------------------------ */

const Chip = ({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#E5E5E5]/10 text-[#E5E5E5] border border-[#E5E5E5]/15">
    {children}
  </span>
);

// Replaces SkeletonOne (services_1.png "ETH || .SOL" poster)
export const SkeletonWeb3Stack = () => {
  const layers = [
    { label: "Interface", tools: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
    { label: "Integration", tools: ["ethers.js", "web3.js"] },
    { label: "Contracts", tools: ["Solidity", "Foundry"] },
    { label: "Network", tools: ["Ethereum / EVM"] },
  ];
  return (
    <div className="relative mt-8 space-y-3">
      {layers.map((layer, i) => (
        <div
          key={layer.label}
          style={{ transitionDelay: `${i * 75}ms` }}
          className="relative flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl p-4 bg-black/30 border border-[#E5E5E5]/10 transition-all duration-500 group-hover/feature:border-[#E5E5E5]/25 group-hover/feature:translate-x-2"
        >
          <div className="flex items-center gap-3 sm:w-36 shrink-0">
            <span className="w-6 h-6 rounded-md bg-[#E5E5E5] text-black text-xs font-bold flex items-center justify-center">
              {i + 1}
            </span>
            <span className="text-sm font-semibold text-[#E5E5E5] uppercase tracking-wider">
              {layer.label}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {layer.tools.map((tool) => (
              <Chip key={tool}>{tool}</Chip>
            ))}
          </div>
        </div>
      ))}
      <p className="pt-2 text-xs text-[#A3A3A3]/80">
        From smart contract to user-friendly interface: one developer, the
        whole stack.
      </p>
    </div>
  );
};

// Replaces Skeleton (sevices_2.png Holder / Issuer / Verifier diagram)
export const SkeletonIdentity = () => {
  return (
    <div className="mt-8 flex flex-col items-center text-center">
      <div className="px-4 py-2 rounded-full bg-[#E5E5E5] text-black text-sm font-bold">
        Holder
      </div>
      <div className="h-8 border-l border-dashed border-[#E5E5E5]/40" />
      <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-black/40 border border-[#E5E5E5]/25 transition-shadow duration-500 group-hover/feature:shadow-[0_0_25px_rgba(229,229,229,0.15)]">
        <SiEthereum className="text-[#E5E5E5]" />
        <span className="text-sm font-semibold text-[#E5E5E5]">
          Blockchain · DID
        </span>
      </div>
      <div className="w-2/3 h-8 border-x border-b border-dashed border-[#E5E5E5]/40 rounded-b-xl" />
      <div className="grid grid-cols-2 gap-3 w-full mt-3">
        {[
          { role: "Issuer", note: "Creates verifiable credentials", items: ["Education", "Authority", "Bank"] },
          { role: "Verifier", note: "Checks the holder's proof", items: ["University", "Online payment", "Offline payment"] },
        ].map((side) => (
          <div
            key={side.role}
            className="rounded-xl p-3 border border-dashed border-[#E5E5E5]/20 bg-black/30 text-left"
          >
            <p className="text-sm font-bold text-[#E5E5E5]">{side.role}</p>
            <p className="text-[11px] text-[#A3A3A3] mb-2">{side.note}</p>
            <ul className="space-y-1">
              {side.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-[#A3A3A3]">
                  <span className="w-1 h-1 rounded-full bg-[#E5E5E5]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

// Replaces SkeletonThree on the audit card (services_3.png "The Essential Audit" poster)
export const SkeletonAudit = () => {
  const points = [
    {
      title: "Security Assurance",
      text: "Identify vulnerabilities before deployment, safeguarding against exploits and financial losses.",
    },
    {
      title: "Trust & Credibility",
      text: "An audit shows a commitment to security, boosting confidence among users, investors and partners.",
    },
    {
      title: "Operational Integrity",
      text: "Make sure contracts behave correctly and follow industry best practices, reducing business risk.",
    },
  ];
  return (
    <div className="relative mt-8 pl-6">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#E5E5E5]/60 via-[#E5E5E5]/20 to-transparent" />
      <div className="space-y-6">
        {points.map((p) => (
          <div key={p.title} className="relative">
            <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-black border-2 border-[#E5E5E5] transition-colors duration-500 group-hover/feature:bg-[#E5E5E5]" />
            <h5 className="text-sm font-bold uppercase tracking-wider text-[#E5E5E5] mb-1">
              {p.title}
            </h5>
            <p className="text-sm text-[#A3A3A3]">{p.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Replaces SkeletonThree on the "My Stack" card (it was showing the audit poster twice)
export const SkeletonStack = () => {
  const stack = [
    { name: "Next.js", Icon: SiNextdotjs },
    { name: "TypeScript", Icon: SiTypescript },
    { name: "Tailwind", Icon: SiTailwindcss },
    { name: "Framer", Icon: SiFramer },
    { name: "Solidity", Icon: SiSolidity },
    { name: "Ethereum", Icon: SiEthereum },
    { name: "web3.js", Icon: SiWeb3Dotjs },
    { name: "Prisma", Icon: SiPrisma },
    { name: "MongoDB", Icon: SiMongodb },
    { name: "Docker", Icon: SiDocker },
  ];
  return (
    <div className="mt-8 grid grid-cols-3 sm:grid-cols-5 gap-3">
      {stack.map(({ name, Icon }) => (
        <div
          key={name}
          className="group/tool flex flex-col items-center justify-center gap-2 aspect-square rounded-xl bg-black/30 border border-[#E5E5E5]/10 transition-all duration-300 hover:bg-[#E5E5E5] hover:-translate-y-1"
        >
          <Icon className="text-2xl text-[#E5E5E5]/70 transition-colors duration-300 group-hover/tool:text-black" />
          <span className="text-[11px] text-[#A3A3A3] transition-colors duration-300 group-hover/tool:text-black">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
};
