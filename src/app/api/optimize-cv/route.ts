import { GoogleGenerativeAI } from "@google/generative-ai";

type OptimizeCvRequest = {
  companyName?: string;
  cv?: string;
  jobDescription?: string;
  language?: "en" | "hinglish";
};

function toErrorDetails(err: unknown) {
  if (err instanceof Error) {
    return { name: err.name, message: err.message, stack: err.stack };
  }
  return { message: typeof err === "string" ? err : "Unknown error", raw: err };
}

function getGeminiErrorResponse(err: unknown) {
  const message = err instanceof Error ? err.message : "Failed to optimize CV.";

  if (message.includes("[401") || message.toLowerCase().includes("api key not valid")) {
    return {
      status: 401,
      error: "Invalid GEMINI_API_KEY. Please verify your API key in .env.local.",
    };
  }

  if (message.includes("[404")) {
    return {
      status: 500,
      error: "Configured Gemini model is unavailable for this API version.",
    };
  }

  if (message.includes("[429") || message.toLowerCase().includes("quota exceeded")) {
    return {
      status: 429,
      error:
        "Gemini quota exceeded for this key/project. Please check billing/quota and try again later.",
    };
  }

  return { status: 500, error: "Failed to optimize CV." };
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  console.log("[optimize-cv] request received", {
    hasApiKey: Boolean(apiKey),
    apiKeyLength: apiKey?.length ?? 0,
  });

  try {
    if (!apiKey) {
      console.error("[optimize-cv] GEMINI_API_KEY missing");
      return Response.json(
        { error: "Server misconfiguration: GEMINI_API_KEY is missing." },
        { status: 500 },
      );
    }

    let body: OptimizeCvRequest;
    try {
      body = (await req.json()) as OptimizeCvRequest;
    } catch (err) {
      console.error("[optimize-cv] invalid JSON body", toErrorDetails(err));
      return Response.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const companyName = (body.companyName ?? "").trim();
    const cvText = (body.cv ?? "").trim();
    const jobDescription = (body.jobDescription ?? "").trim();
    const language = body.language === "hinglish" ? "hinglish" : "en";

    if (!companyName || !cvText || !jobDescription) {
      console.warn("[optimize-cv] missing fields", {
        hasCompanyName: Boolean(companyName),
        hasCv: Boolean(cvText),
        hasJobDescription: Boolean(jobDescription),
      });
      return Response.json({ error: "Missing fields." }, { status: 400 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      generationConfig: {
        temperature: 0.4,
      },
    });

    const prompt = [
      "You are an expert resume editor for Indian students (18-25).",
      "Task: Optimize the candidate CV for the given job description and company in an Indian HR-friendly resume format.",
      "",
      "Rules:",
      "- Do NOT invent experience, companies, dates, numbers, certifications, or projects.",
      "- If something is missing, rephrase existing content to be clearer and more impact-focused.",
      "- Keep the output ATS-friendly, concise, and skimmable.",
      "- Output ONLY the optimized CV text (no extra explanation, no markdown headings).",
      language === "hinglish"
        ? "- Write the CV in professional English (standard resume style)."
        : "- Write the CV in professional English (standard resume style).",
      "",
      `Company: ${companyName}`,
      "",
      "Job description:",
      jobDescription,
      "",
      "Candidate CV:",
      cvText,
    ].join("\n");

    const result = await model.generateContent(prompt);
    const optimizedCv = result.response.text().trim();

    if (!optimizedCv) {
      console.error("[optimize-cv] empty model response");
      return Response.json({ error: "Empty response from model." }, { status: 502 });
    }

    return Response.json({ optimizedCv });
  } catch (err) {
    console.error("[optimize-cv] unhandled error", toErrorDetails(err));
    const normalized = getGeminiErrorResponse(err);
    return Response.json({ error: normalized.error }, { status: normalized.status });
  }
}

