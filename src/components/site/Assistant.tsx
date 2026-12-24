import { useLocation } from "@tanstack/react-router";
import { MessageSquareText, Mic, Send, Volume2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

import { assistant, whatsappMessages } from "@/content/site";
import { answer } from "@/lib/assistant";
import { cn } from "@/lib/utils";

import { Lines } from "./Text";
import { WhatsAppButton } from "./WhatsAppButton";

interface Message {
  id: number;
  from: "bot" | "user";
  text: string;
  whatsapp?: boolean;
}

// Minimal typing for the browser speech recognition API (not in the DOM lib).
interface RecognitionResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  abort: () => void;
}
type RecognitionCtor = new () => Recognition;

function getRecognitionCtor(): RecognitionCtor | undefined {
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const lang = (v: SpeechSynthesisVoice) => v.lang.toLowerCase().replace("_", "-");
  return voices.find((v) => lang(v) === "ar-eg") ?? voices.find((v) => lang(v).startsWith("ar"));
}

export function Assistant() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", text: assistant.greeting }]);
  const [input, setInput] = useState("");
  const [canSpeak, setCanSpeak] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [listening, setListening] = useState(false);

  const askedByVoice = useRef(false);
  const recognition = useRef<Recognition | null>(null);
  const nextId = useRef(1);
  const listEnd = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Feature detection runs in the browser only; unsupported controls are simply not rendered.
  useEffect(() => {
    setCanSpeak("speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined");
    setCanListen(getRecognitionCtor() !== undefined);
  }, []);

  const stopVoice = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    recognition.current?.abort();
    recognition.current = null;
    setListening(false);
  }, []);

  const speak = useCallback((text: string) => {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    const synth = window.speechSynthesis;
    synth.cancel(); // one voice at a time
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickVoice(synth.getVoices());
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    }
    utterance.rate = 1;
    utterance.pitch = 1;
    synth.speak(utterance);
  }, []);

  // Cancel all speech when the panel closes, the page changes or the site unloads.
  useEffect(() => {
    if (!open) stopVoice();
  }, [open, stopVoice]);
  useEffect(() => stopVoice, [pathname, stopVoice]);

  useEffect(() => {
    if (!open) return;
    listEnd.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function send(event: FormEvent) {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    const result = answer(question);
    const userId = nextId.current++;
    const botId = nextId.current++;
    setMessages((prev) => [
      ...prev,
      { id: userId, from: "user", text: question },
      { id: botId, from: "bot", text: result.text, whatsapp: result.whatsapp },
    ]);
    setInput("");
    if (askedByVoice.current) speak(result.text);
    askedByVoice.current = false;
  }

  function listen() {
    const Ctor = getRecognitionCtor();
    if (!Ctor) return;
    if (listening) {
      recognition.current?.abort();
      return;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const rec = new Ctor();
    rec.lang = "ar-EG";
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      if (transcript) {
        // The transcript goes into the field so it can be corrected before sending.
        setInput(transcript);
        askedByVoice.current = true;
        inputRef.current?.focus();
      }
    };
    rec.onend = () => {
      setListening(false);
      recognition.current = null;
    };
    rec.onerror = () => {
      setListening(false);
      recognition.current = null;
    };
    recognition.current = rec;
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
      recognition.current = null;
    }
  }

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={assistant.button}
          className="fixed bottom-[4.75rem] left-3 z-30 inline-flex min-h-11 items-center gap-2 rounded-full border border-ai bg-card px-4 text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-secondary md:bottom-5 md:left-4 md:size-12 md:justify-center md:px-0 min-[1680px]:left-6 min-[1680px]:w-auto min-[1680px]:px-4"
        >
          <MessageSquareText className="size-5 shrink-0 text-ai" strokeWidth={1.5} aria-hidden="true" />
          <span className="md:hidden min-[1680px]:inline">{assistant.button}</span>
        </button>
      ) : (
        <section
          aria-label={assistant.title}
          className="fade-up fixed bottom-[4.75rem] left-3 z-40 flex max-h-[min(34rem,calc(100dvh-10rem))] w-[min(23rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-ai bg-card md:bottom-5 md:left-4 md:max-h-[min(36rem,calc(100dvh-6rem))]"
        >
          <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-2">
            <h2 className="text-base font-bold">{assistant.title}</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={assistant.close}
              className="inline-flex size-11 items-center justify-center rounded-full"
            >
              <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </header>

          <div className="grow space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={cn("flex", m.from === "user" ? "justify-start" : "justify-end")}>
                <div
                  className={cn(
                    "max-w-[88%] rounded-2xl border px-3 py-2 text-sm leading-relaxed",
                    m.from === "user" ? "border-primary/50 bg-background" : "border-border bg-secondary",
                  )}
                >
                  <p>
                    <Lines>{m.text}</Lines>
                  </p>
                  {m.from === "bot" && m.whatsapp ? (
                    <WhatsAppButton className="mt-2 w-full text-sm" message={whatsappMessages.assistant} />
                  ) : null}
                  {m.from === "bot" && canSpeak ? (
                    <button
                      type="button"
                      onClick={() => speak(m.text)}
                      className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-xs text-highlight underline-offset-4 hover:underline"
                    >
                      <Volume2 className="size-4" strokeWidth={1.5} aria-hidden="true" />
                      {assistant.listen}
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
            <div ref={listEnd} />
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t border-border p-3">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
              }}
              placeholder={assistant.inputPlaceholder}
              aria-label={assistant.inputPlaceholder}
              maxLength={300}
              className="min-h-11 min-w-0 grow rounded-full border border-input bg-background px-4 text-base placeholder:text-muted-foreground focus-visible:border-primary"
            />
            {canListen ? (
              <button
                type="button"
                onClick={listen}
                aria-label={assistant.mic}
                aria-pressed={listening}
                className={cn(
                  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                  listening ? "border-primary bg-primary text-primary-foreground" : "border-border text-highlight",
                )}
              >
                <Mic className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            ) : null}
            <button
              type="submit"
              aria-label={assistant.send}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
            >
              <Send className="size-5 -scale-x-100" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
