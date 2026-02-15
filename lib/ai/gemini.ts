export type SupportedLocale = "pt-BR" | "es-AR";
export type AnalysisMode = "summary" | "quiz";

export type AnalysisRequest = {
  documentText: string;
  locale: SupportedLocale;
  mode: AnalysisMode;
};

export type AnalysisResponse = {
  message: string;
  status: "not-configured" | "ready";
};

export async function runGeminiAnalysis(
  request: AnalysisRequest,
): Promise<AnalysisResponse> {
  void request;
  // Placeholder: keep this API contract stable, then plug Vercel AI SDK + Gemini here.
  return {
    status: "not-configured",
    message:
      "Gemini provider not configured yet. Add GOOGLE_GENERATIVE_AI_API_KEY and connect @ai-sdk/google in lib/ai/gemini.ts.",
  };
}
