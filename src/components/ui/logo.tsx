import React from "react";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LogoIconProps extends React.SVGProps<SVGSVGElement> {}

export function LogoIcon({ className, ...props }: LogoIconProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full h-full", className)}
      {...props}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0284c7" /> {/* sky-600 */}
          <stop offset="100%" stopColor="#06b6d4" /> {/* cyan-500 */}
        </linearGradient>
        <linearGradient id="logo-gradient-light" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e0f2fe" /> {/* sky-100 */}
        </linearGradient>
      </defs>
      
      {/* Outer orbits representing Global */}
      <path
        d="M10 50 A40 25 0 1 0 90 50 A40 25 0 1 0 10 50"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        transform="rotate(-30 50 50)"
      />
      <path
        d="M10 50 A40 25 0 1 0 90 50 A40 25 0 1 0 10 50"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        transform="rotate(30 50 50)"
        opacity="0.6"
      />
      
      {/* Central Medical Cross */}
      <path
        d="M42 32 H58 V42 H68 V58 H58 V68 H42 V58 H32 V42 H42 V32 Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  badgeClassName?: string;
  isLink?: boolean;
  href?: string;
}

export function Logo({
  className,
  iconClassName,
  textClassName,
  badgeClassName,
  isLink = true,
  href = "/",
}: LogoProps) {
  const content = (
    <>
      <span className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0", iconClassName)}>
        <LogoIcon className="w-6 h-6 text-sky-600" />
      </span>
      <div className="leading-none">
        <span className={cn("block font-extrabold text-lg text-slate-900 tracking-tight", textClassName)}>
          TVARUS
        </span>
        <span className={cn("block text-[10px] font-semibold text-sky-600 uppercase tracking-widest -mt-0.5", badgeClassName)}>
          Global
        </span>
      </div>
    </>
  );

  if (isLink) {
    return (
      <Link href={href} className={cn("flex items-center gap-2.5 group", className)}>
        {content}
      </Link>
    );
  }

  return (
    <div className={cn("flex items-center gap-2.5 group", className)}>
      {content}
    </div>
  );
}
