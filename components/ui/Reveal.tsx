"use client";
import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, reducedMotion } from "@/lib/gsap";

type Props = { children: ReactNode; className?: string; as?: ElementType; y?: number; delay?: number; stagger?: number };

// Fades/lifts its direct children in when scrolled into view. useGSAP reverts on unmount.
export default function Reveal({ children, className, as: Tag = "div", y = 24, delay = 0, stagger = 0.08 }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.fromTo(ref.current!.children, { autoAlpha: 0, y }, {
        autoAlpha: 1, y: 0, delay, stagger,
        scrollTrigger: { trigger: ref.current, start: "top 80%" },
      });
    },
    { scope: ref },
  );
  return <Tag ref={ref} className={className} data-reveal>{children}</Tag>;
}
