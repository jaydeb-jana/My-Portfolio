import { NextResponse } from 'next/server';
import {
  CHAT_FALLBACK_MODEL,
  CHAT_MODEL,
  ThinkingLevel,
  getGeminiServerClient,
} from '../../../lib/geminiServer';
import {
  buildJaydebSystemPrompt,
  formatGeminiError,
  sanitizeChatHistory,
} from '../../../lib/chatPrompt';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SYSTEM_INSTRUCTION = buildJaydebSystemPrompt();
const PRIMARY_TIMEOUT_MS = 10000;
const FALLBACK_TIMEOUT_MS = 12000;

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const err = new Error('GEMINI_REQUEST_TIMEOUT');
      err.status = 504;
      reject(err);
    }, ms);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

function isRetryableModelError(error) {
  const status = Number(error?.status || error?.code || 0);
  const msg = String(error?.message || '').toUpperCase();
  return (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504 ||
    status === 404 ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('HIGH DEMAND') ||
    msg.includes('TIMEOUT') ||
    msg.includes('RESOURCE_EXHAUSTED')
  );
}

async function generateWithFallback(ai, contents) {
  try {
    return await withTimeout(
      ai.models.generateContent({
        model: CHAT_MODEL,
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      }),
      PRIMARY_TIMEOUT_MS
    );
  } catch (primaryError) {
    if (!isRetryableModelError(primaryError)) {
      throw primaryError;
    }

    let lastFallbackError = primaryError;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        return await withTimeout(
          ai.models.generateContent({
            model: CHAT_FALLBACK_MODEL,
            contents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
            },
          }),
          FALLBACK_TIMEOUT_MS
        );
      } catch (fallbackError) {
        lastFallbackError = fallbackError;
        const status = Number(fallbackError?.status || fallbackError?.code || 0);
        const transient = status === 500 || status === 502 || status === 503 || status === 504;
        if (!transient || attempt === 2) {
          throw fallbackError;
        }
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
    }
    throw lastFallbackError;
  }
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
    const response = await generateWithFallback(ai, validation.contents);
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
    const safeDiag = {
      name: String(error?.name || 'Error'),
      status: error?.status ?? null,
      code: error?.code ?? null,
      message: String(error?.message || '').replace(/key=[^&\s"']+/gi, 'key=REDACTED').slice(0, 300),
    };
    console.error('[api/chat] error:', safeDiag);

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
