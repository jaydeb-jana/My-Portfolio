'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Markdown from 'react-markdown';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  BotMessageSquare,
  Building2,
  FolderKanban,
  Mail,
  RotateCcw,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PORTFOLIO_IMAGES } from '../data/images';
import { CHAT_SUGGESTED_PROMPTS } from '../lib/chatPrompt';

const WELCOME_MESSAGE = {
  id: 'welcome-jaydeb-ai',
  role: 'assistant',
  content:
    'Hello! I am **Jaydeb AI**, the official assistant for **Jaydeb Jana** — Software Developer and Founder & CEO of **Arventa Ventures**.\n\nAsk me anything about his background, 8 software builds, education, or how to get in touch.',
};

const AVATAR_SRC = PORTFOLIO_IMAGES.brandLogo.localSrc;

const PROMPT_ICONS = {
  user: User,
  projects: FolderKanban,
  company: Building2,
  contact: Mail,
};

function MarkdownLink({ href, children }) {
  const safeHref = typeof href === 'string' ? href : '#';
  const isExternal = /^https?:\/\//i.test(safeHref);

  return (
    <a
      href={safeHref}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="font-medium text-sky-700 underline underline-offset-2 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
    >
      {children}
    </a>
  );
}

const MARKDOWN_COMPONENTS = {
  a: MarkdownLink,
  p: ({ children }) => <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>,
  ul: ({ children }) => <ul className="mb-2 list-disc pl-4 space-y-1 last:mb-0">{children}</ul>,
  ol: ({ children }) => <ol className="mb-2 list-decimal pl-4 space-y-1 last:mb-0">{children}</ol>,
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-[#0B1324] dark:text-[#F4F7FB]">{children}</strong>
  ),
  code: ({ children }) => (
    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[12px] text-sky-800 dark:bg-slate-800/90 dark:text-sky-300">
      {children}
    </code>
  ),
};

