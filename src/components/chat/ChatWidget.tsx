"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MessageCircle, X, Trash2, Send } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const STORAGE_KEY = "pm_chat_session";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [privacyDismissed, setPrivacyDismissed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setMessages(parsed.messages ?? []);
        setPrivacyDismissed(parsed.privacyDismissed ?? false);
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages, privacyDismissed })
      );
    } catch {
      // ignore quota errors
    }
  }, [messages, privacyDismissed]);

  // Scroll to bottom
  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  // Focus input when opening
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const clearHistory = () => {
    setMessages([]);
    setPrivacyDismissed(false);
  };

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (res.status === 429) {
        setError("Troppe richieste. Attendi un momento.");
        setLoading(false);
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Errore nel servizio chat.");
        setLoading(false);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setError("Errore di connessione. Riprova.");
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform ${
          open ? "scale-0" : "scale-100"
        }`}
        style={{ backgroundColor: "var(--color-primary)" }}
        aria-label="Apri chat assistente"
        aria-expanded={open}
      >
        <MessageCircle size={24} color="white" />
      </button>

      {/* Widget */}
      {open && (
        <div
          className="fixed bottom-6 right-6 z-50 flex flex-col rounded-[16px] shadow-2xl overflow-hidden"
          style={{
            width: "380px",
            height: "560px",
            backgroundColor: "var(--color-bg-elevated)",
            border: "1px solid var(--color-border)",
          }}
          role="dialog"
          aria-label="Chat assistente PraticaMente"
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b"
            style={{
              backgroundColor: "var(--color-primary)",
              borderColor: "rgba(255,255,255,0.1)",
            }}
          >
            <div>
              <p
                className="text-sm font-medium"
                style={{ color: "var(--color-ink-inverse)" }}
              >
                Assistente PraticaMente
              </p>
              <p
                className="text-xs"
                style={{ color: "rgba(245,239,228,0.6)" }}
              >
                Risponde in pochi secondi
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={clearHistory}
                className="p-1.5 rounded transition-colors"
                style={{ color: "rgba(245,239,228,0.7)" }}
                aria-label="Cancella cronologia"
                title="Cancella cronologia"
              >
                <Trash2 size={16} />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded transition-colors"
                style={{ color: "rgba(245,239,228,0.7)" }}
                aria-label="Chiudi chat"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Privacy notice */}
          {!privacyDismissed && (
            <div
              className="px-4 py-2 text-xs flex items-center justify-between gap-2"
              style={{
                backgroundColor: "var(--color-accent-soft)",
                borderBottom: "1px solid var(--color-border)",
                color: "var(--color-ink-muted)",
              }}
            >
              <span>
                Conversazioni anonime. Premi &apos;Cancella&apos; in basso per
                eliminare la cronologia.
              </span>
              <button
                onClick={() => setPrivacyDismissed(true)}
                className="shrink-0 text-xs font-medium"
                style={{ color: "var(--color-ink-muted)" }}
              >
                OK
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
            {messages.length === 0 && (
              <div className="flex-1 flex items-center justify-center">
                <p
                  className="text-sm text-center"
                  style={{ color: "var(--color-ink-soft)" }}
                >
                  Ciao! Sono l&apos;assistente di PraticaMente.
                  <br />
                  Come posso aiutarti?
                </p>
              </div>
            )}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className="max-w-[80%] rounded-[10px] px-3 py-2 text-sm leading-relaxed"
                  style={
                    msg.role === "user"
                      ? {
                          backgroundColor: "var(--color-primary)",
                          color: "var(--color-ink-inverse)",
                        }
                      : {
                          backgroundColor: "var(--color-bg)",
                          color: "var(--color-ink)",
                          border: "1px solid var(--color-border)",
                        }
                  }
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div
                  className="rounded-[10px] px-3 py-2 text-sm"
                  style={{
                    backgroundColor: "var(--color-bg)",
                    color: "var(--color-ink-soft)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  …
                </div>
              </div>
            )}

            {error && (
              <p
                className="text-xs text-center"
                style={{ color: "var(--color-error)" }}
                role="alert"
                aria-live="polite"
              >
                {error}
              </p>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            className="border-t px-3 py-3 flex items-end gap-2"
            style={{ borderColor: "var(--color-border)" }}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="Scrivi un messaggio…"
              className="flex-1 resize-none rounded-[6px] border px-3 py-2 text-sm focus:outline-none"
              style={{
                borderColor: "var(--color-border-strong)",
                backgroundColor: "var(--color-bg)",
                color: "var(--color-ink)",
                maxHeight: "100px",
              }}
              aria-label="Messaggio"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="w-9 h-9 rounded-[6px] flex items-center justify-center shrink-0 transition-colors disabled:opacity-40"
              style={{ backgroundColor: "var(--color-primary)" }}
              aria-label="Invia messaggio"
            >
              <Send size={16} color="white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
