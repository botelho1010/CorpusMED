import { FileText, LockKeyhole, Stethoscope } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SummaryCard() {
  return (
    <Card className="relative overflow-hidden border-border/70 bg-card/85 backdrop-blur">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-primary/10" />
      <CardHeader className="relative">
        <div className="mb-3 flex items-center justify-between">
          <Badge variant="secondary" className="gap-1">
            <FileText className="size-3.5" />
            Summary Preview
          </Badge>
          <span className="text-xs text-muted-foreground">1 of 4 sections visible</span>
        </div>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Stethoscope className="size-5 text-primary" />
          Suspicious Pulmonary Embolism Case
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
        <p className="text-foreground">
          Female patient, 67 years old, presents with acute dyspnea, pleuritic chest pain, and
          tachycardia after prolonged immobilization. The provided exam set suggests high clinical
          probability for pulmonary embolism, with urgent recommendation for D-dimer triage,
          imaging confirmation, and immediate anticoagulation protocol if hemodynamically stable.
        </p>
        <div className="relative">
          <p className="select-none blur-[2px]">
            Differential diagnosis includes acute coronary syndrome and pneumonia; however, the
            chronology of symptoms, risk profile, and arterial blood gas pattern favor
            thromboembolic etiology. ENARE-style rationale and stepwise management are available in
            the full report.
          </p>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-card" />
        </div>
        <p className="flex items-center gap-2 text-xs">
          <LockKeyhole className="size-3.5" />
          Full differential diagnosis and management tree are locked in trial mode.
        </p>
      </CardContent>
    </Card>
  );
}
