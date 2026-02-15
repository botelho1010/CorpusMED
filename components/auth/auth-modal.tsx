"use client";

import { useMemo, useState } from "react";
import { Loader2, Mail, ShieldCheck } from "lucide-react";
import { Toaster, toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createClient } from "@/lib/supabase/client";

type AuthModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAuthSuccess?: () => void;
};

export function AuthModal({ open, onOpenChange, onAuthSuccess }: AuthModalProps) {
  const supabase = useMemo(() => createClient(), []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingAction, setLoadingAction] = useState<"signin" | "signup" | null>(null);

  const normalizeEmail = (value: string) => value.trim().toLowerCase();

  const handleSignIn = async () => {
    const safeEmail = normalizeEmail(email);
    if (!safeEmail || !password) {
      toast.error("Enter your email and password.");
      return;
    }

    setLoadingAction("signin");
    const { error } = await supabase.auth.signInWithPassword({
      email: safeEmail,
      password,
    });
    setLoadingAction(null);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Signed in successfully.");
    onOpenChange(false);
    onAuthSuccess?.();
  };

  const handleSignUp = async () => {
    const safeEmail = normalizeEmail(email);
    if (!safeEmail || !password) {
      toast.error("Enter your email and password.");
      return;
    }

    setLoadingAction("signup");
    const { error } = await supabase.auth.signUp({
      email: safeEmail,
      password,
    });
    setLoadingAction(null);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Account created. Check your email for confirmation.");
    onOpenChange(false);
    onAuthSuccess?.();
  };

  const isBusy = loadingAction !== null;

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md border-white/10 bg-[#071126]/95 text-slate-100 backdrop-blur-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-cyan-400" />
              Continue to CorpusMED
            </DialogTitle>
            <DialogDescription className="text-slate-300">
              Sign in to upload documents and save your study library.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            <label className="block space-y-1">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                Email
              </span>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <Mail className="size-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@university.edu"
                  className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                />
              </div>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                Password
              </span>
              <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                />
              </div>
            </label>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <Button
              type="button"
              variant="secondary"
              onClick={handleSignUp}
              disabled={isBusy}
              className="bg-white/10 text-slate-100 hover:bg-white/15"
            >
              {loadingAction === "signup" ? (
                <span className="inline-flex items-center gap-1.5">
                  <Loader2 className="size-4 animate-spin" />
                  Creating...
                </span>
              ) : (
                "Sign Up"
              )}
            </Button>
            <Button
              type="button"
              onClick={handleSignIn}
              disabled={isBusy}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
            >
              {loadingAction === "signin" ? (
                <span className="inline-flex items-center gap-1.5">
                  <Loader2 className="size-4 animate-spin" />
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <Toaster richColors position="top-right" />
    </>
  );
}
