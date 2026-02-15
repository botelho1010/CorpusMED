"use client";

import { useState } from "react";

import { LibraryView } from "@/components/library-view";
import { StudyView } from "@/components/study-view";
import { SubscriptionModal } from "@/components/subscription-modal";

type DashboardView = "study" | "library";

export default function DashboardPage() {
  const [view, setView] = useState<DashboardView>("study");
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  return (
    <>
      {view === "study" ? (
        <StudyView
          onOpenLibrary={() => setView("library")}
          onRequestAnkiExport={() => setIsSubscriptionModalOpen(true)}
        />
      ) : (
        <LibraryView onOpenStudy={() => setView("study")} />
      )}

      <SubscriptionModal
        open={isSubscriptionModalOpen}
        onOpenChange={setIsSubscriptionModalOpen}
      />
    </>
  );
}