export default function ChatWidget() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [lastFailedInput, setLastFailedInput] = useState('');

  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const launcherRef = useRef(null);
  const nextIdRef = useRef(1);
  const abortControllerRef = useRef(null);

  const hasUserMessages = messages.some((m) => m.role === 'user');

  // Abort any pending request if the widget unmounts
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Auto-scroll to newest message
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [isOpen, messages.length, isLoading, errorMessage, prefersReducedMotion]);

  // Focus composer on open & close on Escape
  useEffect(() => {
    if (!isOpen) return undefined;

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const sendMessage = async (rawText, retryExistingMessages = null) => {
    const trimmed = String(rawText || '').trim();
    if (!trimmed || isLoading) return;

    setErrorMessage('');
    setLastFailedInput('');

    const nextMessages =
      retryExistingMessages || [
        ...messages,
        {
          id: `user-${nextIdRef.current++}`,
          role: 'user',
          content: trimmed,
        },
      ];

    if (!retryExistingMessages) {
      setMessages(nextMessages);
      setInputValue('');
    }

    setIsLoading(true);
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 26000);

    try {
      const payloadMessages = nextMessages.map((item) => ({
        role: item.role,
        content: item.content,
      }));

      const res = await fetch('/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payloadMessages }),
        signal: controller.signal,
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        const message =
          data?.error || 'Unable to reach the AI assistant right now. Please tap Retry.';
        setErrorMessage(message);
        setLastFailedInput(trimmed);
        return;
      }

      const replyText = typeof data?.reply === 'string' ? data.reply.trim() : '';
      if (!replyText) {
        setErrorMessage('The assistant returned an empty reply. Please try again.');
        setLastFailedInput(trimmed);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${nextIdRef.current++}`,
          role: 'assistant',
          content: replyText,
        },
      ]);
    } catch (err) {
      if (timedOut || err?.name === 'AbortError') {
        setErrorMessage('The assistant took too long to respond. Please tap Retry.');
      } else {
        setErrorMessage('Network issue while contacting the assistant. Please tap Retry.');
      }
      setLastFailedInput(trimmed);
    } finally {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setIsLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const handleReset = () => {
    if (isLoading) return;
    setMessages([WELCOME_MESSAGE]);
    setInputValue('');
    setErrorMessage('');
    setLastFailedInput('');
    inputRef.current?.focus();
  };

  const handleRetry = () => {
    if (!lastFailedInput || isLoading) return;
    sendMessage(lastFailedInput, messages);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {isOpen ? (
          <motion.section
            key="jaydeb-ai-panel"
            role="dialog"
            aria-label="Jaydeb AI Assistant"
            aria-modal="false"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3.5 flex w-[calc(100vw-2rem)] max-w-[408px] flex-col overflow-hidden rounded-[22px] border border-slate-200/95 bg-white shadow-[0_28px_72px_-18px_rgba(11,19,36,0.28),0_2px_8px_rgba(11,19,36,0.06)] dark:border-slate-800/95 dark:bg-[#0B1221] dark:shadow-[0_32px_80px_-16px_rgba(2,6,23,0.92)]"
            style={{ height: 'min(596px, calc(100dvh - 6.75rem))' }}
          >
            {/* Executive Header */}
            <header className="relative flex items-center justify-between gap-3 border-b border-slate-200/90 bg-[#0B1324] px-4 py-4 text-white dark:border-slate-800/90 dark:bg-[#0D1628]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 rounded-full">
                  <Image
                    src={AVATAR_SRC}
                    alt="Jaydeb Jana official logo"
                    width={256}
                    height={256}
                    quality={100}
                    sizes="192px"
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-[15px] font-bold tracking-tight text-white">
                    Jaydeb AI
                  </h2>
                  <p className="truncate text-xs text-slate-300">
                    Official Portfolio Assistant
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {hasUserMessages ? (
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isLoading}
                    aria-label="Start new conversation"
                    title="New conversation"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-40"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    launcherRef.current?.focus();
                  }}
                  aria-label="Close Jaydeb AI Assistant"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Messages Thread */}
            <div
              data-testid="chat-messages"
              className="flex-1 overflow-y-auto bg-[#F6F8FC] px-4 py-4 space-y-4 dark:bg-[#070B14]"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser ? (
                      <div className="relative mb-0.5 h-7 w-7 shrink-0 rounded-full">
                        <Image
                          src={AVATAR_SRC}
                          alt=""
                          width={128}
                          height={128}
                          quality={100}
                          sizes="96px"
                          referrerPolicy="no-referrer"
                          className="h-full w-full rounded-full object-contain"
                        />
                      </div>
                    ) : null}

                    <div
                      className={
                        isUser
                          ? 'max-w-[82%] rounded-2xl rounded-br-sm bg-[#0B1324] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-white shadow-xs dark:bg-sky-400 dark:text-[#06101F]'
                          : 'max-w-[85%] rounded-2xl rounded-bl-sm border border-slate-200/95 bg-white px-4 py-3 text-[13.5px] text-[#3B4C66] shadow-[0_2px_10px_-4px_rgba(11,19,36,0.08)] dark:border-slate-800/90 dark:bg-[#10192B] dark:text-[#CBD5E1]'
                      }
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap break-words font-medium">{msg.content}</p>
                      ) : (
                        <div className="break-words">
                          <Markdown components={MARKDOWN_COMPONENTS}>{msg.content}</Markdown>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Quick Suggested Prompts on initial open */}
              {!hasUserMessages && !isLoading ? (
                <div className="pt-1 space-y-2.5">
                  <p className="pl-9 text-[11px] font-medium tracking-wide text-[#5C6E89] dark:text-[#7B8AA3]">
                    Suggested topics
                  </p>
                  <div className="grid grid-cols-1 gap-2 pl-9">
                    {CHAT_SUGGESTED_PROMPTS.map((item) => {
                      const PromptIcon = PROMPT_ICONS[item.icon] || ArrowUpRight;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => sendMessage(item.prompt)}
                          className="group flex w-full items-center justify-between gap-2.5 rounded-xl border border-slate-200/95 bg-white px-3.5 py-2.5 text-left text-[13px] font-medium text-[#0B1324] transition-all hover:border-sky-500/70 hover:bg-sky-50/60 dark:border-slate-800/95 dark:bg-[#0D1526] dark:text-[#E2E8F0] dark:hover:border-sky-400/60 dark:hover:bg-[#121D34]"
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <PromptIcon
                              className="h-3.5 w-3.5 shrink-0 text-sky-700 dark:text-sky-400"
                              aria-hidden="true"
                            />
                            <span className="truncate">{item.label}</span>
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-[#5C6E89] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-700 dark:text-[#7B8AA3] dark:group-hover:text-sky-400"
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {/* Thinking Indicator */}
              {isLoading ? (
                <div
                  className="flex items-end gap-2 justify-start"
                  aria-live="polite"
                  aria-busy="true"
                >
                  <div className="relative mb-0.5 h-7 w-7 shrink-0 rounded-full">
                    <Image
                      src={AVATAR_SRC}
                      alt=""
                      width={128}
                      height={128}
                      quality={100}
                      sizes="96px"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-full object-contain"
                    />
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-slate-200/95 bg-white px-4 py-2.5 text-xs font-medium text-[#5C6E89] dark:border-slate-800/90 dark:bg-[#10192B] dark:text-[#A2B0C6]">
                    <span className="inline-flex items-center gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-600 opacity-75 animate-bounce dark:bg-sky-400" />
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-sky-600 opacity-75 animate-bounce dark:bg-sky-400"
                        style={{ animationDelay: '140ms' }}
                      />
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-sky-600 opacity-75 animate-bounce dark:bg-sky-400"
                        style={{ animationDelay: '280ms' }}
                      />
                    </span>
                    <span>Thinking...</span>
                  </div>
                </div>
              ) : null}

              {/* Honest Error Banner with Retry */}
              {errorMessage ? (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-200"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <p className="leading-relaxed">{errorMessage}</p>
                      {lastFailedInput ? (
                        <button
                          type="button"
                          onClick={handleRetry}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-rose-700 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-rose-600 dark:bg-rose-500/90 dark:text-white dark:hover:bg-rose-400"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>Retry</span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-slate-200/90 bg-white px-3.5 py-3 dark:border-slate-800/90 dark:bg-[#0B1221]"
            >
              <div className="flex items-center gap-2 rounded-full border border-slate-200/95 bg-[#F6F8FC] p-1.5 pl-4 transition-all focus-within:border-sky-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-500/20 dark:border-slate-700/90 dark:bg-[#070B14] dark:focus-within:border-sky-400 dark:focus-within:bg-[#0A101E] dark:focus-within:ring-sky-400/25">
                <label htmlFor="jaydeb-ai-input" className="sr-only">
                  Ask a question about Jaydeb Jana
                </label>
                <input
                  id="jaydeb-ai-input"
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                  maxLength={1500}
                  autoComplete="off"
                  placeholder="Ask anything about Jaydeb Jana..."
                  className="h-9 min-w-0 flex-1 bg-transparent text-sm text-[#0B1324] placeholder:text-[#5C6E89] focus:outline-none focus-visible:outline-none disabled:opacity-60 dark:text-[#F4F7FB] dark:placeholder:text-[#7B8AA3]"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  aria-label="Send message"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B1324] text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-35 dark:bg-sky-400 dark:text-[#06101F] dark:hover:bg-sky-300"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>

            {/* Powered By Attribution Footer */}
            <div className="flex items-center justify-center border-t border-slate-200/80 bg-[#F6F8FC] px-4 py-2 text-[11px] text-[#5C6E89] dark:border-slate-800/80 dark:bg-[#080D18] dark:text-[#7B8AA3]">
              <span>Powered by&nbsp;</span>
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-[#0B1324] transition-colors hover:text-sky-700 dark:text-[#E2E8F0] dark:hover:text-sky-400"
              >
                <span>{PROFILE.company}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      {/* Bottom-Right Floating Chat Launcher — Sleek Circular Executive Pill with BotMessageSquare Icon */}
      <motion.button
        ref={launcherRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Jaydeb AI Assistant' : 'Open Jaydeb AI Assistant'}
        aria-expanded={isOpen}
        whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-slate-900/15 bg-[#0B1324] text-white shadow-[0_14px_34px_-8px_rgba(11,19,36,0.48),0_0_0_4px_rgba(255,255,255,0.72)] transition-colors hover:bg-sky-700 dark:border-sky-400/45 dark:bg-[#0D1628] dark:text-sky-300 dark:shadow-[0_16px_38px_-10px_rgba(2,6,23,0.9),0_0_0_4px_rgba(13,22,40,0.7)] dark:hover:border-sky-300 dark:hover:bg-[#13203A] dark:hover:text-sky-200"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <BotMessageSquare className="h-6 w-6" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
