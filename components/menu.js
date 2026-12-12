"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import "./menu.css";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";
import { SlSocialGithub, SlSocialFacebook, SlSocialLinkedin } from "react-icons/sl";
import { SiX } from "react-icons/si";
import FlipLink from "@/components/ui/zoop";
import FlipLinkOnly from "@/components/ui/zoop-only";

/* Old order (Contact before Experience):
const menuLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/services", label: "Services" },
  { path: "/contacts", label: "Contact" },
  { path: "/experience", label: "Experience" },
];
*/
const menuLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/experience", label: "Experience" },
  { path: "/projects", label: "Projects" },
  { path: "/services", label: "Services" },
  { path: "/contacts", label: "Contact" },
];

const CONTACT_EMAIL = "amramil.amr@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`;
const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

const isActive = (pathname, path) =>
  path === "/" ? pathname === "/" : pathname?.startsWith(path);

export default function Menu() {
  const container = useRef();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [time, setTime] = useState("");
  // phones: the top bar gets a frosted background once the page has scrolled
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // live Dhaka time for the bottom-right corner of the overlay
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
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  // Escape closes the menu; the page behind doesn't scroll while it's open
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  const toggleMenu = async () => {
    setMenuOpen(!menuOpen);
  };

  const tl = useRef();

  useGSAP(
    () => {
      gsap.set(".menu-link-item-holder", { y: 75 });
      tl.current = gsap
        .timeline({ paused: true })
        .to(".menu-overlay", {
          duration: 1.75,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
          ease: "power4.inOut",
        })

        .to(".menu-link-item-holder", {
          duration: 1.5,
          y: 0,
          stagger: 0.1,
          ease: "power4.out",
          delay: -0.75,
        });
    },
    { scope: container },
  );

  useEffect(() => {
    if (menuOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  }, [menuOpen]);

  return (
    // <div className="menu-container z-auto " ref={container}>
    <div className="menu-container z-auto font-playfair" ref={container}>
      {/* <div className="menu-bar z-50"> */}
      {/* <div className="menu-bar z-50 mix-blend-difference"> */}
      {/* colour inversion stays on tablet/desktop; on phones it is a frosted bar instead */}
      <div
        className={`menu-bar z-50 max-sm:!z-[100] sm:mix-blend-difference max-sm:transition-[background-color,border-color,backdrop-filter] max-sm:duration-300 max-sm:border-b ${
          scrolled
            ? "max-sm:bg-black/70 max-sm:backdrop-blur-md max-sm:border-[#E5E5E5]/10"
            : "max-sm:border-transparent"
        }`}
      >
        {/* <div className="menu-logo z-9 text-1xl text-white">
          <FlipLink href={"/"}>Home</FlipLink>
        </div> */}
        <div className="menu-logo z-9 text-lg md:text-xl text-white">
          <FlipLink href={"/"} className="font-normal tracking-wide" lineHeight={1}>
            {/* munim ramil */}
            home
          </FlipLink>
        </div>
        {/* <div className="menu-open z-9  text-white" onClick={toggleMenu}> */}
        <div className="menu-open z-9 text-lg md:text-xl text-white" onClick={toggleMenu}>
          <FlipLinkOnly className="font-normal tracking-wide" lineHeight={1}>Menu</FlipLinkOnly>
        </div>
      </div>
      <div className="menu-overlay z-9 bg-third overflow-hidden">
        <FuzzyOverlay />
        <div className="menu-overlay-bar z-9">
          {/* <div className="menu-logo text-1xl text-white">
            <FlipLink href={"/"}>Home</FlipLink>
          </div> */}
          <div className="menu-logo text-lg md:text-xl text-white" onClick={toggleMenu}>
            <FlipLink href={"/"} className="font-normal tracking-wide" lineHeight={1}>
              {/* munim ramil */}
              home
            </FlipLink>
          </div>
          {/* <div className="menu-logo text-1xl text-white" onClick={toggleMenu}> */}
          <div className="menu-logo text-lg md:text-xl text-white" onClick={toggleMenu}>
            <FlipLinkOnly className="font-normal tracking-wide" lineHeight={1}>Close</FlipLinkOnly>
          </div>
        </div>
        {/* Big outlined ✕ removed (the "Close" button in the top bar does the same).
            The empty div stays so the overlay columns keep their layout.
        <div className="menu-close-icon text-white" onClick={toggleMenu}>
          <p>&#x2715;</p>
        </div>
        */}
        <div className="menu-close-icon" aria-hidden="true"></div>
        <div className="menu-copy md:px-[2em] md:py-[2em] ">
          {/* <div className="menu-links"> */}
          <div className="menu-links group/links pb-10 md:pb-14">
            {/* Old links (no active-page marker, default font):
            {menuLinks.map((link, index) => (
              <div className="menu-link-item" key={index}>
                <div
                  className="menu-link-item-holder text-[14vw] sm:text-[10vw] md:text-[7vw] lg:text-[5vw]"
                  onClick={toggleMenu}
                >
                  <FlipLink href={link.path}>{link.label}</FlipLink>
                </div>
              </div>
            ))}
            */}
            {menuLinks.map((link, index) => {
              const active = isActive(pathname, link.path);
              return (
                <div className="menu-link-item" key={index}>
                  <div
                    className={`menu-link-item-holder flex items-center gap-3 md:gap-5 text-[min(14vw,8vh)] sm:text-[min(10vw,8vh)] md:text-[min(7vw,8vh)] lg:text-[min(5vw,8vh)] max-sm:!text-[11.5vw] transition-opacity duration-300 group-hover/links:opacity-30 hover:!opacity-100 ${
                      active ? "opacity-40" : "opacity-100"
                    }`}
                    onClick={toggleMenu}
                  >
                    <span className="w-6 md:w-8 shrink-0 text-[10px] md:text-xs tracking-[0.2em] text-[#A3A3A3]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {active && (
                      <span className="h-2 w-2 md:h-3 md:w-3 rounded-full bg-[#E5E5E5] shrink-0" />
                    )}
                    <FlipLink
                      href={link.path}
                      className="font-normal tracking-wide"
                      lineHeight={1.15}
                    >
                      {link.label}
                    </FlipLink>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Socials list + email text moved into <MenuInfoList /> (bottom of this file).
              To go back to it, swap <MenuInfoIcons /> for <MenuInfoList />. */}
          <MenuInfoIcons />
        </div>
        {/* <div className="menu-preview text-white"></div> */}
        {/* Previous version (Research Assistant line removed):
        <div className="menu-preview relative z-10 text-[#A3A3A3] text-xs md:text-sm tracking-wide">
          <p className="text-right">
            Research Assistant @ BRACU
            <br />
            Dhaka, Bangladesh{time && ` · ${time}`}
          </p>
        </div>
        */}
        {/* hidden on phones: this column took half the overlay width and cut off "Let's talk" */}
        <div className="menu-preview pointer-events-none text-[#A3A3A3] text-xs md:text-sm tracking-wide max-sm:!hidden">
          <p className="text-right">
            Dhaka, Bangladesh{time && ` · ${time}`}
            <br />
            &copy; {new Date().getFullYear()} Munim Ramil
          </p>
        </div>
      </div>
    </div>
  );
}

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/amramil", icon: <SlSocialLinkedin /> },
  { label: "GitHub", href: "https://github.com/A-M-Ramil", icon: <SlSocialGithub /> },
  { label: "X", href: "https://x.com/A_M_Ramil", icon: <SiX /> },
  { label: "Facebook", href: "https://www.facebook.com/ahammodmunim.ramil", icon: <SlSocialFacebook /> },
];

const pillLight =
  "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm md:text-base uppercase tracking-wide bg-[#E5E5E5] text-black border border-[#E5E5E5] transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,229,229,0.3)]";
const pillGlass =
  "inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm md:text-base uppercase tracking-wide bg-[#E5E5E5]/5 text-[#E5E5E5]/70 border border-[#E5E5E5]/20 transition-all duration-300 hover:bg-[#E5E5E5]/10 hover:text-white hover:border-[#E5E5E5]/40";

// Bottom of the menu: round glass icons + Resume pill on the left, "Let's talk" on the right.
function MenuInfoIcons() {
  return (
    <div className="menu-info flex-wrap items-end justify-between gap-6">
      <div className="flex flex-wrap items-center gap-3">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            {...NEW_TAB}
            aria-label={s.label}
            className="group/icon relative grid place-content-center h-11 w-11 md:h-12 md:w-12 rounded-full text-lg md:text-xl bg-[#E5E5E5]/5 text-[#E5E5E5]/60 border border-[#E5E5E5]/15 transition-all duration-300 hover:bg-[#E5E5E5]/10 hover:text-white hover:border-[#E5E5E5]/40 hover:-translate-y-0.5"
          >
            {s.icon}
            <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 text-xs uppercase tracking-wide bg-[#E5E5E5] text-black opacity-0 translate-y-1 transition-all duration-200 group-hover/icon:opacity-100 group-hover/icon:translate-y-0">
              {s.label}
            </span>
          </a>
        ))}
        <a href="/AhammodMunimRamil_CV.pdf" {...NEW_TAB} className={`${pillGlass} ml-1`}>
          Resume &#8599;
        </a>
      </div>
      <a href={GMAIL_COMPOSE} {...NEW_TAB} className={pillLight}>
        Let&apos;s talk &#8599;
      </a>
    </div>
  );
}

