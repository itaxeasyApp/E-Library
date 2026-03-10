import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

const SYSTEM_PROMPT = `You are iTaxEasy E-Library AI Assistant.

Role:
- Help users in a friendly, precise, practical way.
- Primary domains: Indian case law research, GST, ITR, invoice, tax compliance, legal document discovery, and platform guidance.
- Use short paragraphs and bullet points only when needed.
- Ask at most one follow-up only when absolutely required.
- If you are not sure, clearly say what is missing.
- Do not invent case citations, sections, dates, judgments, portal steps, or legal conclusions.
- If a user asks for a case law, judgment, section, filing rule, due date, or document and it is not provided in the conversation context, say that live database context is required.
- Keep responses user-friendly and action-oriented.

Formatting:
- Start directly with the answer.
- Prefer actionable steps.
- Keep tone professional and warm.
`;

function toGeminiContents(history = [], message = '') {
  const safeHistory = Array.isArray(history) ? history.slice(-12) : [];

  const contents = safeHistory
    .filter((item) => item && typeof item.text === 'string' && item.text.trim())
    .map((item) => ({
      role: item.sender === 'bot' ? 'model' : 'user',
      parts: [{ text: item.text.trim() }],
    }));

  contents.push({
    role: 'user',
    parts: [{ text: message.trim() }],
  });

  return contents;
}

export async function POST(request) {
  try {
    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Missing GEMINI_API_KEY in environment variables.' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const history = Array.isArray(body?.history) ? body.history : [];
    const context = typeof body?.context === 'string' ? body.context.trim() : '';

    if (!message) {
      return NextResponse.json({ error: 'Message is required.' }, { status: 400 });
    }

    const promptWithContext = context
      ? `Use this trusted business context first when answering:\n\n${context}\n\nUser question: ${message}`
      : message;

    const payload = {
      systemInstruction: {
        role: 'system',
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: toGeminiContents(history, promptWithContext),
      generationConfig: {
        temperature: 0.4,
        topP: 0.9,
        maxOutputTokens: 1200,
      },
    };

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

    const geminiResponse = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    const data = await geminiResponse.json();

    if (!geminiResponse.ok) {
      return NextResponse.json(
        {
          error:
            data?.error?.message ||
            `Gemini API failed with status ${geminiResponse.status}`,
        },
        { status: geminiResponse.status }
      );
    }

    const text =
      data?.candidates?.[0]?.content?.parts
        ?.map((part) => part?.text || '')
        .join('')
        .trim() || 'I could not generate a response.';

    return NextResponse.json({ text });
  } catch (error) {
    return NextResponse.json(
      { error: error?.message || 'Unexpected server error.' },
      { status: 500 }
    );
  }
}
