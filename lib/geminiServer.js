import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export const CHAT_MODEL = 'gemini-4-hydrogen';
export const CHAT_FALLBACK_MODEL = 'gemini-3.1-flash-lite';

let cachedClient = null;
let cachedApiKey = null;

/**
 * Returns a shared server-side GoogleGenAI instance initialized strictly from process.env.GEMINI_API_KEY.
 * Re-initializes automatically if the environment variable changes.
 */
export function getGeminiServerClient() {
  const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : '';

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('MISSING_GEMINI_API_KEY');
    err.status = 503;
    throw err;
  }

  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedApiKey = apiKey;
  }

  return cachedClient;
}

export { ThinkingLevel };
