import { NextResponse } from "next/server";

import { processFileWithGemini, type SupportedLocale } from "@/lib/ai/process-file";
import { createServerClient } from "@/lib/supabase/server";

type AnalyzeRequestBody = {
  documentId?: string;
  filePath?: string;
  fileName?: string;
  userId?: string;
  mimeType?: string;
  locale?: SupportedLocale;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AnalyzeRequestBody;
    const { documentId, filePath, locale, userId, fileName } = body;
    const mimeType = body.mimeType?.toLowerCase() ?? "";

    if (!documentId || !filePath || !locale || !mimeType) {
      return NextResponse.json(
        { message: "Missing required fields: documentId, filePath, mimeType, locale." },
        { status: 400 },
      );
    }

    const supabase = createServerClient();
    const { data: fileData, error: downloadError } = await supabase.storage
      .from("pdfs")
      .download(filePath);

    if (downloadError || !fileData) {
      return NextResponse.json(
        {
          message: "Failed to download file from storage.",
          details: downloadError?.message ?? "Unknown download error.",
        },
        { status: 500 },
      );
    }

    const fileBuffer = Buffer.from(await fileData.arrayBuffer());
    const fileBase64 = fileBuffer.toString("base64");

    const analysis = await processFileWithGemini({
      fileBase64,
      fileName,
      locale,
      mimeType,
    });

    const summaryPayload = {
      document_id: documentId,
      user_id: userId ?? null,
      summary: analysis.summary,
      transcript: analysis.transcript,
      key_pathologies: analysis.keyPathologies,
      quiz_questions: analysis.quizQuestions,
      source_mime_type: mimeType,
      model: analysis.model,
    };

    const { error: insertError } = await supabase.from("summaries").insert(summaryPayload);

    if (insertError) {
      const transcriptColumnMissing =
        insertError.message.toLowerCase().includes("transcript") &&
        insertError.message.toLowerCase().includes("column");

      return NextResponse.json(
        {
          message: transcriptColumnMissing
            ? "The summaries table is missing the transcript column. Run: ALTER TABLE summaries ADD COLUMN transcript text;"
            : "AI processing succeeded, but saving summary failed.",
          details: insertError.message,
          analysis,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      status: "ready",
      documentId,
      transcript: analysis.transcript,
      summary: analysis.summary,
      keyPathologies: analysis.keyPathologies,
      quizQuestions: analysis.quizQuestions,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Failed to analyze uploaded file.",
        details: error instanceof Error ? error.message : "Unknown server error.",
      },
      { status: 500 },
    );
  }
}
