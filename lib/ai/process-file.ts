export type SupportedLocale = "pt-BR" | "es-AR";

export type ProcessFileInput = {
  fileBase64: string;
  mimeType: string;
  locale: SupportedLocale;
  fileName?: string;
};

export type ProcessFileResult = {
  summary: string;
  transcript: string | null;
  keyPathologies: string[];
  quizQuestions: string[];
  model: string;
};

type GeminiResponseShape = {
  summary?: unknown;
  transcript?: unknown;
  key_pathologies?: unknown;
  quiz_questions?: unknown;
};

function isAudioMimeType(mimeType: string) {
  return mimeType.toLowerCase().startsWith("audio/");
}

function getLocaleHint(locale: SupportedLocale) {
  if (locale === "pt-BR") {
    return "Portuguese (Brazil)";
  }
  return "Spanish (Argentina)";
}

function buildPrompt(mimeType: string, locale: SupportedLocale) {
  const localeHint = getLocaleHint(locale);

  if (isAudioMimeType(mimeType)) {
    return [
      "Transcribe this medical lecture. Then, create a High-Yield Summary and extraction of Key Pathologies. Finally, generate 5 Quiz questions.",
      `Return all text in ${localeHint}.`,
      "Respond with valid JSON only with this exact shape:",
      "{",
      '  "transcript": "string",',
      '  "summary": "string",',
      '  "key_pathologies": ["string"],',
      '  "quiz_questions": ["string"]',
      "}",
    ].join("\n");
  }

  return [
    "Analyze this medical study material and produce a concise high-yield output.",
    `Return all text in ${localeHint}.`,
    "Respond with valid JSON only with this exact shape:",
    "{",
    '  "summary": "string",',
    '  "key_pathologies": ["string"],',
    '  "quiz_questions": ["string"]',
    "}",
  ].join("\n");
}

function extractModelText(payload: unknown) {
  const candidateText = (payload as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> })
    ?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();

  if (!candidateText) {
    throw new Error("Gemini returned an empty response.");
  }

  return candidateText;
}

function parseJsonText(rawText: string) {
  try {
    return JSON.parse(rawText) as GeminiResponseShape;
  } catch {
    const fenced = rawText.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (fenced?.[1]) {
      return JSON.parse(fenced[1]) as GeminiResponseShape;
    }
    throw new Error("Gemini response is not valid JSON.");
  }
}

function normalizeStringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter((item) => item.length > 0);
}

export async function processFileWithGemini(input: ProcessFileInput): Promise<ProcessFileResult> {
  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GOOGLE_GENERATIVE_AI_API_KEY.");
  }

  const model = "gemini-1.5-pro";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const prompt = buildPrompt(input.mimeType, input.locale);
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: prompt,
            },
            {
              inlineData: {
                mimeType: input.mimeType,
                data: input.fileBase64,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
    signal: AbortSignal.timeout(120000),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Gemini request failed (${response.status}): ${errorBody}`);
  }

  const payload = (await response.json()) as unknown;
  const rawText = extractModelText(payload);
  const parsed = parseJsonText(rawText);

  const summary = typeof parsed.summary === "string" ? parsed.summary.trim() : "";
  if (!summary) {
    throw new Error("Gemini did not return a summary.");
  }

  const transcriptRaw = typeof parsed.transcript === "string" ? parsed.transcript.trim() : "";
  const transcript = isAudioMimeType(input.mimeType) ? transcriptRaw || null : null;

  const keyPathologies = normalizeStringArray(parsed.key_pathologies);
  const quizQuestions = normalizeStringArray(parsed.quiz_questions).slice(0, 5);

  return {
    summary,
    transcript,
    keyPathologies,
    quizQuestions,
    model,
  };
}
