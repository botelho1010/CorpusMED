"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleHelp, LockKeyhole, Sparkles } from "lucide-react";

import { FeatureGrid } from "@/components/feature-grid";
import { HeroSection } from "@/components/hero-section";
import { PricingTable } from "@/components/pricing-table";
import { SummaryCard } from "@/components/summary-card";
import { type UploadStage } from "@/components/upload-widget";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const SCAN_MESSAGES = [
  "Reading today's class slides and notes...",
  "Matching key concepts to your syllabus...",
  "Creating parcial/final exam checkpoints...",
  "Generating smart flashcards for tomorrow...",
] as const;

const SCAN_DURATION_MS = 4200;

export default function Home() {
  const [stage, setStage] = useState<UploadStage>("idle");
  const [scanMessageIndex, setScanMessageIndex] = useState(0);
  const [scanProgress, setScanProgress] = useState(0);

  const startSimulation = () => {
    setScanProgress(0);
    setScanMessageIndex(0);
    setStage("scanning");
  };

  useEffect(() => {
    if (stage !== "scanning") {
      return;
    }

    const startedAt = Date.now();

    const progressInterval = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const progress = Math.min(99, Math.round((elapsed / SCAN_DURATION_MS) * 100));
      const nextMessageIndex = Math.min(
        SCAN_MESSAGES.length - 1,
        Math.floor((elapsed / SCAN_DURATION_MS) * SCAN_MESSAGES.length),
      );
      setScanProgress(progress);
      setScanMessageIndex(nextMessageIndex);
    }, 100);

    const completionTimeout = window.setTimeout(() => {
      setScanProgress(100);
      setScanMessageIndex(SCAN_MESSAGES.length - 1);
      setStage("teaser");
    }, SCAN_DURATION_MS);

    return () => {
      window.clearInterval(progressInterval);
      window.clearTimeout(completionTimeout);
    };
  }, [stage]);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#020617] px-4 pb-8 pt-6 sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <HeroSection
          stage={stage}
          progress={scanProgress}
          scanMessage={SCAN_MESSAGES[scanMessageIndex]}
          onSimulateUpload={startSimulation}
        />

        <AnimatePresence initial={false}>
          {stage === "teaser" ? (
            <motion.section
              key="teaser-dashboard"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="space-y-6"
            >
              <div className="grid gap-6 lg:grid-cols-2">
                <SummaryCard />
                <Card className="border-border/70 bg-card/85 backdrop-blur">
                  <CardHeader className="space-y-3">
                    <Badge variant="secondary" className="w-fit gap-1">
                      <CircleHelp className="size-3.5" />
                      Quiz Preview
                    </Badge>
                    <CardTitle className="text-xl">
                      Which finding most strongly supports pulmonary embolism?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-muted-foreground">
                    <p className="rounded-xl border border-border/70 bg-background/65 p-3 text-foreground">
                      A) Sudden pleuritic chest pain + tachycardia after immobilization
                    </p>
                    <p className="rounded-xl border border-dashed border-border/70 bg-background/45 p-3 blur-[2px] select-none">
                      B) Isolated wheezing with nocturnal worsening
                    </p>
                    <p className="rounded-xl border border-dashed border-border/70 bg-background/45 p-3 blur-[2px] select-none">
                      C) Productive cough with lobar consolidation
                    </p>
                    <p className="text-xs">
                      Explanation and adaptive question set are available after unlock.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-6">
                <div className="grid select-none gap-4 blur-[2px] lg:grid-cols-3">
                  <Card className="bg-background/70">
                    <CardHeader>
                      <CardTitle className="text-base">Differential Tree</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      Clinical pathways based on symptoms, risk factors, and emergency thresholds.
                    </CardContent>
                  </Card>
                  <Card className="bg-background/70">
                    <CardHeader>
                      <CardTitle className="text-base">Audio Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      8-minute mobile-first recap for commute revision and active recall.
                    </CardContent>
                  </Card>
                  <Card className="bg-background/70">
                    <CardHeader>
                      <CardTitle className="text-base">Anki Deck Export</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      Auto-tagged flashcards with spaced repetition metadata for retention.
                    </CardContent>
                  </Card>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-background/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-6 flex justify-center px-4">
                  <div className="pointer-events-auto w-full max-w-xl rounded-2xl border border-primary/30 bg-background/90 p-4 text-center shadow-lg backdrop-blur">
                    <p className="text-sm font-medium">
                      Upgrade for full study guides, unlimited uploads, and smart Anki export.
                    </p>
                    <Button className="mt-3 gap-2">
                      Upgrade to Ciclo Clínico
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  className="gap-2"
                  onClick={() => {
                    setStage("idle");
                    setScanProgress(0);
                    setScanMessageIndex(0);
                  }}
                >
                  <Sparkles className="size-4" />
                  Reset Demo Flow
                </Button>
              </div>
            </motion.section>
          ) : null}
        </AnimatePresence>

        <section id="features">
          <FeatureGrid />
        </section>

        <section id="pricing">
          <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <LockKeyhole className="size-4 text-primary" />
            Trial mode shows partial analysis only.
          </div>
          <PricingTable />
        </section>
      </div>
    </main>
  );
}
