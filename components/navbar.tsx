"use client";

import { BookOpen, Brain, SunMoon } from "lucide-react";

import { Button } from "@/components/ui/button";

type NavbarProps = {
  isDarkMode: boolean;
  onToggleTheme: () => void;
};

export function Navbar({ isDarkMode, onToggleTheme }: NavbarProps) {
  return (
    <header className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 rounded-xl bg-primary/15 p-2 text-primary">
          <Brain className="size-4" />
          <BookOpen className="size-4" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">CorpusMED</p>
          <p className="text-sm font-semibold">Your Digital Cortex for Med School.</p>
        </div>
      </div>
      <Button variant="ghost" size="sm" onClick={onToggleTheme} className="gap-2">
        <SunMoon className="size-4" />
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </Button>
    </header>
  );
}
