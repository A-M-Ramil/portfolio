"use client";
import React from "react";
import { Timeline } from "@/components/ui/project_timeline";
import {
  SiNextdotjs,
  SiTypescript,
  SiSolidity,
  SiEthereum,
  SiExpress,
  SiMongodb,
  SiPrisma,
  SiTailwindcss,
  SiJsonwebtokens,
  SiWeb3Dotjs,
} from "react-icons/si";
import { AnimatedTooltip } from "../../../components/ui/animated_project_stack";

interface PhaseCardProps {
  phaseNumber: string;
  title: string;
  timeframe: string;
  tag: string;
  features: { title: string; description: string }[];
  colorVariation: 1 | 2 | 3 | 4 | 5;
}

const PhaseCard = ({
  phaseNumber,
  title,
  timeframe,
  tag,
  features,
  colorVariation,
}: PhaseCardProps) => {
  const colorConfig = {
    1: { gradient: "from-[#E5E5E5]/20 to-transparent" },
    2: { gradient: "from-[#E5E5E5]/15 to-transparent" },
    3: { gradient: "from-[#E5E5E5]/10 to-transparent" },
    4: { gradient: "from-[#E5E5E5]/5 to-transparent" },
    5: { gradient: "from-[#E5E5E5]/3 to-transparent" },
  };
  const colors = colorConfig[colorVariation] || colorConfig[1];

  return (
    <div className="group relative">
      <div
        className={`absolute -inset-4 bg-gradient-to-r ${colors.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl`}
      ></div>
      <div className="relative bg-black/40 backdrop-blur-md rounded-2xl p-7 border border-[#E5E5E5]/20 shadow-lg hover:shadow-2xl hover:border-[#E5E5E5]/40 transition-all duration-300 transform hover:-translate-y-1">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-[#E5E5E5] flex items-center justify-center shadow-lg">
                <span className="text-black font-bold text-lg">
                  {phaseNumber}
                </span>
              </div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#A3A3A3] rounded-full flex items-center justify-center border-2 border-black">
                <div className="w-2 h-2 bg-black rounded-full"></div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#E5E5E5]">{title}</h3>
              <p className="text-[#A3A3A3] font-semibold">{timeframe}</p>
            </div>
          </div>
          <div className="px-4 py-2 bg-[#E5E5E5]/10 text-[#E5E5E5] text-sm font-medium rounded-full border border-[#E5E5E5]/20">
            {tag}
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#E5E5E5]/5 rounded-xl p-4 border border-[#E5E5E5]/10 hover:bg-[#E5E5E5]/10 transition-colors"
            >
              <h4 className="font-semibold text-[#E5E5E5] mb-2">
                {feature.title}
              </h4>
              <p className="text-[#A3A3A3] text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function Project3Timeline() {
  const items = [
    { id: 1, name: "Next.js", designation: "Frontend Framework", Icon: SiNextdotjs },
    { id: 2, name: "Solidity", designation: "Smart Contract", Icon: SiSolidity },
    { id: 3, name: "Ethereum", designation: "Identity Ledger", Icon: SiEthereum },
    { id: 4, name: "Ethers.js + Web3Modal", designation: "Wallet & Contract Calls", Icon: SiWeb3Dotjs },
    { id: 5, name: "Express", designation: "REST API", Icon: SiExpress },
    { id: 6, name: "MongoDB", designation: "Off-chain Database", Icon: SiMongodb },
    { id: 7, name: "Prisma", designation: "ORM", Icon: SiPrisma },
    { id: 8, name: "JWT", designation: "Session Auth", Icon: SiJsonwebtokens },
    { id: 9, name: "TypeScript", designation: "Language", Icon: SiTypescript },
    { id: 10, name: "Tailwind CSS", designation: "Styling", Icon: SiTailwindcss },
  ];

  const phasesData: Array<{
    phaseNumber: string;
    title: string;
    timeframe: string;
    tag: string;
    colorVariation: 1 | 2 | 3 | 4 | 5;
    features: { title: string; description: string }[];
  }> = [
    {
      phaseNumber: "01",
      title: "Identity Smart Contract",
      timeframe: "On-chain Layer",
      tag: "Solidity",
      colorVariation: 1,
      features: [
        {
          title: "Person Record",
          description:
            "A Solidity struct holding name, date of birth, parents' names, NID, passport, location and marital status.",
        },
        {
          title: "Dual Indexing",
          description:
            "Every verified record is mapped by an auto-incremented ID and by email for direct lookup.",
        },
        {
          title: "Local Chain Testing",
          description:
            "Compiled with solc 0.8.13 and deployed through Truffle migrations to a local Ganache network.",
        },
      ],
    },
    {
      phaseNumber: "02",
      title: "Backend API",
      timeframe: "Off-chain Layer",
      tag: "Express + Prisma",
      colorVariation: 2,
      features: [
        {
          title: "Secure Accounts",
          description:
            "Sign-up and login endpoints with bcrypt-hashed passwords stored in MongoDB through Prisma.",
        },
        {
          title: "Token Sessions",
          description:
            "Login issues a one-hour JWT; a middleware guards the profile and personal-info routes.",
        },
        {
          title: "Session Store",
          description:
            "express-session backed by connect-mongo keeps server-side sessions alongside user data.",
        },
      ],
    },
    {
      phaseNumber: "03",
      title: "User Onboarding",
      timeframe: "Frontend",
      tag: "Next.js",
      colorVariation: 3,
      features: [
        {
          title: "Sign Up & Log In",
          description:
            "Next.js App Router flows that exchange credentials for a JWT kept on the client.",
        },
        {
          title: "Personal Information",
          description:
            "A guided form, with a date picker, where users submit the details they want verified.",
        },
        {
          title: "Profile",
          description:
            "Users can review the information they have submitted through a protected profile page.",
        },
      ],
    },
    {
      phaseNumber: "04",
      title: "Admin Verification",
      timeframe: "Trust Layer",
      tag: "Web3",
      colorVariation: 4,
      features: [
        {
          title: "Admin Dashboard",
          description:
            "Separate admin login and a tabbed dashboard listing registered users and admins.",
        },
        {
          title: "Review Modal",
          description:
            "Admins open a user's submitted details and decide whether to verify them.",
        },
        {
          title: "Commit to Chain",
          description:
            "Verifying connects the admin's wallet and writes the record to the contract in a signed transaction.",
        },
      ],
    },
    {
      phaseNumber: "05",
      title: "On-chain Lookup",
      timeframe: "Verification",
      tag: "Query",
      colorVariation: 5,
      features: [
        {
          title: "Search by Email",
          description:
            "Reads a verified identity straight from the contract using the holder's email.",
        },
        {
          title: "Search by ID",
          description:
            "Fetches any record by its on-chain ID for quick cross-checking.",
        },
        {
          title: "Proof or Revert",
          description:
            "Unknown emails revert with a custom InvalidProof error instead of returning empty data.",
        },
      ],
    },
  ];

  const data = [
    {
      title: "Project Overview",
      content: (
        <div className="space-y-10">
          <div className="relative overflow-hidden rounded-3xl bg-black/40 backdrop-blur-md p-8 md:p-10 border border-[#E5E5E5]/20 shadow-2xl">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-[#E5E5E5]/10 rounded-full border border-[#E5E5E5]/20">
                <div className="w-2 h-2 rounded-full bg-[#E5E5E5]"></div>
                <span className="text-sm font-medium text-[#E5E5E5]">
                  Decentralized Identity Project
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#E5E5E5] mb-6 leading-tight">
                Identity You Can Prove:{" "}
                <span className="text-white">ChainProof</span>
              </h1>
              <p className="text-lg text-[#A3A3A3] leading-relaxed max-w-3xl mb-8">
                ChainProof is a decentralized identity ledger. Users register and
                submit their personal details, an administrator reviews them,
                and once approved the record is written to an Ethereum smart
                contract. From then on, anyone with access can look up that
                identity by email or ID and trust that it has not been altered.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {/* No public deployment yet — ChainProof runs locally (Ganache + localhost API).
                    Uncomment and add the URL once it is hosted.
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#E5E5E5] text-black font-bold rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,229,229,0.3)] hover:-translate-y-1"
                >
                  Visit Live Site
                </a>
                */}
                <a
                  href="https://github.com/A-M-Ramil/ChainProof"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#E5E5E5] text-black font-bold rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,229,229,0.3)] hover:-translate-y-1"
                >
                  Source Code
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {phasesData.map((phase, index) => (
              <PhaseCard
                key={index}
                phaseNumber={phase.phaseNumber}
                title={phase.title}
                timeframe={phase.timeframe}
                tag={phase.tag}
                features={phase.features}
                colorVariation={phase.colorVariation}
              />
            ))}
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-black/40 backdrop-blur-md p-8 border border-[#E5E5E5]/20 shadow-lg">
            <div className="relative z-10">
              <div className="flex xl:flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-[#E5E5E5] mb-3">
                    Final Outcome: A Verifiable Identity Ledger
                  </h3>
                  <p className="text-[#A3A3A3] text-lg">
                    A working end-to-end flow, from sign-up to admin approval to
                    an immutable on-chain record that can be queried at any
                    time.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="px-4 py-2 bg-[#E5E5E5]/10 text-[#E5E5E5] font-semibold rounded-lg border border-[#E5E5E5]/20">
                    Hybrid On/Off-chain
                  </div>
                  <div className="px-4 py-2 bg-[#E5E5E5]/10 text-[#E5E5E5] font-semibold rounded-lg border border-[#E5E5E5]/20">
                    Admin-gated Verification
                  </div>
                  <div className="px-4 py-2 bg-[#E5E5E5]/10 text-[#E5E5E5] font-semibold rounded-lg border border-[#E5E5E5]/20">
                    Tamper-proof Records
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Tech Stack",
      content: (
        <div className="flex h-fit flex-row flex-wrap mb-10 w-full">
          <AnimatedTooltip items={items} />
        </div>
      ),
    },
    {
      title: "Architecture & Design",
      content: (
        <div className="space-y-8">
          <p className="text-lg text-[#A3A3A3] leading-relaxed max-w-3xl">
            ChainProof splits responsibilities between two layers: a
            conventional off-chain stack for accounts and pending submissions,
            and an Ethereum contract that only ever holds identities an admin
            has approved.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#E5E5E5]/5 backdrop-blur-sm p-6 border border-[#E5E5E5]/10 shadow-sm transition-all hover:border-[#E5E5E5]/30 hover:shadow-md">
              <h4 className="text-xl font-bold text-[#E5E5E5] mb-3">
                Off-chain: Accounts & Submissions
              </h4>
              <p className="text-[#A3A3A3] text-sm leading-relaxed mb-4">
                An Express + TypeScript API backed by MongoDB and Prisma
                handles sign-up, login, JWT-protected profile access and the
                personal-information form. Data here is still editable, a
                staging area before verification.
              </p>
              <div className="inline-block px-3 py-1 bg-[#E5E5E5]/10 text-[#E5E5E5] text-xs font-semibold rounded-full border border-[#E5E5E5]/20">
                Mutable Staging
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-[#E5E5E5]/5 backdrop-blur-sm p-6 border border-[#E5E5E5]/10 shadow-sm transition-all hover:border-[#E5E5E5]/30 hover:shadow-md">
              <h4 className="text-xl font-bold text-[#E5E5E5] mb-3">
                On-chain: Verified Identities
              </h4>
              <p className="text-[#A3A3A3] text-sm leading-relaxed mb-4">
                The ChainProof contract stores each approved person once and
                indexes it by ID and email. The frontend talks to it through a
                React context that wraps Web3Modal and ethers.js.
              </p>
              <div className="inline-block px-3 py-1 bg-[#E5E5E5]/10 text-[#E5E5E5] text-xs font-semibold rounded-full border border-[#E5E5E5]/20">
                Immutable Ledger
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Technical Deep Dive",
      content: (
        <div className="space-y-6">
          <p className="text-lg text-[#A3A3A3] leading-relaxed max-w-3xl mb-6">
            The interesting work sits where the two layers meet: proving a
            record exists, keeping sessions honest, and getting a browser
            wallet to sign the final write.
          </p>
          <div className="space-y-4">
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border border-[#E5E5E5]/10 flex flex-col md:flex-row gap-4 items-start hover:bg-[#E5E5E5]/10 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#E5E5E5]/10 flex items-center justify-center shrink-0 border border-[#E5E5E5]/20">
                <SiSolidity className="text-[#E5E5E5] text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                  Proof by Hash Comparison
                </h4>
                <p className="text-[#A3A3A3] text-sm">
                  Solidity can&apos;t compare strings directly, so the lookup
                  hashes the stored and requested emails with keccak256 and
                  compares the digests. A mismatch reverts with a custom{" "}
                  <code className="text-[#E5E5E5]">InvalidProof()</code> error,
                  which is cheaper than a revert string and makes &quot;not
                  verified&quot; an explicit outcome.
                </p>
              </div>
            </div>
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border border-[#E5E5E5]/10 flex flex-col md:flex-row gap-4 items-start hover:bg-[#E5E5E5]/10 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#E5E5E5]/10 flex items-center justify-center shrink-0 border border-[#E5E5E5]/20">
                <SiJsonwebtokens className="text-[#E5E5E5] text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                  JWT Middleware
                </h4>
                <p className="text-[#A3A3A3] text-sm">
                  Login signs a token carrying the user&apos;s email that
                  expires after an hour. A custom Express middleware reads the
                  Bearer header, verifies the token and attaches the user to
                  the request, so protected routes always act on the
                  authenticated account.
                </p>
              </div>
            </div>
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border border-[#E5E5E5]/10 flex flex-col md:flex-row gap-4 items-start hover:bg-[#E5E5E5]/10 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#E5E5E5]/10 flex items-center justify-center shrink-0 border border-[#E5E5E5]/20">
                <SiEthereum className="text-[#E5E5E5] text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                  Wallet-Signed Verification
                </h4>
                <p className="text-[#A3A3A3] text-sm">
                  All contract calls go through a single React context
                  provider. It detects an existing wallet connection, asks for
                  one when needed, and waits for each{" "}
                  <code className="text-[#E5E5E5]">addPerson</code> transaction
                  to be mined before telling the admin the user is verified.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Key Highlights",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-2xl bg-[#E5E5E5]/5 backdrop-blur-sm p-8 border border-[#E5E5E5]/10 shadow-lg group hover:-translate-y-1 transition-transform duration-300">
            <h3 className="text-2xl font-bold text-[#E5E5E5] mb-4">
              Human-in-the-loop Trust
            </h3>
            <p className="text-[#A3A3A3] mb-6">
              Nothing reaches the chain on its own. An administrator reviews
              each submission first, so the ledger only contains identities
              someone has vouched for.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-[#E5E5E5]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]"></div>
                Separate admin login and dashboard
              </li>
              <li className="flex items-center gap-2 text-sm text-[#E5E5E5]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]"></div>
                One-click verify that signs a transaction
              </li>
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-[#E5E5E5]/5 backdrop-blur-sm p-8 border border-[#E5E5E5]/10 shadow-lg group hover:-translate-y-1 transition-transform duration-300">
            <h3 className="text-2xl font-bold text-[#E5E5E5] mb-4">
              Instant Identity Lookup
            </h3>
            <p className="text-[#A3A3A3] mb-6">
              Verified identities can be pulled straight from the contract,
              with no backend in the middle, so the answer comes from the
              ledger itself.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-[#E5E5E5]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]"></div>
                Search by email or on-chain ID
              </li>
              <li className="flex items-center gap-2 text-sm text-[#E5E5E5]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]"></div>
                Read-only calls, no gas required
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "Challenges & Lessons",
      content: (
        <div className="space-y-8">
          <p className="text-lg text-[#A3A3A3] leading-relaxed max-w-3xl">
            Putting identity on a blockchain raises questions a regular web
            app never has to answer.
          </p>
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border-l-4 border-l-[#E5E5E5] border-y border-r border-[#E5E5E5]/10 hover:bg-[#E5E5E5]/10 transition-colors">
              <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                Bridging Two Sources of Truth
              </h4>
              <p className="text-[#A3A3A3] text-sm">
                The same person lives in MongoDB and on Ethereum, with
                different field names and formats. Keeping both in step meant
                using email as the shared key and mapping each field carefully
                at the moment of verification.
              </p>
            </div>
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border-l-4 border-l-[#E5E5E5] border-y border-r border-[#E5E5E5]/10 hover:bg-[#E5E5E5]/10 transition-colors">
              <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                Privacy on a Public Ledger
              </h4>
              <p className="text-[#A3A3A3] text-sm">
                Contract storage is readable by anyone, even when variables
                are marked private. The next iteration would keep raw personal
                data off-chain and store only a hash or commitment on-chain,
                so the ledger proves a record without exposing it.
              </p>
            </div>
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border-l-4 border-l-[#E5E5E5] border-y border-r border-[#E5E5E5]/10 hover:bg-[#E5E5E5]/10 transition-colors">
              <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                Wallet UX
              </h4>
              <p className="text-[#A3A3A3] text-sm">
                Admins need a connected wallet before they can verify anyone.
                Handling missing wallets, reconnecting existing accounts and
                waiting for confirmations had to feel smooth enough that the
                blockchain step didn&apos;t get in the way.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Conclusion",
      content: (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E5E5E5]/10 to-transparent p-8 md:p-12 border border-[#E5E5E5]/20 text-center backdrop-blur-sm">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#E5E5E5]/10 flex items-center justify-center mb-6 border border-[#E5E5E5]/20">
              <SiEthereum className="w-8 h-8 text-[#E5E5E5]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#E5E5E5]">
              Identity, Anchored
            </h2>
            <p className="text-lg text-[#A3A3A3] leading-relaxed">
              ChainProof shows how a familiar web stack and a smart contract
              can work together: the database handles everyday accounts, while
              the blockchain holds the final, verified word on who someone is.
            </p>
            <p className="text-md text-[#A3A3A3]/80">
              It was a hands-on lesson in where decentralization adds real
              value, and in where privacy has to be designed in from the start.
            </p>
          </div>
        </div>
      ),
    },
  ];
  return (
    <div>
      <Timeline data={data} />
    </div>
  );
}
