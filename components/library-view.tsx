"use client";

import { BookOpenCheck, FolderOpen, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type LibraryViewProps = {
  onOpenStudy: () => void;
};

const libraryDocuments = [
  {
    name: "Anatomia_Cardiaca_UBA.pdf",
    university: "UBA - Anatomia",
    date: "2026-02-11",
  },
  {
    name: "Farmacologia_Antibioticos.pdf",
    university: "Barcelo - Farmaco",
    date: "2026-02-10",
  },
  {
    name: "Fisiologia_Renal_UAI.pdf",
    university: "UAI - Fisiologia",
    date: "2026-02-08",
  },
  {
    name: "Histologia_Tejidos_UNLP.pdf",
    university: "UNLP - Histologia",
    date: "2026-02-05",
  },
  {
    name: "Patologia_Inflamacion_AUSTRAL.pdf",
    university: "AUSTRAL - Patologia",
    date: "2026-02-02",
  },
] as const;

export function LibraryView({ onOpenStudy }: LibraryViewProps) {
  return (
    <div className="h-screen overflow-hidden bg-background p-3 md:p-4">
      <Card className="mx-auto flex h-full w-full max-w-6xl flex-col border-border/70 bg-card/85 backdrop-blur">
        <CardHeader className="border-b border-border/70 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <FolderOpen className="size-5 text-primary" />
                My Library
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Review your uploaded documents and reopen any study session.
              </p>
            </div>
            <Button onClick={onOpenStudy} className="gap-2">
              <BookOpenCheck className="size-4" />
              Back to Active Study
            </Button>
          </div>
        </CardHeader>
        <CardContent className="min-h-0 flex-1 p-4 md:p-6">
          <div className="h-full overflow-auto rounded-xl border border-border/70 bg-background/60 p-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document Name</TableHead>
                  <TableHead>University/Tag</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {libraryDocuments.map((doc) => (
                  <TableRow key={doc.name}>
                    <TableCell className="font-medium text-foreground">{doc.name}</TableCell>
                    <TableCell className="text-muted-foreground">{doc.university}</TableCell>
                    <TableCell className="text-muted-foreground">{doc.date}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="secondary" onClick={onOpenStudy}>
                          Open
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-500 hover:bg-red-500/10 hover:text-red-500"
                        >
                          <Trash2 className="size-4" />
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
