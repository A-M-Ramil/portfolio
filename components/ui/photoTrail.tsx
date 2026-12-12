"use client";
import { useAnimate } from "framer-motion";
// import React, { MouseEventHandler, ReactNode, useRef } from "react";
import React, {
  MouseEventHandler,
  ReactNode,
  TouchEventHandler,
  useEffect,
  useRef,
} from "react";

import { GiBackForth } from "react-icons/gi";

export const Trail = () => {
  return (
    <MouseImageTrail
      renderImageBuffer={50}
      rotationRange={25}
      images={[
        "/me1.jpg",
        "/experience/9.png",
        "/experience/10.png",
        "/experience/11.png",
        "/experience/12.png",
        "/experience/13.png",
        "/project/chainproof/main.png",
        "/project/crowdether/main.png",
        "/project/sendai/main.png",
        "/project/cryptix/main.png",
        "/whoamI.jpg",
      ]}
    >
      <div className="grid no-scrollbar h-[33.33vh] place-content-center">
        <p className="flex items-center gap-2 text-4xl font-bold uppercase text-neutral-400">
          <GiBackForth />
        </p>
      </div>
    </MouseImageTrail>
  );
};

const MouseImageTrail = ({
  children,
  images,
  renderImageBuffer,
  rotationRange,
}: {
  children: ReactNode;
  images: string[];
  renderImageBuffer: number;
  rotationRange: number;
}) => {
  const [scope, animate] = useAnimate();

  const lastRenderPosition = useRef({ x: 0, y: 0 });
  const imageRenderCount = useRef(0);

  const handleMouseMove: MouseEventHandler<HTMLDivElement> = (e) => {
    const rect = scope.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    const distance = calculateDistance(
      clientX,
      clientY,
      lastRenderPosition.current.x,
      lastRenderPosition.current.y,
    );

    if (distance >= renderImageBuffer) {
      lastRenderPosition.current.x = clientX;
      lastRenderPosition.current.y = clientY;

      renderNextImage(clientX, clientY);
    }
  };

  const calculateDistance = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ) => {
    const deltaX = x2 - x1;
    const deltaY = y2 - y1;

    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    return distance;
  };

  const renderNextImage = (clientX: number, clientY: number) => {
    const imageIndex = imageRenderCount.current % images.length;
    const selector = `[data-mouse-move-index="${imageIndex}"]`;

    const el = document.querySelector(selector) as HTMLElement;

    el.style.top = `${clientY}px`;
    el.style.left = `${clientX}px`;
    el.style.zIndex = imageRenderCount.current.toString();

    const rotation = Math.random() * rotationRange;

    animate(
      selector,
      {
        opacity: [0, 1],
        transform: [
          `translate(-50%, -25%) scale(0.5) ${
            imageIndex % 2
              ? `rotate(${rotation}deg)`
              : `rotate(-${rotation}deg)`
          }`,
          `translate(-50%, -50%) scale(1) ${
            imageIndex % 2
              ? `rotate(-${rotation}deg)`
              : `rotate(${rotation}deg)`
          }`,
        ],
      },
      { type: "spring", damping: 15, stiffness: 200 },
    );

    animate(
      selector,
      {
        opacity: [1, 0],
      },
      { ease: "linear", duration: 0.3, delay: 3 },
    );

    imageRenderCount.current = imageRenderCount.current + 1;
  };

  // ---- phones only (mouse/desktop behaviour above is unchanged) ----
  // drag a finger across the box to leave a trail
  const handleTouchMove: TouchEventHandler<HTMLDivElement> = (e) => {
    const t = e.touches[0];
    if (!t || !scope.current) return;
    const rect = scope.current.getBoundingClientRect();
    const x = t.clientX - rect.left;
    const y = t.clientY - rect.top;
    if (
      calculateDistance(
        x,
        y,
        lastRenderPosition.current.x,
        lastRenderPosition.current.y,
      ) >= renderImageBuffer
    ) {
      lastRenderPosition.current = { x, y };
      renderNextImage(x, y);
    }
  };

  // on small screens there is no hover, so the trail plays on its own
  const renderRef = useRef(renderNextImage);
  renderRef.current = renderNextImage;
  useEffect(() => {
    const small = window.matchMedia("(max-width: 639px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!small.matches || reduced.matches) return;
    const id = window.setInterval(() => {
      const el = scope.current as HTMLElement | null;
      if (!el || document.hidden) return;
      const { width, height } = el.getBoundingClientRect();
      const x = width * (0.2 + Math.random() * 0.6);
      const y = height * (0.3 + Math.random() * 0.4);
      renderRef.current(x, y);
    }, 1300);
    return () => window.clearInterval(id);
  }, [scope]);

  return (
    <div
      ref={scope}
      className="relative overflow-hidden"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {children}

      {images.map((img, index) => (
        <img
          className="pointer-events-none h-48 max-sm:h-32 w-auto absolute left-0 top-0 rounded-xl border-1 border-black bg-neutral-900 object-cover opacity-0"
          src={img}
          alt={`Mouse move image ${index}`}
          key={index}
          data-mouse-move-index={index}
        />
      ))}
    </div>
  );
};

export default Trail;
