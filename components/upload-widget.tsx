"use client";

import { type ChangeEvent, type DragEvent, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, FileUp, LoaderCircle, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { AuthModal } from "@/components/auth/auth-modal";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export type UploadStage = "idle" | "scanning" | "teaser";

type UploadWidgetProps = {
  onSimulateUpload?: () => void;
  progress?: number;
  scanMessage?: string;
  stage?: UploadStage;
};

const PROOF_AVATARS = [
  { initials: "AR", className: "bg-cyan-500/80" },
  { initials: "BR", className: "bg-blue-500/80" },
  { initials: "MD", className: "bg-slate-600/90" },
] as const;

export function UploadWidget({
  onSimulateUpload,
  progress,
  scanMessage: externalScanMessage,
  stage: externalStage,
}: UploadWidgetProps) {
  // Keep optional legacy props for compatibility while upload is fully server-backed.
  void onSimulateUpload;
  void progress;
  void externalScanMessage;
  void externalStage;

  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [stage, setStage] = useState<UploadStage>("idle");
  const [scanMessage, setScanMessage] = useState("Waiting for your file...");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const sanitizeFileName = (name: string) => {
    const withoutExtension = name.replace(/\.[^/.]+$/, "");
    const normalized = withoutExtension
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "_")
      .replace(/_+/g, "_")
      .toLowerCase();
    return normalized || "document";
  };

  const resolveFileExtension = (file: File) => {
    const fromName = file.name.split(".").pop()?.toLowerCase();
    if (fromName && /^[a-z0-9]+$/.test(fromName)) {
      return fromName;
    }

    if (file.type === "application/pdf") {
      return "pdf";
    }

    if (file.type.startsWith("audio/")) {
      return file.type.split("/")[1]?.toLowerCase() || "audio";
    }

    if (file.type.startsWith("image/")) {
      return file.type.split("/")[1]?.toLowerCase() || "image";
    }

    return "bin";
  };

  const requireUser = async () => {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      setAuthModalOpen(true);
      return null;
    }

    return user;
  };

  const uploadDocument = async (file: File) => {
    if (isUploading) {
      return;
    }

    const user = await requireUser();
    if (!user) {
      setPendingFile(file);
      return;
    }

    setIsUploading(true);
    setStage("scanning");
    setScanMessage("Uploading file to secure storage...");

    const safeName = sanitizeFileName(file.name);
    const extension = resolveFileExtension(file);
    const path = `${user.id}/${Date.now()}_${safeName}.${extension}`;

    const { error: uploadError } = await supabase.storage.from("pdfs").upload(path, file, {
      upsert: false,
      contentType: file.type || "application/octet-stream",
    });

    if (uploadError) {
      toast.error(uploadError.message);
      setIsUploading(false);
      setStage("idle");
      setScanMessage("Waiting for your file...");
      return;
    }

    setScanMessage("Saving document metadata...");

    const { data: insertedDocument, error: insertError } = await supabase
      .from("documents")
      .insert({
        file_path: path,
        title: safeName.replace(/_/g, " "),
        user_id: user.id,
      })
      .select("id")
      .single();

    if (insertError || !insertedDocument?.id) {
      toast.error(insertError?.message ?? "Failed to save document metadata.");
      setIsUploading(false);
      setStage("idle");
      setScanMessage("Waiting for your file...");
      return;
    }

    setScanMessage("Running AI extraction (summary, key pathologies, quiz)...");

    const analyzeResponse = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        documentId: insertedDocument.id,
        filePath: path,
        fileName: file.name,
        mimeType: file.type || "application/octet-stream",
        locale: "es-AR",
        userId: user.id,
      }),
    });

    if (!analyzeResponse.ok) {
      const errorPayload = (await analyzeResponse.json().catch(() => null)) as
        | { message?: string; details?: string }
        | null;
      toast.error(
        errorPayload?.message
          ? `File uploaded, but AI analysis failed: ${errorPayload.message}`
          : "File uploaded, but AI analysis failed.",
      );
      setIsUploading(false);
      setStage("idle");
      setScanMessage("Waiting for your file...");
      return;
    }

    setStage("teaser");
    setScanMessage("Upload complete. Opening your dashboard...");
    toast.success("Document uploaded successfully.");
    setIsUploading(false);

    router.push("/dashboard");
    router.refresh();
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void uploadDocument(file);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      void uploadDocument(file);
    }
    event.currentTarget.value = "";
  };

  return (
    <>
      <motion.div
        layout
        className={cn(
          "rounded-2xl border border-slate-800/90 bg-slate-950/90 p-6 text-slate-100 shadow-[0_35px_110px_-55px_rgba(56,189,248,0.9)] backdrop-blur-xl",
          stage === "teaser" ? "min-h-[260px]" : "min-h-[320px]",
        )}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,audio/*,image/*"
          className="hidden"
          onChange={handleInputChange}
        />

        <div className="mb-4">
          <p className="text-xs uppercase tracking-[0.18em] text-primary/80">Generate Study Guide</p>
        </div>

        {stage === "idle" && (
          <div
            className="group flex h-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-900/75 p-8 text-center transition hover:border-primary/75 hover:bg-slate-900"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                fileInputRef.current?.click();
              }
            }}
            role="button"
            tabIndex={0}
          >
            <div className="mb-4 rounded-full bg-primary/15 p-4 text-primary">
              <FileUp className="size-7" />
            </div>
            <h3 className="text-xl font-semibold">
              Drop your PDF, Audio, or Photo of Notes here.
            </h3>
            <p className="mt-3 max-w-xs text-sm text-slate-300">
              Files are uploaded to your private storage and linked to your study library.
            </p>
            <Button className="mt-6 gap-2">
              Upload File
              <ShieldCheck className="size-4" />
            </Button>
          </div>
        )}

        {stage === "scanning" && (
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="rounded-xl border border-primary/25 bg-primary/10 p-4">
              <div className="mb-4 flex items-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2, ease: "linear" }}
                  className="text-primary"
                >
                  <LoaderCircle className="size-5" />
                </motion.div>
                <p className="text-sm font-medium">Processing upload...</p>
              </div>
              <div className="h-2 rounded-full bg-slate-800">
                <motion.div
                  className="h-2 rounded-full bg-primary"
                  animate={{ width: ["15%", "82%", "35%", "75%"] }}
                  transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-300">{scanMessage}</p>
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="flex items-center gap-2">
                <span className="inline-flex size-2 rounded-full bg-primary" />
                Securing document in Supabase Storage
              </p>
              <p className="flex items-center gap-2">
                <span className="inline-flex size-2 rounded-full bg-primary/70" />
                Creating document record in your workspace
              </p>
              <p className="flex items-center gap-2">
                <span className="inline-flex size-2 rounded-full bg-primary/40" />
                Redirecting you to the dashboard
              </p>
            </div>
          </div>
        )}

        {stage === "teaser" && (
          <div className="flex h-full flex-col items-center justify-center rounded-xl border border-primary/35 bg-primary/10 p-8 text-center">
            <CheckCircle2 className="mb-3 size-10 text-primary" />
            <h3 className="text-lg font-semibold">Upload complete</h3>
            <p className="mt-2 text-sm text-slate-300">
              Your file has been saved. Opening your dashboard...
            </p>
            <Button variant="secondary" className="mt-5 gap-2" onClick={() => router.push("/dashboard")}>
              Go to Dashboard
              <FileUp className="size-4" />
            </Button>
          </div>
        )}

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3">
          <div className="flex -space-x-2">
            {PROOF_AVATARS.map((avatar) => (
              <span
                key={avatar.initials}
                className={cn(
                  "inline-flex size-8 items-center justify-center rounded-full border border-slate-950 text-[10px] font-semibold text-white",
                  avatar.className,
                )}
              >
                {avatar.initials}
              </span>
            ))}
          </div>
          <p className="text-sm text-slate-200">2,400+ study files processed today.</p>
        </div>
      </motion.div>

      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        onAuthSuccess={() => {
          if (pendingFile) {
            const fileToUpload = pendingFile;
            setPendingFile(null);
            void uploadDocument(fileToUpload);
          }
        }}
      />
    </>
  );
}
