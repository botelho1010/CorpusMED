"use client";

import { Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type SubscriptionModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SubscriptionModal({ open, onOpenChange }: SubscriptionModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="size-4 text-primary" />
            Upgrade to Ciclo Clínico
          </DialogTitle>
          <DialogDescription>
            You&apos;ve reached your free limit. Unlock unlimited Anki exports and Audio mode.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            className="w-full bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-500 text-white hover:opacity-95"
            onClick={() => onOpenChange(false)}
          >
            Upgrade now for R$ 89/mo
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
