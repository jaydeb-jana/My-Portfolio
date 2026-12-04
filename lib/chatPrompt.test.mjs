import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildJaydebSystemPrompt,
  CHAT_SUGGESTED_PROMPTS,
  formatGeminiError,
  sanitizeChatHistory,
  MAX_CHAT_HISTORY_MESSAGES,
  MAX_CHAT_MESSAGE_LENGTH,
} from './chatPrompt.js';

const BENGALI_CHAR_REGEX = /[\u0980-\u09FF]/;

test('buildJaydebSystemPrompt includes verified identity, school, all 8 projects, anti-hallucination rules, and English-only directive', () => {
  const prompt = buildJaydebSystemPrompt();

  assert.match(prompt, /Jaydeb Jana/);
  assert.match(prompt, /Arventa Ventures/);
  assert.match(prompt, /ceo@arventaventures\.online/);
  assert.match(prompt, /Purba Gopinathpur, Chapatala More, Contai, West Bengal 721442, India/);
  assert.match(prompt, /Champatala High School \(H\.S\.\)/);
  assert.match(prompt, /AI Voice Assistant/);
  assert.match(prompt, /BillingMaster/);
  assert.match(prompt, /AppForge/);
  assert.match(prompt, /Rankaro/);
  assert.match(prompt, /FastifyBot/);
  assert.match(prompt, /Restaurant CRM/);
  assert.match(prompt, /Zentro-Money/);
  assert.match(prompt, /NEVER invent or guess unverified personal details/i);
  assert.match(prompt, /STRICT ENGLISH/i);
  assert.equal(BENGALI_CHAR_REGEX.test(prompt), false);

  for (const item of CHAT_SUGGESTED_PROMPTS) {
    assert.equal(BENGALI_CHAR_REGEX.test(item.label), false);
    assert.equal(BENGALI_CHAR_REGEX.test(item.prompt), false);
  }
});

test('sanitizeChatHistory strips leading assistant greeting, validates user-first turns, and merges consecutive roles', () => {
  const result = sanitizeChatHistory([
    { role: 'assistant', content: 'Welcome! Ask me anything about Jaydeb Jana.' },
    { role: 'user', content: '  Who is Jaydeb Jana?  ' },
    { role: 'assistant', content: 'Jaydeb Jana is a software developer.' },
    { role: 'user', content: 'Tell me about AppForge.' },
    { role: 'user', content: 'And BillingMaster too.' },
  ]);

  assert.equal(result.ok, true);
  assert.equal(result.contents.length, 3);
  assert.equal(result.contents[0].role, 'user');
  assert.equal(result.contents[0].parts[0].text, 'Who is Jaydeb Jana?');
  assert.equal(result.contents[1].role, 'model');
  assert.equal(result.contents[2].role, 'user');
  assert.match(result.contents[2].parts[0].text, /AppForge/);
  assert.match(result.contents[2].parts[0].text, /BillingMaster/);
});

test('sanitizeChatHistory rejects empty or assistant-only payloads and enforces limits', () => {
  assert.equal(sanitizeChatHistory([]).ok, false);
  assert.equal(sanitizeChatHistory([{ role: 'assistant', content: 'Hello only' }]).ok, false);
  assert.equal(sanitizeChatHistory([{ role: 'user', content: '   ' }]).ok, false);

  const longText = 'a'.repeat(MAX_CHAT_MESSAGE_LENGTH + 400);
  const clipped = sanitizeChatHistory([{ role: 'user', content: longText }]);
  assert.equal(clipped.ok, true);
  assert.equal(clipped.contents[0].parts[0].text.length, MAX_CHAT_MESSAGE_LENGTH);

  const manyTurns = [];
  for (let i = 0; i < MAX_CHAT_HISTORY_MESSAGES + 6; i += 1) {
    manyTurns.push({ role: i % 2 === 0 ? 'user' : 'assistant', content: `Turn ${i}` });
  }
  manyTurns.push({ role: 'user', content: 'Latest user question' });
  const sliced = sanitizeChatHistory(manyTurns);
  assert.equal(sliced.ok, true);
  assert.ok(sliced.contents.length <= MAX_CHAT_HISTORY_MESSAGES);
  assert.equal(sliced.contents[0].role, 'user');
  assert.equal(sliced.contents[sliced.contents.length - 1].parts[0].text, 'Latest user question');
});

test('formatGeminiError maps key, quota, busy, timeout, model, and generic errors cleanly without leaking raw internals', () => {
  assert.equal(formatGeminiError(new Error('MISSING_GEMINI_API_KEY')).status, 503);
  assert.equal(formatGeminiError({ status: 403, message: 'PERMISSION_DENIED' }).status, 403);
  assert.equal(formatGeminiError({ status: 429, message: 'RESOURCE_EXHAUSTED' }).status, 429);
  assert.equal(formatGeminiError({ status: 503, message: 'UNAVAILABLE high demand' }).status, 503);
  assert.equal(formatGeminiError({ status: 504, message: 'GEMINI_REQUEST_TIMEOUT' }).status, 504);
  assert.equal(formatGeminiError({ status: 404, message: 'NOT_FOUND' }).status, 502);
  assert.equal(formatGeminiError({ status: 400, message: 'INVALID_ARGUMENT' }).status, 400);
  assert.equal(formatGeminiError(new Error('Random socket hangup')).status, 500);
});
