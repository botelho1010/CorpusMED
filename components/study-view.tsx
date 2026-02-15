"use client";

import { type ComponentType, useState } from "react";
import {
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  FolderOpen,
  Layers,
  MessageSquare,
  Play,
  UserCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

type CenterView = "summary" | "flashcards";
type MenuKey = "summary" | "flashcards" | "quiz" | "chat" | "library";

const menuItems: Array<{
  key: MenuKey;
  label: string;
  icon: ComponentType<{ className?: string }>;
}> = [
  { key: "summary", label: "Summary", icon: FileText },
  { key: "flashcards", label: "Flashcards", icon: Layers },
  { key: "quiz", label: "Quiz", icon: Brain },
  { key: "chat", label: "Chat with PDF", icon: MessageSquare },
  { key: "library", label: "My Library", icon: FolderOpen },
];

const mockSummary = {
  title: "Cardiac Anatomy: High Yield Notes",
  subtitle:
    "Core structures and blood supply patterns commonly tested in first-line cardiovascular exams.",
  transcript:
    "Professor discusses coronary flow by starting at the aortic sinuses. The right coronary artery is emphasized for SA and AV nodal perfusion in right-dominant anatomy. Left main bifurcation into LAD and circumflex is tied to anterior wall and lateral wall perfusion. Clinical correlation highlights bradyarrhythmias during inferior ischemia.",
};

const quizOptions = [
  "Right coronary artery",
  "Left anterior descending artery",
  "Circumflex artery",
  "Left marginal artery",
] as const;

function SourceCitation({ children, source }: { children: React.ReactNode; source: string }) {
  return (
    <span className="group relative inline-block">
      <span className="rounded-sm bg-yellow-300/30 px-1 underline decoration-yellow-400 decoration-2 underline-offset-2">
        {children}
      </span>
      <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 text-[11px] text-card-foreground opacity-0 shadow-md transition-opacity group-hover:opacity-100">
        Source: {source}
      </span>
    </span>
  );
}

type StudyViewProps = {
  onOpenLibrary: () => void;
  onRequestAnkiExport: () => void;
};

export function StudyView({ onOpenLibrary, onRequestAnkiExport }: StudyViewProps) {
  const [activeMenu, setActiveMenu] = useState<MenuKey>("summary");
  const [activeView, setActiveView] = useState<CenterView>("summary");
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [isTranscriptOpen, setIsTranscriptOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-background p-3 md:p-4">
      <div className="grid h-full gap-3 md:gap-4 xl:grid-cols-[260px_minmax(0,1fr)_330px]">
        <aside className="flex h-full flex-col rounded-2xl border border-border/70 bg-card/85 p-3 backdrop-blur">
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-border/60 bg-background/65 p-2.5">
            <span className="rounded-lg bg-primary/15 p-1.5 text-primary">
              <BookOpen className="size-4" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">CorpusMED</p>
              <p className="text-xs font-medium">Study Cockpit</p>
            </div>
          </div>

          <div className="mb-4 rounded-xl border border-primary/25 bg-primary/10 p-3">
            <p className="text-xs text-muted-foreground">Active File</p>
            <p className="mt-1 text-sm font-medium text-foreground">Anatomia_Cardiaca_UBA.pdf</p>
          </div>

          <nav className="flex-1 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    if (item.key === "library") {
                      setActiveMenu("library");
                      onOpenLibrary();
                      return;
                    }

                    setActiveMenu(item.key);
                    if (item.key === "summary" || item.key === "flashcards") {
                      setActiveView(item.key);
                    }
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
                    isActive ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 space-y-3 rounded-xl border border-border/60 bg-background/50 p-3">
            <div className="flex items-center gap-2">
              <UserCircle2 className="size-7 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Student Plan</p>
                <p className="text-xs text-muted-foreground">Free tier</p>
              </div>
            </div>
            <Button className="w-full">Upgrade to Clinical</Button>
          </div>
        </aside>

        <section className="flex h-full min-h-0 flex-col rounded-2xl border border-border/70 bg-card/85 backdrop-blur">
          <header className="space-y-4 border-b border-border/70 p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">{mockSummary.title}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{mockSummary.subtitle}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={activeView === "summary" ? "default" : "secondary"}
                  onClick={() => {
                    setActiveView("summary");
                    setActiveMenu("summary");
                  }}
                >
                  Summary
                </Button>
                <Button
                  size="sm"
                  variant={activeView === "flashcards" ? "default" : "secondary"}
                  onClick={() => {
                    setActiveView("flashcards");
                    setActiveMenu("flashcards");
                  }}
                >
                  Flashcards
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/55 px-3 py-2">
              <Button size="icon" className="size-8 rounded-full">
                <Play className="size-4 fill-current" />
              </Button>
              <div>
                <p className="text-sm font-medium">Listen to Summary</p>
                <p className="text-xs text-muted-foreground">Audio mode for commute revision</p>
              </div>
            </div>
          </header>

          <ScrollArea className="min-h-0 flex-1 px-4 py-4 md:px-6">
            {activeView === "summary" ? (
              <div className="space-y-5">
                <article className="prose prose-sm max-w-none prose-headings:text-foreground prose-p:text-muted-foreground dark:prose-invert md:prose-base">
                  <h2>1. Coronary Artery Origins</h2>
                  <p>
                    The coronary circulation begins at the aortic sinuses immediately above the aortic valve.
                    The right coronary artery (RCA) emerges from the right sinus and courses through the
                    atrioventricular groove. The left main coronary artery divides into the LAD and circumflex,
                    supplying most of the left ventricular myocardium.
                  </p>

                  <h3>Clinical Exam Shortcut</h3>
                  <p>
                    In right-dominant circulation, the{" "}
                    <SourceCitation source="Page 4">posterior interventricular branch</SourceCitation>{" "}
                    usually originates from the RCA. This pattern appears frequently in anatomy practicals and
                    integrated physiology tests.
                  </p>

                  <h2>2. Conductive System Perfusion</h2>
                  <p>
                    The SA node is most often supplied by a branch of the RCA, while AV nodal perfusion is also
                    typically dependent on RCA dominance. Variants exist and should be interpreted in relation to
                    clinical ECG findings.
                  </p>

                  <h3>High-Yield Correlation</h3>
                  <p>
                    Inferior wall ischemia with nodal conduction delay suggests involvement of territories
                    connected to{" "}
                    <SourceCitation source="Page 9">the AV nodal artery</SourceCitation>. When this appears in
                    case stems, prioritize vessel-territory mapping before choosing answers.
                  </p>

                  <h2>3. Venous Drainage and Surface Landmarks</h2>
                  <p>
                    The coronary sinus receives major venous branches and empties into the right atrium. During
                    oral exams, describe surface anatomy first, then connect it to venous return pathways and
                    chamber orientation.
                  </p>
                </article>

                {mockSummary.transcript ? (
                  <div className="rounded-xl border border-border/70 bg-background/55">
                    <button
                      type="button"
                      onClick={() => setIsTranscriptOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-foreground"
                    >
                      <span>View Transcript</span>
                      {isTranscriptOpen ? (
                        <ChevronUp className="size-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="size-4 text-muted-foreground" />
                      )}
                    </button>

                    {isTranscriptOpen ? (
                      <div className="border-t border-border/70 px-4 py-3">
                        <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                          {mockSummary.transcript}
                        </p>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="space-y-3">
                <h2 className="text-xl font-semibold">Flashcards: Rapid Review</h2>
                <p className="text-sm text-muted-foreground">
                  Generated from your latest upload. Use these cards before practical sessions.
                </p>
                {[
                  "Which artery most commonly supplies the AV node?",
                  "What is the anatomical course of the right coronary artery?",
                  "In right-dominant hearts, where does the posterior descending artery originate?",
                ].map((card) => (
                  <Card key={card} className="border-border/70 bg-background/70">
                    <CardContent className="p-4 text-sm">{card}</CardContent>
                  </Card>
                ))}
              </div>
            )}
          </ScrollArea>
        </section>

        <aside className="flex h-full min-h-0 flex-col gap-4">
          <Card className="border-border/70 bg-card/85 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Flashcard Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative h-36">
                <div className="absolute inset-x-4 top-2 h-28 rounded-xl border border-border/40 bg-background/50" />
                <div className="absolute inset-x-2 top-1 h-28 rounded-xl border border-border/50 bg-background/60" />
                <div className="absolute inset-0 rounded-xl border border-primary/25 bg-background p-4 shadow-sm">
                  <p className="text-xs text-muted-foreground">Card 01</p>
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {isCardFlipped
                      ? "Most frequently from the right coronary artery in right-dominant circulation."
                      : "Which artery usually supplies the AV node?"}
                  </p>
                </div>
              </div>

              <Button variant="secondary" className="w-full" onClick={() => setIsCardFlipped((prev) => !prev)}>
                Flip
              </Button>

              <Button className="h-11 w-full text-sm font-semibold" onClick={onRequestAnkiExport}>
                Export to Anki (.apkg)
              </Button>
            </CardContent>
          </Card>

          <Card className="min-h-0 flex-1 border-border/70 bg-card/85 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Exam Drill</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm font-medium">Question 1/5: Which artery supplies the AV node?</p>
              <div className="space-y-2">
                {quizOptions.map((option, index) => {
                  const letter = String.fromCharCode(65 + index);
                  const id = `option-${index}`;
                  return (
                    <label
                      key={option}
                      htmlFor={id}
                      className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-lg border border-border/60 bg-background/55 p-2.5 text-sm",
                        selectedOption === option && "border-primary/50 bg-primary/10",
                      )}
                    >
                      <input
                        id={id}
                        type="radio"
                        name="exam-drill"
                        checked={selectedOption === option}
                        onChange={() => setSelectedOption(option)}
                        className="accent-sky-500"
                      />
                      <span className="font-medium text-foreground">{letter}.</span>
                      <span className="text-muted-foreground">{option}</span>
                    </label>
                  );
                })}
              </div>

              <div className="rounded-lg border border-border/60 bg-background/45 p-2.5 text-xs text-muted-foreground">
                {selectedOption ? (
                  <span className="inline-flex items-center gap-1.5 text-foreground">
                    <CheckCircle2 className="size-3.5 text-primary" />
                    Choice saved. Continue to next question.
                  </span>
                ) : (
                  "Select one option to continue."
                )}
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
