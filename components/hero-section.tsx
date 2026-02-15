"use client";

import { motion } from "framer-motion";

import { Header } from "@/components/header";
import { type UploadStage, UploadWidget } from "@/components/upload-widget";

type HeroSectionProps = {
  onSimulateUpload: () => void;
  progress: number;
  scanMessage: string;
  stage: UploadStage;
};

const SYLLABUS_BRANDS = ["UBA", "USP", "UNAM", "UBA", "USP", "UNAM"] as const;

export function HeroSection({
  onSimulateUpload,
  progress,
  scanMessage,
  stage,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#020617] px-5 pb-8 pt-28 shadow-[0_40px_90px_-45px_rgba(0,0,0,0.9)] sm:px-8 sm:pt-32 lg:px-10">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
        animate={{ x: [0, 60, -20, 0], y: [0, 50, 20, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl"
        animate={{ x: [0, -70, 10, 0], y: [0, 30, -30, 0], scale: [1.1, 0.95, 1.05, 1.1] }}
        transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
        animate={{ x: [0, 70, 0], y: [0, -35, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 26, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Header />
      </motion.div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          className="space-y-6"
        >
          <p className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 backdrop-blur-xl">
            Clinical Glass Interface
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl xl:text-6xl">
            The Operating System for your{" "}
            <span className="font-serif text-sky-100">Medical Degree</span>.
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            Stop drowning in PDFs. Start actively recalling.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.12 }}
          className="relative [perspective:1700px]"
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -inset-10 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.35),transparent_60%)] blur-3xl"
            animate={{ opacity: [0.45, 0.8, 0.45], scale: [0.98, 1.06, 0.98] }}
            transition={{ duration: 3.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-3 backdrop-blur-xl shadow-[0_45px_110px_-55px_rgba(14,165,233,0.95)] [transform:rotateX(8deg)_rotateY(-8deg)] transition-transform duration-500 hover:[transform:rotateX(4deg)_rotateY(-4deg)] md:p-4">
            <div className="mb-3 flex items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2">
              <span className="inline-flex size-2 rounded-full bg-cyan-400" />
              <span className="inline-flex size-2 rounded-full bg-sky-400/70" />
              <span className="inline-flex size-2 rounded-full bg-indigo-400/70" />
              <p className="ml-2 text-xs text-slate-300">Interactive Study Console</p>
            </div>
            <UploadWidget
              stage={stage}
              onSimulateUpload={onSimulateUpload}
              progress={progress}
              scanMessage={scanMessage}
            />
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl">
        <motion.div
          className="flex w-max items-center gap-3"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 18, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          {SYLLABUS_BRANDS.concat(SYLLABUS_BRANDS).map((brand, index) => (
            <span
              key={`${brand}-${index}`}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-semibold tracking-[0.18em] text-slate-300 opacity-50 grayscale transition-all hover:text-cyan-300 hover:opacity-100 hover:grayscale-0"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
