import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  (window as unknown as { ScrollTrigger: typeof ScrollTrigger; gsap: typeof gsap }).ScrollTrigger = ScrollTrigger;
  (window as unknown as { ScrollTrigger: typeof ScrollTrigger; gsap: typeof gsap }).gsap = gsap;
}

export { gsap, ScrollTrigger };
