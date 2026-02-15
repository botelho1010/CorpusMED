"use client";

import { motion } from "framer-motion";

import { type UploadStage, UploadWidget } from "@/components/upload-widget";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const UNIVERSITIES = ["UBA", "BARCELO", "UAI", "AUSTRAL", "UNLP", "UCES"] as const;
const MARQUEE_UNIVERSITIES = [...UNIVERSITIES, ...UNIVERSITIES];

type HeroProps = {
  onSimulateUpload: () => void;
  progress: number;
  scanMessage: string;
  stage: UploadStage;
};

export function Hero({
  onSimulateUpload,
  progress,
  scanMessage,
  stage,
}: HeroProps) {
  return (
    <motion.section
      layout
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-border/70 bg-card/70 shadow-[0_45px_100px_-65px_rgba(14,165,233,0.95)] backdrop-blur-2xl",
        stage === "teaser" ? "p-6 lg:p-8" : "p-6 lg:p-12",
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.2),transparent_45%)]" />
      <div
        className={cn(
          "grid items-center gap-10",
          stage === "teaser" ? "lg:grid-cols-[1.1fr_0.9fr]" : "lg:grid-cols-2",
        )}
      >
        <div className="space-y-6">
          <Badge variant="secondary" className="rounded-full px-3 py-1">
            Student Survival Stack
          </Badge>
          <div className="space-y-4">
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance lg:text-5xl">
              Master Your Medical Classes. Crush Every Exam.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:text-lg">
              Upload slides, &quot;apuntes&quot;, or textbooks. CorpusMED synthesizes them into
              exam-ready summaries and Anki decks tailored for your university.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-border/70 bg-background/55 p-4">
            <div className="relative overflow-hidden">
              <motion.div
                className="flex w-max gap-2"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 16, ease: "linear" }}
              >
                {MARQUEE_UNIVERSITIES.map((institution, index) => (
                  <span
                    key={`${institution}-${index}`}
                    className="rounded-lg border border-slate-400/35 bg-slate-400/10 px-3 py-1 text-xs font-semibold tracking-[0.08em] text-slate-500 grayscale"
                  >
                    {institution}
                  </span>
                ))}
              </motion.div>
            </div>
            <p className="text-sm text-muted-foreground">
              Optimized for curriculums in Argentina &amp; Brazil.
            </p>
          </div>
        </div>

        <UploadWidget
          stage={stage}
          onSimulateUpload={onSimulateUpload}
          progress={progress}
          scanMessage={scanMessage}
        />
      </div>
    </motion.section>
  );
}