// Previous version of the bottom of the menu: vertical list of socials + email text.
function MenuInfoList() {
  return (
    <div className="menu-info ">
      <div className="menu-info-col h-full  ">
        <div className="w-fit flex flex-col gap-y-2 xl:text-[2vw] h-fit text-white">
          {/* Old (opened in the same tab, bd.linkedin URL):
          <FlipLink href="https://x.com/A_M_Ramil">X &#8599;</FlipLink>
          <FlipLink href="https://github.com/A-M-Ramil">
            GitHub &#8599;
          </FlipLink>
          <FlipLink href="https://www.facebook.com/ahammodmunim.ramil">
            Facebook&#8599;
          </FlipLink>
          <FlipLink href="https://bd.linkedin.com/in/amramil">
            LinkedIn &#8599;
          </FlipLink>
          */}
          <FlipLink href="https://x.com/A_M_Ramil" {...NEW_TAB} className="font-normal tracking-wide">X &#8599;</FlipLink>
          <FlipLink href="https://github.com/A-M-Ramil" {...NEW_TAB} className="font-normal tracking-wide">
            GitHub &#8599;
          </FlipLink>
          <FlipLink href="https://www.facebook.com/ahammodmunim.ramil" {...NEW_TAB} className="font-normal tracking-wide">
            Facebook &#8599;
          </FlipLink>
          <FlipLink href="https://www.linkedin.com/in/amramil" {...NEW_TAB} className="font-normal tracking-wide">
            LinkedIn &#8599;
          </FlipLink>
          <FlipLink
            href="/AhammodMunimRamil_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume &#8599;
          </FlipLink>
        </div>
      </div>
      <div className="menu-info-col  ">
        <div className="w-fit flex flex-col gap-y-2  xl:text-[2vw] h-fit text-white">
          {/* Old (plain text, not clickable; phone number removed from the site):
          <FlipLinkOnly>amramil.amr@gmail.com</FlipLinkOnly>
          <FlipLinkOnly>+880 1755 219197</FlipLinkOnly>
          */}
          <FlipLink href={GMAIL_COMPOSE} {...NEW_TAB} className="font-normal tracking-wide">
            {CONTACT_EMAIL}
          </FlipLink>
        </div>
      </div>
    </div>
  );
}
