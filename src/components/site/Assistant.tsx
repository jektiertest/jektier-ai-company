import { useLocation } from "@tanstack/react-router";
import { MessageSquareText, Mic, Send, Volume2, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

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

  // The floating button can be dragged anywhere; the visitor's spot is remembered.
  const WIDGET = 56;
  const STORAGE_KEY = "jektier-assistant-pos";
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [panelStyle, setPanelStyle] = useState<CSSProperties | undefined>(undefined);
  const [dragging, setDragging] = useState(false);
  const dragged = useRef(false);
  const drag = useRef<{ startX: number; startY: number; originX: number; originY: number; moved: boolean } | null>(
    null,
  );

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const moves = useRef(0);
  const stopped = useRef(false);
  const lastScroll = useRef(0);

  // 16px from every edge, clear of the header and of the sticky mobile bar.
  const clampPos = (x: number, y: number) => {
    const edge = 16;
    const bottomInset = window.innerWidth < 768 ? 96 : edge;
    const maxX = Math.max(edge, window.innerWidth - WIDGET - edge);
    const maxY = Math.max(72, window.innerHeight - WIDGET - bottomInset);
    return { x: Math.min(Math.max(edge, x), maxX), y: Math.min(Math.max(72, y), maxY) };
  };

  // A quiet drift between a few nearby spots: first move after 6s, then one every 10s,
  // three at most. It stops for good the moment the visitor touches it, and never runs
  // while the panel is open, the page is scrolling, a field is focused, the tab is hidden,
  // or the visitor asked the system for reduced motion.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    if (query.matches) return;

    const waypoints = [
      { x: 0, y: -14 },
      { x: 10, y: -6 },
      { x: 4, y: -12 },
    ];
    let step = 0;

    const move = () => {
      if (stopped.current || moves.current >= 3) return;
      if (document.hidden) return;
      if (Date.now() - lastScroll.current < 2000) return;
      const active = document.activeElement;
      if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA")) return;
      step = (step + 1) % waypoints.length;
      moves.current += 1;
      setOffset(waypoints[step]);
    };

    const first = window.setTimeout(move, 6000);
    const every = window.setInterval(move, 10000);
    const onScroll = () => {
      lastScroll.current = Date.now();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(first);
      window.clearInterval(every);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as { x?: number; y?: number };
      if (typeof parsed.x === "number" && typeof parsed.y === "number") {
        setPos(clampPos(parsed.x, parsed.y));
        // A remembered spot is the visitor's choice: the assistant stays put.
        stopped.current = true;
      }
    } catch {
      // a corrupted value is simply ignored
    }
  }, []);

  // Keep the panel next to wherever the button was dropped, inside the viewport.
  useEffect(() => {
    if (!open || !pos) {
      setPanelStyle(undefined);
      return;
    }
    const width = Math.min(368, window.innerWidth - 24);
    const left = Math.min(Math.max(8, pos.x), Math.max(8, window.innerWidth - width - 8));
    const roomAbove = pos.y;
    const style: CSSProperties =
      roomAbove > 320
        ? { left, bottom: Math.max(8, window.innerHeight - pos.y + 8), width }
        : { left, top: pos.y + WIDGET + 8, width };
    setPanelStyle(style);
  }, [open, pos]);

  function onPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    stopped.current = true;
    const rect = event.currentTarget.getBoundingClientRect();
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: rect.left,
      originY: rect.top,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) < 6) return;
    state.moved = true;
    setDragging(true);
    setPos(clampPos(state.originX + dx, state.originY + dy));
  }

  function onPointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    drag.current = null;
    setDragging(false);
    if (!state?.moved) return;
    dragged.current = true;
    const rect = event.currentTarget.getBoundingClientRect();
    const next = clampPos(rect.left, rect.top);
    setPos(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage can be blocked; the position just is not remembered
    }
  }

  function onButtonClick() {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    setOpen(true);
  }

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
          onClick={onButtonClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          aria-label={assistant.button}
          title={assistant.button}
          style={{
            touchAction: "none",
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            transition: reducedMotion ? "none" : "transform 700ms ease-in-out",
            willChange: "transform",
            ...(pos ? { left: pos.x, top: pos.y, bottom: "auto" } : {}),
          }}
          className={cn(
            "fixed bottom-[9rem] left-4 z-30 inline-flex size-11 items-center justify-center rounded-full border border-ai bg-card text-foreground shadow-lg transition-colors duration-200 hover:bg-secondary md:bottom-5 md:left-4 min-[1680px]:left-6 min-[1680px]:w-auto min-[1680px]:gap-2 min-[1680px]:px-4",
            dragging ? "cursor-grabbing" : "cursor-grab",
          )}
        >
          <MessageSquareText className="size-5 shrink-0 text-ai" strokeWidth={1.5} aria-hidden="true" />
          <span className="hidden text-sm font-semibold min-[1680px]:inline">{assistant.button}</span>
        </button>
      ) : (
        <section
          aria-label={assistant.title}
          style={panelStyle}
          className={cn(
            "fade-up fixed z-40 flex max-h-[min(34rem,calc(100dvh-10rem))] w-[min(23rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-ai bg-card",
            !panelStyle && "bottom-[9rem] left-4 md:bottom-5 md:left-4 md:max-h-[min(36rem,calc(100dvh-6rem))]",
          )}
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
