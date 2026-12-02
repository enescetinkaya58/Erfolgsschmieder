"use client";

import Link from "next/link";
import { motion } from "motion/react";
import BrandLogo from "@/components/BrandLogo";

export function ProgressBar({
  progress,
  label,
}: {
  progress: number;
  label: string;
}) {
  return (
    <div className="w-full bg-white/5 sticky top-0 z-10 backdrop-blur-md">
      <div className="wrap py-4 flex items-center justify-between">
        <Link
          href="/"
          aria-label="360 Wealth & Performance – Startseite"
        >
          <BrandLogo variant="light" height={36} />
        </Link>
        <span className="text-xs text-soft tracking-widest uppercase tabular-nums">
          {label}
        </span>
      </div>
      <div className="h-1 bg-white/5 relative overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-accent via-accent-light to-accent-light"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
        />
      </div>
    </div>
  );
}
