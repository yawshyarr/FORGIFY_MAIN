import { NoiseBackground } from "@/components/ui/noise-background";
import Link from "next/link";

export default function NoiseBackgroundDemo() {
  return (
    <div className="flex justify-center">
      <NoiseBackground
        containerClassName="w-fit p-1.5 rounded-full"
        gradientColors={[
          "rgb(0, 153, 255)",
          "rgb(56, 189, 248)",
          "rgb(99, 102, 241)",
        ]}
      >
        <Link
          href="/analyze"
          className="flex items-center gap-2.5 h-full w-full cursor-pointer rounded-full bg-linear-to-r from-neutral-100 via-neutral-100 to-white px-6 py-2.5 font-sans text-[13.5px] font-semibold text-black shadow-[0px_2px_0px_0px_var(--color-neutral-50)_inset,0px_0.5px_1px_0px_var(--color-neutral-400)] transition-all duration-100 active:scale-98 dark:from-black dark:via-black dark:to-neutral-900 dark:text-white dark:shadow-[0px_1px_0px_0px_var(--color-neutral-950)_inset,0px_1px_0px_0px_var(--color-neutral-800)]"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-[#38bdf8]">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2M4 12h16" />
          </svg>
          <span>Scan Document</span>
          <span className="text-[#38bdf8]">&rarr;</span>
        </Link>
      </NoiseBackground>
    </div>
  );
}
