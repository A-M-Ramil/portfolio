"use client";
import React from "react";
import { Timeline } from "@/components/ui/project_timeline";
import {
  SiNextdotjs,
  SiTypescript,
  SiMysql,
  SiPrisma,
  SiGoogle,
  SiTailwindcss,
  SiDaisyui,
  SiFramer,
  SiEthereum,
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

export default function Project4Timeline() {
  const items = [
    { id: 1, name: "Next.js 14", designation: "App Router & Server Actions", Icon: SiNextdotjs },
    { id: 2, name: "TypeScript", designation: "Language", Icon: SiTypescript },
    { id: 3, name: "MySQL", designation: "Database", Icon: SiMysql },
    { id: 4, name: "Prisma", designation: "ORM & Migrations", Icon: SiPrisma },
    { id: 5, name: "NextAuth + Google", designation: "OAuth Sign-in", Icon: SiGoogle },
    { id: 6, name: "Tailwind CSS", designation: "Styling", Icon: SiTailwindcss },
    { id: 7, name: "daisyUI", designation: "Themes & Components", Icon: SiDaisyui },
    { id: 8, name: "Framer Motion", designation: "Animations", Icon: SiFramer },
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
      title: "Data Model",
      timeframe: "1 Dec 2023",
      tag: "Schema Design",
      colorVariation: 1,
      features: [
        {
          title: "Wallet-keyed Customers",
          description:
            "Customers identified by a unique public key, laying the groundwork for crypto-native accounts.",
        },
        {
          title: "Events & Tickets",
          description:
            "Concert and Sports tables with venue, schedule, price and seat capacity, plus a shared Ticket table.",
        },
        {
          title: "Platform Owner",
          description:
            "An Owner record keyed by public key to receive ticket payments.",
        },
      ],
    },
    {
      phaseNumber: "02",
      title: "Authentication",
      timeframe: "6 Dec 2023",
      tag: "OAuth",
      colorVariation: 2,
      features: [
        {
          title: "Google Sign-in",
          description:
            "NextAuth with the Google provider for one-click login.",
        },
        {
          title: "Prisma Adapter",
          description:
            "Accounts, sessions and verification tokens persisted to MySQL through the official adapter.",
        },
        {
          title: "Session-aware UI",
          description:
            "The navbar reads the server session to show the user's avatar and a sign-in or sign-out menu.",
        },
      ],
    },
    {
      phaseNumber: "03",
      title: "Ticket Model Refinement",
      timeframe: "8 - 10 Dec 2023",
      tag: "Iteration",
      colorVariation: 3,
      features: [
        {
          title: "Leaner Tickets",
          description:
            "Removed per-seat and ticket-code columns to keep the first version simple.",
        },
        {
          title: "Concert or Sport",
          description:
            "A ticket points to either event type through nullable relations with safe SET NULL deletes.",
        },
        {
          title: "Owned by Users",
          description:
            "Tickets re-linked from wallet customers to signed-in users, with cascading deletes.",
        },
      ],
    },
    {
      phaseNumber: "04",
      title: "Event Browsing & Search",
      timeframe: "11 Dec 2023",
      tag: "Frontend",
      colorVariation: 4,
      features: [
        {
          title: "Category Pages",
          description:
            "Server components that load concerts and sports straight from the database.",
        },
        {
          title: "Unified Search",
          description:
            "A server action searches names, venues, artists and teams across both event types.",
        },
        {
          title: "Protected Checkout",
          description:
            "The ticket route redirects signed-out visitors to sign in before they can continue.",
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
                  E-Ticketing Platform · December 2023
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#E5E5E5] mb-6 leading-tight">
                Get Tickets Anywhere:{" "}
                <span className="text-white">CrypTix</span>
              </h1>
              <p className="text-lg text-[#A3A3A3] leading-relaxed max-w-3xl mb-8">
                CrypTix is an e-ticketing platform for concerts and sports
                events, built around the idea of paying with cryptocurrency.
                &quot;Be Safe. Use Crypto.&quot; This version delivers the
                foundation: a relational event catalogue, Google sign-in,
                cross-category search and a data model that is ready for
                wallet-based customers.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {/* No public deployment yet — CrypTix runs locally (MySQL on localhost).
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
                  href="https://github.com/A-M-Ramil/CrypTix1"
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
                    Outcome: A Ticketing Foundation in Ten Days
                  </h3>
                  <p className="text-[#A3A3A3] text-lg">
                    From the first schema on 1 December to the first push on
                    11 December: a working catalogue, authentication and
                    search, with ten migrations tracing how the data model
                    evolved.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="px-4 py-2 bg-[#E5E5E5]/10 text-[#E5E5E5] font-semibold rounded-lg border border-[#E5E5E5]/20">
                    Server Components
                  </div>
                  <div className="px-4 py-2 bg-[#E5E5E5]/10 text-[#E5E5E5] font-semibold rounded-lg border border-[#E5E5E5]/20">
                    Google OAuth
                  </div>
                  <div className="px-4 py-2 bg-[#E5E5E5]/10 text-[#E5E5E5] font-semibold rounded-lg border border-[#E5E5E5]/20">
                    10 Schema Migrations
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
            CrypTix leans on the Next.js 14 App Router: pages are server
            components that query MySQL directly through Prisma, so there is no
            separate API layer to maintain.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#E5E5E5]/5 backdrop-blur-sm p-6 border border-[#E5E5E5]/10 shadow-sm transition-all hover:border-[#E5E5E5]/30 hover:shadow-md">
              <h4 className="text-xl font-bold text-[#E5E5E5] mb-3">
                Server-first Pages
              </h4>
              <p className="text-[#A3A3A3] text-sm leading-relaxed mb-4">
                Concert, sports and search pages fetch on the server and
                stream finished HTML. Forms such as search use Server Actions,
                keeping database access out of the browser entirely.
              </p>
              <div className="inline-block px-3 py-1 bg-[#E5E5E5]/10 text-[#E5E5E5] text-xs font-semibold rounded-full border border-[#E5E5E5]/20">
                App Router
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-[#E5E5E5]/5 backdrop-blur-sm p-6 border border-[#E5E5E5]/10 shadow-sm transition-all hover:border-[#E5E5E5]/30 hover:shadow-md">
              <h4 className="text-xl font-bold text-[#E5E5E5] mb-3">
                Relational Event Model
              </h4>
              <p className="text-[#A3A3A3] text-sm leading-relaxed mb-4">
                Concerts and sports keep their own fields (artist versus two
                teams) but share one Ticket table. Wallet-keyed Customer and
                Owner tables sit alongside the OAuth user model for the crypto
                payment flow.
              </p>
              <div className="inline-block px-3 py-1 bg-[#E5E5E5]/10 text-[#E5E5E5] text-xs font-semibold rounded-full border border-[#E5E5E5]/20">
                MySQL + Prisma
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
            A few decisions shaped how the app fits together.
          </p>
          <div className="space-y-4">
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border border-[#E5E5E5]/10 flex flex-col md:flex-row gap-4 items-start hover:bg-[#E5E5E5]/10 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#E5E5E5]/10 flex items-center justify-center shrink-0 border border-[#E5E5E5]/20">
                <SiNextdotjs className="text-[#E5E5E5] text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                  One Search, Two Event Types
                </h4>
                <p className="text-[#A3A3A3] text-sm">
                  The search form posts to a Server Action that redirects to a
                  query URL. The results page then runs two Prisma queries,
                  matching concerts on name, venue or artist and sports on
                  name, venue or either team, and renders both lists newest
                  first.
                </p>
              </div>
            </div>
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border border-[#E5E5E5]/10 flex flex-col md:flex-row gap-4 items-start hover:bg-[#E5E5E5]/10 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#E5E5E5]/10 flex items-center justify-center shrink-0 border border-[#E5E5E5]/20">
                <SiGoogle className="text-[#E5E5E5] text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                  OAuth with a Database Adapter
                </h4>
                <p className="text-[#A3A3A3] text-sm">
                  NextAuth&apos;s Prisma adapter stores accounts and sessions
                  in MySQL, so tickets can reference a real user row. Server
                  components call <code className="text-[#E5E5E5]">getServerSession</code>{" "}
                  to protect routes before rendering.
                </p>
              </div>
            </div>
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border border-[#E5E5E5]/10 flex flex-col md:flex-row gap-4 items-start hover:bg-[#E5E5E5]/10 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#E5E5E5]/10 flex items-center justify-center shrink-0 border border-[#E5E5E5]/20">
                <SiPrisma className="text-[#E5E5E5] text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                  Migration-driven Schema
                </h4>
                <p className="text-[#A3A3A3] text-sm">
                  Every schema change went through Prisma Migrate, giving a
                  versioned history of the database, from the first wallet
                  tables to the final user-owned tickets.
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
              A Mood for Every Category
            </h3>
            <p className="text-[#A3A3A3] mb-6">
              Each section has its own daisyUI theme, so browsing concerts
              feels different from checking match fixtures.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-[#E5E5E5]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]"></div>
                Luxury landing, retro concerts, lemonade sports
              </li>
              <li className="flex items-center gap-2 text-sm text-[#E5E5E5]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]"></div>
                Expandable event cards with prices in Taka
              </li>
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-[#E5E5E5]/5 backdrop-blur-sm p-8 border border-[#E5E5E5]/10 shadow-lg group hover:-translate-y-1 transition-transform duration-300">
            <h3 className="text-2xl font-bold text-[#E5E5E5] mb-4">
              Scroll-driven Motion
            </h3>
            <p className="text-[#A3A3A3] mb-6">
              Event cards scale and fade in as they enter the viewport, using
              Framer Motion scroll progress and spring transitions.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-[#E5E5E5]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]"></div>
                useScroll + useTransform reveals
              </li>
              <li className="flex items-center gap-2 text-sm text-[#E5E5E5]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E5E5E5]"></div>
                Spring-animated open and close states
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      title: "Challenges & What's Next",
      content: (
        <div className="space-y-8">
          <p className="text-lg text-[#A3A3A3] leading-relaxed max-w-3xl">
            The migration history records the decisions I had to rethink along
            the way.
          </p>
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border-l-4 border-l-[#E5E5E5] border-y border-r border-[#E5E5E5]/10 hover:bg-[#E5E5E5]/10 transition-colors">
              <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                Wallet Identity vs. Familiar Login
              </h4>
              <p className="text-[#A3A3A3] text-sm">
                The first schema tied every user to a wallet public key. To
                make sign-up easy, ownership moved to Google accounts, leaving
                the wallet tables ready for when payments arrive.
              </p>
            </div>
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border-l-4 border-l-[#E5E5E5] border-y border-r border-[#E5E5E5]/10 hover:bg-[#E5E5E5]/10 transition-colors">
              <h4 className="font-bold text-lg text-[#E5E5E5] mb-2">
                One Ticket, Two Kinds of Event
              </h4>
              <p className="text-[#A3A3A3] text-sm">
                Letting a single Ticket table belong to either a concert or a
                sports match took a few attempts at nullable foreign keys and
                delete behaviour before it settled.
              </p>
            </div>
            <div className="bg-[#E5E5E5]/5 backdrop-blur-sm rounded-xl p-6 border-l-4 border-l-[#E5E5E5] border-y border-r border-[#E5E5E5]/10 hover:bg-[#E5E5E5]/10 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <SiEthereum className="text-[#E5E5E5] text-lg" />
                <h4 className="font-bold text-lg text-[#E5E5E5]">
                  Next: Crypto Checkout
                </h4>
              </div>
              <p className="text-[#A3A3A3] text-sm">
                The planned next step is the payment itself: connecting a
                wallet at checkout, paying the platform owner&apos;s address,
                decrementing available seats and recording each ticket against
                its buyer.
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
              <svg
                className="w-8 h-8 text-[#E5E5E5]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                ></path>
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#E5E5E5]">
              Where It Started
            </h2>
            <p className="text-lg text-[#A3A3A3] leading-relaxed">
              CrypTix was where I first put together server components, OAuth
              and a migrated relational schema in a single Next.js app.
            </p>
            <p className="text-md text-[#A3A3A3]/80">
              The ideas behind it, wallet-based identity and trustless
              payments, are ones I explore further in CrowdEther and
              ChainProof.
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
