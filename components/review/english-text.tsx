import type { ReactNode } from "react";

/** Marks teacher-only English beside the Malay that students read. */
export function EnglishText({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div lang="en" className={`border-l-[3px] border-sky-300 pl-2.5 text-sky-950 ${className}`}>
      <span className="mr-1.5 rounded bg-sky-100 px-1 py-px text-[10px] font-bold text-sky-900">EN</span>
      {children}
    </div>
  );
}
