"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Milestone } from "lucide-react";

interface ExperienceItem {
  number: number;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  accent: string;
}

const experiences: ExperienceItem[] = [
  {
    number: 1,
    role: "React & React Native Developer",
    company: "Chaniscript Labs Pvt Ltd, Tenkasi",
    period: "Jun 2024 - Jun 2026",
    type: "Full-time",
    description:
      "Building and maintaining cross-platform mobile and web products with React Native and React, from shared component systems to production releases.",
    highlights: [
      "Developed reusable React Native components for iOS and Android",
      "Integrated REST APIs with authenticated state management",
      "Improved app performance by reducing unnecessary re-renders",
    ],
    accent: "from-blue-500 to-cyan-400",
  },
  {
    number: 2,
    role: "React Native Developer",
    company: "Freelance",
    period: "Jul 2026 - Sep 2026",
    type: "Freelance",
    description:
      "Delivered mobile apps for clients end to end, collaborating directly on scope, UI implementation, and store-ready builds.",
    highlights: [
      "Shipped client apps from requirements to release",
      "Translated Figma designs into responsive screens",
      "Handled bug fixes, updates, and native module integration",
    ],
    accent: "from-purple-500 to-indigo-400",
  },
  {
    number: 3,
    role: "React Native Developer",
    company: "Saras Web Solutions, Madurai",
    period: "Sep 2026 — Present",
    type: "Full-time",
    description:
      "Worked on production mobile applications, focusing on UI behavior, API integration, and smooth user experiences.",
    highlights: [
      "Implemented screens and navigation flows in React Native",
      "Connected apps to backend services and authentication",
      "Supported QA and release preparation across builds",
    ],
    accent: "from-amber-500 to-orange-400",
  },
];

function TimelineRow({ item }: { item: ExperienceItem }) {
  const rowRef = useRef(null);
  const isRowInView = useInView(rowRef, { once: true, margin: "-10% 0px" });

  return (
    <div ref={rowRef} className="relative pl-16 md:pl-20 pb-10 last:pb-0">
      <motion.div
        initial={{ scale: 0 }}
        animate={isRowInView ? { scale: 1 } : {}}
        transition={{ type: "spring", stiffness: 260, delay: 0.1 }}
        className={`absolute left-6 -translate-x-1/2 top-6 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black border border-white/15 bg-gradient-to-br ${item.accent} p-[1.5px] z-20 shadow-[0_0_20px_rgba(59,130,246,0.2)]`}
      >
        <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center">
          <span className="text-sm md:text-base font-bold font-mono text-white tabular-nums">
            {String(item.number).padStart(2, "0")}
          </span>
        </div>
      </motion.div>

      <motion.article
        initial={{ opacity: 0, x: -30 }}
        animate={isRowInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="glass-card rounded-2xl p-5 md:p-6 relative overflow-hidden group"
      >
        <div
          className={`absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b ${item.accent}`}
        />

        <div className="absolute -right-2 -top-6 text-[7rem] md:text-[9rem] font-extrabold font-mono leading-none text-white/[0.03] group-hover:text-white/[0.055] transition-colors duration-500 pointer-events-none select-none">
          {String(item.number).padStart(2, "0")}
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest bg-gradient-to-r ${item.accent} bg-clip-text text-transparent`}
              >
                <Milestone size={13} className="text-zinc-400" />
                Step {item.number} of {experiences.length}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-zinc-500">
                {item.type}
              </span>
            </div>

            <div>
              <h3 className="text-lg md:text-xl font-bold text-white">
                {item.role}
              </h3>
              <div className="flex items-center gap-2 mt-1 text-sm text-zinc-400">
                <Briefcase size={14} className="text-blue-400" />
                <span className="font-medium text-zinc-300">
                  {item.company}
                </span>
              </div>
            </div>

            <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed max-w-2xl">
              {item.description}
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 whitespace-nowrap bg-white/[0.03] border border-white/5 rounded-full px-3 py-1.5">
            <Calendar size={12} className="text-purple-400" />
            {item.period}
          </div>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {item.highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-start gap-2 text-[11px] text-zinc-400 font-light"
            >
              <CheckCircle2
                size={13}
                className="mt-0.5 shrink-0 text-green-400/80"
              />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </motion.article>
    </div>
  );
}

export default function Experience() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const lineHeight = useTransform(
    scrollYProgress,
    [0.05, 0.95],
    ["0%", "100%"],
  );
  const isInView = useInView(containerRef, { once: true, margin: "-10% 0px" });

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-24 px-6 md:px-12 relative flex flex-col items-center justify-center overflow-hidden border-t border-white/5 bg-zinc-950/20"
    >
      <div className="absolute left-1/4 top-1/3 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-5xl z-10">
        <div className="text-center mb-20 space-y-2">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-blue-500"
          >
            Timeline
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight"
          >
            Professional Experience
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-24 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
          />
        </div>

        <div className="relative w-full">
          <div className="absolute left-6 -translate-x-1/2 top-6 bottom-10 w-[2px] bg-zinc-800/60 rounded-full" />

          <div className="absolute left-6 -translate-x-1/2 top-6 bottom-10 w-[2px] rounded-full overflow-hidden">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-amber-500 origin-top"
            />
          </div>

          <div>
            {experiences.map((item) => (
              <TimelineRow key={item.number} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
