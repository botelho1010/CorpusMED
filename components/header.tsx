"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Brain } from "lucide-react";
import type { User } from "@supabase/supabase-js";

import { AuthModal } from "@/components/auth/auth-modal";
import { createClient } from "@/lib/supabase/client";

function getInitials(user: User | null) {
  const source = user?.email ?? user?.user_metadata?.full_name ?? "";
  if (!source) {
    return "U";
  }

  const parts = source.replace(/@.*/, "").split(/[.\s_-]+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
}

export function Header() {
  const supabase = useMemo(() => createClient(), []);
  const [user, setUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const readUser = async () => {
      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();
      setUser(currentUser ?? null);
    };

    void readUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-5xl rounded-full border border-slate-800 bg-[#020817]/80 px-4 py-2 shadow-lg shadow-black/20 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex items-center gap-1 rounded-full bg-sky-500/10 p-1.5 text-sky-400">
              <Brain className="size-4" />
              <BookOpen className="size-4" />
            </span>
            <span className="text-sm font-semibold text-white sm:text-base">CorpusMED</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
              Pricing
            </a>
            {user ? (
              <button
                type="button"
                title={user.email ?? "Authenticated user"}
                className="inline-flex size-8 items-center justify-center rounded-full border border-sky-400/30 bg-sky-500/15 text-xs font-semibold text-sky-200"
              >
                {getInitials(user)}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                Login
              </button>
            )}
          </nav>

          <Link
            href={user ? "/dashboard" : "#"}
            onClick={(event) => {
              if (!user) {
                event.preventDefault();
                setAuthModalOpen(true);
              }
            }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-3 py-1.5 text-sm font-semibold text-white shadow-[0_10px_25px_-15px_rgba(34,211,238,0.95)] transition-opacity hover:opacity-95"
          >
            <span>{user ? "Open Dashboard" : "Start Free Trial"}</span>
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-white text-blue-700">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        </div>
      </header>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </>
  );
}
