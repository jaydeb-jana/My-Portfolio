import { NextResponse } from 'next/server';
import { CHAT_MODEL, ThinkingLevel, getGeminiServerClient } from '../../../lib/geminiServer';
import {
  buildJaydebSystemPrompt,
  formatGeminiError,
  sanitizeChatHistory,
} from '../../../lib/chatPrompt';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SYSTEM_INSTRUCTION = buildJaydebSystemPrompt();

async function generateWithRetry(ai, contents, maxAttempts = 2) {
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await ai.models.generateContent({
        model: CHAT_MODEL,
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });
    } catch (error) {
      lastError = error;
      const status = Number(error?.status || error?.code || 0);
      const isTransient = status === 500 || status === 502 || status === 503 || status === 504;
      if (!isTransient || attempt === maxAttempts) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 450 * attempt));
    }
  }

  throw lastError;
}

export async function POST(req) {
  try {
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON request payload.', code: 'BAD_REQUEST' },
        { status: 400 }
      );
    }

    const validation = sanitizeChatHistory(body?.messages);
    if (!validation.ok) {
      return NextResponse.json(
        { error: validation.error, code: 'INVALID_INPUT' },
        { status: 400 }
      );
    }

    const ai = getGeminiServerClient();
    const response = await generateWithRetry(ai, validation.contents);
    const reply = (response?.text || '').trim();

    if (!reply) {
      return NextResponse.json(
        {
          error: 'The AI assistant returned an empty response. Please try asking again.',
          code: 'EMPTY_RESPONSE',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        reply,
        poweredBy: 'Arventa Ventures',
      },
      { status: 200 }
    );
  } catch (error) {
    const mapped = formatGeminiError(error);
    return NextResponse.json(
      {
        error: mapped.message,
        code: mapped.code,
      },
      { status: mapped.status }
    );
  }
}
