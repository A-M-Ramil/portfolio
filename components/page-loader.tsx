"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, animate, motion, useMotionValue } from "framer-motion";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";

/*
  Page transition loader.
  click internal link -> loader slides in -> navigate -> wait until the new page
  is ready (DOM committed, fonts + visible images loaded) -> loader slides away.
  It is also shown on the very first visit until the page has finished loading.
*/

const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];
const ENTER_S = 0.5; // slide-in duration before we navigate
const MIN_VISIBLE_MS = 600; // avoid a flash on fast loads
const MAX_WAIT_MS = 8000; // never keep people waiting forever
const NAV_FALLBACK_MS = 10000; // if client navigation stalls, do a full load

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

const labelFor = (path: string) => {
  const seg = path.split("/").filter(Boolean)[0];
  if (!seg) return "home";
  return seg === "contacts" ? "contact" : seg;
};

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

function waitForPageReady(timeoutMs: number) {
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));
  const fonts: Promise<unknown> = (document as any).fonts?.ready ?? Promise.resolve();
  // only eager images: lazy ones below the fold may never load until scrolled to
  const images = Promise.all(
    Array.from(document.images)
      .filter((img) => !img.complete && img.loading !== "lazy")
      .map(
        (img) =>
          new Promise<void>((r) => {
            img.addEventListener("load", () => r(), { once: true });
            img.addEventListener("error", () => r(), { once: true });
          }),
      ),
  );
  return Promise.race([Promise.all([loaded, fonts, images]), sleep(timeoutMs)]);
}

export default function PageLoader() {
  const pathname = usePathname();
  const router = useRouter();
  const [visible, setVisible] = useState(true);
  const [label, setLabel] = useState(() => labelFor(pathname ?? "/"));
  const progress = useMotionValue(0);
  const pending = useRef<{ path: string; started: number; fallback?: number } | null>(null);

  const crawl = useCallback(() => {
    // creeps towards 85% while waiting; jumps to 100% when the page is ready
    progress.set(0);
    animate(progress, 0.85, { duration: 3, ease: [0.1, 0.6, 0.3, 1] });
  }, [progress]);

  const finish = useCallback(
    async (startedAt: number) => {
      await waitForPageReady(MAX_WAIT_MS);
      const elapsed = performance.now() - startedAt;
      if (elapsed < MIN_VISIBLE_MS) await sleep(MIN_VISIBLE_MS - elapsed);
      await animate(progress, 1, { duration: 0.25, ease: "easeOut" });
      setVisible(false);
    },
    [progress],
  );

  // first visit / full reload
  useEffect(() => {
    crawl();
    finish(performance.now());
    // back/forward cache restores the old page with the loader still up
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) setVisible(false);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [crawl, finish]);

  // intercept internal link clicks
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab / window
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // files like the CV pdf
      if (normalize(url.pathname) === normalize(window.location.pathname) && url.search === window.location.search)
        return; // same page or #hash

      e.preventDefault(); // also stops next/link from navigating on its own
      const target = url.pathname + url.search + url.hash;
      setLabel(labelFor(url.pathname));
      setVisible(true);
      crawl();
      router.prefetch(target);
      const started = performance.now();
      pending.current = { path: normalize(url.pathname), started };
      window.setTimeout(() => {
        router.push(target);
        if (pending.current) {
          pending.current.fallback = window.setTimeout(() => {
            window.location.assign(target);
          }, NAV_FALLBACK_MS);
        }
      }, ENTER_S * 1000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, crawl]);

  // the new route has committed: wait for it to be ready, then reveal it
  useEffect(() => {
    const p = pending.current;
    if (!p || normalize(pathname ?? "") !== p.path) return;
    if (p.fallback) window.clearTimeout(p.fallback);
    pending.current = null;
    finish(p.started);
  }, [pathname, finish]);

  return (
    <>
      <noscript>
        <style>{`#page-loader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence initial={false}>
        {visible && (
          <motion.div
            id="page-loader"
            key="page-loader"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: ENTER_S, ease: EASE }}
            className="fixed inset-0 z-[100000] overflow-hidden bg-black flex items-center justify-center"
            aria-live="polite"
            aria-busy="true"
          >
            <FuzzyOverlay />
            <div className="relative z-10 flex flex-col items-center gap-5 font-playfair">
              <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-[#A3A3A3]">
                munim ramil
              </p>
              <motion.p
                key={label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
                className="text-5xl md:text-7xl lowercase text-[#E5E5E5] leading-none"
              >
                {label}
              </motion.p>
              <div className="mt-2 h-px w-40 md:w-56 bg-[#E5E5E5]/15 overflow-hidden">
                <motion.div style={{ scaleX: progress }} className="h-full w-full origin-left bg-[#E5E5E5]" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
