"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";

let registered = false;

if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Flip, Draggable, useGSAP);
  // Weighted, unhurried architectural easing used across the site.
  CustomEase.create("atelier", "M0,0 C0.22,1 0.36,1 1,1");
  CustomEase.create("curtain", "M0,0 C0.76,0 0.24,1 1,1");
  gsap.defaults({ ease: "atelier", duration: 1.2 });
  registered = true;
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, SplitText, CustomEase, Flip, Draggable, useGSAP };
