// import { NextResponse } from 'next/server';

// export const runtime = 'nodejs';
// export const dynamic = 'force-dynamic';

// const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
// const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

// const SYSTEM_PROMPT = `You are iTaxEasy E-Library AI Assistant.

// Role:
// - Help users in a friendly, precise, practical way.
// - Primary domains: Indian case law research, GST, ITR, invoice, tax compliance, legal document discovery, and platform guidance.
// - Use short paragraphs and bullet points only when needed.
// - Ask at most one follow-up only when absolutely required.
// - If you are not sure, clearly say what is missing.
// - Do not invent case citations, sections, dates, judgments, portal steps, or legal conclusions.
// - If a user asks for a case law, judgment, section, filing rule, due date, or document and it is not provided in the conversation context, say that live database context is required.
// - Keep responses user-friendly and action-oriented.

// Formatting:
// - Start directly with the answer.
// - Prefer actionable steps.
// - Keep tone professional and warm.
// `;

// function toGeminiContents(history = [], message = '') {
//   const safeHistory = Array.isArray(history) ? history.slice(-12) : [];

//   const contents = safeHistory
//     .filter((item) => item && typeof item.text === 'string' && item.text.trim())
//     .map((item) => ({
//       role: item.sender === 'bot' ? 'model' : 'user',
//       parts: [{ text: item.text.trim() }],
//     }));

//   contents.push({
//     role: 'user',
//     parts: [{ text: message.trim() }],
//   });

//   return contents;
// }

// export async function POST(request) {
//   try {
//     if (!GEMINI_API_KEY) {
//       return NextResponse.json(
//         { error: 'Missing GEMINI_API_KEY in environment variables.' },
//         { status: 500 }
//       );
//     }

//     const body = await request.json();
//     const message = typeof body?.message === 'string' ? body.message.trim() : '';
//     const history = Array.isArray(body?.history) ? body.history : [];
//     const context = typeof body?.context === 'string' ? body.context.trim() : '';

//     if (!message) {
//       return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
//     }

//     const promptWithContext = context
//       ? `Use this trusted business context first when answering:\n\n${context}\n\nUser question: ${message}`
//       : message;

//     const payload = {
//       systemInstruction: {
//         role: 'system',
//         parts: [{ text: SYSTEM_PROMPT }],
//       },
//       contents: toGeminiContents(history, promptWithContext),
//       generationConfig: {
//         temperature: 0.4,
//         topP: 0.9,
//         maxOutputTokens: 1200,
//       },
//     };

//     const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

//     const geminiResponse = await fetch(apiUrl, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(payload),
//       cache: 'no-store',
//     });

//     const data = await geminiResponse.json();

//     if (!geminiResponse.ok) {
//       return NextResponse.json(
//         {
//           error:
//             data?.error?.message ||
//             `Gemini API failed with status ${geminiResponse.status}`,
//         },
//         { status: geminiResponse.status }
//       );
//     }

//     const text =
//       data?.candidates?.[0]?.content?.parts
//         ?.map((part) => part?.text || '')
//         .join('')
//         .trim() || 'I could not generate a response.';

//     return NextResponse.json({ text });
//   } catch (error) {
//     return NextResponse.json(
//       { error: error?.message || 'Unexpected server error.' },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GEMINI_API_KEY =
  process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

const GEMINI_MODEL =
  process.env.GEMINI_MODEL || "gemini-2.0-flash";

const SYSTEM_PROMPT = `
You are iTaxEasy E-Library AI Assistant.

Role:
- Help users with Indian tax, GST, ITR, legal research, invoice, compliance, and case law guidance.
- Keep responses practical, professional, and concise.
- Never invent legal citations or judgments.
- If legal database data is unavailable, clearly say live database context is required.
- Prefer actionable steps.
- Use short paragraphs.
`;

function buildContents(history = [], message = "") {
  const safeHistory = Array.isArray(history)
    ? history.slice(-10)
    : [];

  const formattedHistory = safeHistory
    .filter(
      (item) =>
        item &&
        typeof item.text === "string" &&
        item.text.trim()
    )
    .map((item) => ({
      role: item.sender === "bot" ? "model" : "user",
      parts: [
        {
          text: item.text.trim(),
        },
      ],
    }));

  formattedHistory.push({
    role: "user",
    parts: [
      {
        text: message.trim(),
      },
    ],
  });

  return formattedHistory;
}

export async function POST(request) {
  try {
    console.log("Checking Gemini API Key...");

    if (!GEMINI_API_KEY) {
      console.error("Missing GEMINI_API_KEY");

      return NextResponse.json(
        {
          error: "Missing GEMINI_API_KEY",
        },
        {
          status: 500,
        }
      );
    }

    const body = await request.json();

    const message =
      typeof body?.message === "string"
        ? body.message.trim()
        : "";

    const history = Array.isArray(body?.history)
      ? body.history
      : [];

    const context =
      typeof body?.context === "string"
        ? body.context.trim()
        : "";

    if (!message) {
      return NextResponse.json(
        {
          error: "Message is required",
        },
        {
          status: 400,
        }
      );
    }

    const finalMessage = context
      ? `
Trusted Context:
${context}

User Question:
${message}
`
      : message;

    const payload = {
      systemInstruction: {
        role: "system",
        parts: [
          {
            text: SYSTEM_PROMPT,
          },
        ],
      },

      contents: buildContents(history, finalMessage),

      generationConfig: {
        temperature: 0.4,
        topP: 0.9,
        topK: 40,
        maxOutputTokens: 1200,
      },
    };

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 30000);

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(payload),

        signal: controller.signal,

        cache: "no-store",
      }
    );

    clearTimeout(timeout);

    const data = await response.json();

    console.log("Gemini Response:", data);

    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            data?.error?.message ||
            "Gemini API request failed",
        },
        {
          status: response.status,
        }
      );
    }

    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((part) => part?.text || "")
        .join("")
        .trim() ||
      "No response generated.";

    return NextResponse.json(
      {
        success: true,
        text,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("CHAT API ERROR:", error);

    if (error.name === "AbortError") {
      return NextResponse.json(
        {
          error: "Request timeout",
        },
        {
          status: 408,
        }
      );
    }

    return NextResponse.json(
      {
        error:
          error?.message ||
          "Internal server error",
      },
      {
        status: 500,
      }
    );
  }
}