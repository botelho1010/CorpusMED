import { Brain, Headphones, Layers, Scan, Shield, Target } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Instant Flashcards",
    description: "Don't type. Just study. Export decks for tomorrow's quiz.",
    icon: Layers,
  },
  {
    title: "Commute Mode",
    description: "Listen to your 'Histology' summary on the bus.",
    icon: Headphones,
  },
  {
    title: "Syllabus Aligned",
    description: "Matches content to your specific subject (Anatomy, Physio, Pathology).",
    icon: Target,
  },
  {
    title: "Cited Sources",
    description: "Citations linked to your uploaded bibliography.",
    icon: Shield,
  },
  {
    title: "Smart OCR",
    description: "Reads scanned or handwritten notes from your practical classes.",
    icon: Scan,
  },
  {
    title: "Exam Simulator",
    description: "Generates MCQs based on your files and this week's topics.",
    icon: Brain,
  },
] as const;

export function FeatureGrid() {
  return (
    <section className="space-y-5">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight">Your class workflow, optimized.</h2>
        <p className="text-sm text-muted-foreground">
          Built for students balancing lectures, labs, parciales, and finales.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const accents = [
            "from-sky-500/15 via-sky-500/5",
            "from-cyan-500/15 via-cyan-500/5",
            "from-blue-500/15 via-blue-500/5",
            "from-sky-500/10 via-slate-500/5",
            "from-cyan-500/10 via-sky-500/5",
            "from-blue-500/10 via-cyan-500/5",
          ] as const;

          return (
            <Card
              key={feature.title}
              className={`border-border/70 bg-gradient-to-br ${accents[index]} to-card/90 transition-transform duration-200 hover:-translate-y-0.5`}
            >
              <CardHeader className="space-y-4">
                <span className="inline-flex w-fit rounded-lg bg-primary/15 p-2 text-primary">
                  <Icon className="size-5" />
                </span>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
