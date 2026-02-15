import { Check, Crown, Stethoscope } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Ciclo Biomédico",
    price: "R$ 49 / $15 USD",
    description: "For 1st-3rd year. Basic summaries & definitions.",
    icon: Stethoscope,
    recommended: false,
    features: [
      "Subject-focused summaries for core classes",
      "Definitions and key mechanisms in seconds",
      "Essential flashcard exports for quizzes",
    ],
    cta: "Start Biomédico",
  },
  {
    name: "Ciclo Clínico",
    price: "R$ 89 / $25 USD",
    description: "Unlimited Uploads, Case Studies, Audio Mode, Smart Anki.",
    icon: Crown,
    recommended: true,
    features: [
      "Unlimited uploads and study guide generation",
      "Case studies for classes and finals prep",
      "Audio Mode plus Smart Anki automation",
    ],
    cta: "Upgrade to Clínico",
  },
] as const;

export function PricingTable() {
  return (
    <section className="space-y-5">
      <div className="space-y-2">
        <Badge variant="secondary" className="rounded-full px-3 py-1">
          Pricing
        </Badge>
        <h2 className="text-3xl font-semibold tracking-tight">Choose your study velocity.</h2>
        <p className="text-sm text-muted-foreground">
          Built for active medical students preparing weekly parciales and finals.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {plans.map((plan) => {
          const Icon = plan.icon;

          return (
            <Card
              key={plan.name}
              className={cn(
                "border-border/70 bg-card/80 backdrop-blur",
                plan.recommended &&
                  "ring-2 ring-blue-500/20 border-primary/70 bg-gradient-to-br from-primary/10 via-card/95 to-card shadow-[0_35px_95px_-50px_rgba(14,165,233,0.9)]",
              )}
            >
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <Icon className="size-5 text-primary" />
                    {plan.name}
                  </CardTitle>
                  {plan.recommended && <Badge>Most Popular at UBA/Barcelo</Badge>}
                </div>
                <p className="text-3xl font-semibold">{plan.price}</p>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={cn("mt-6 w-full", !plan.recommended && "border border-border/70")}
                  variant={plan.recommended ? "default" : "ghost"}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
