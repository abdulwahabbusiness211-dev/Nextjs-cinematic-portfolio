"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./AWAssistant.css";

const QUICK_LINKS = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Contact", href: "/contact" },
];

export default function AWAssistant() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState("Auto");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi! I'm the portfolio guide. Ask me about Abdul's background, projects, skills, or where to explore next. You can write in English or Urdu." }
  ]);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [open, messages, busy]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const send = async (event) => {
    event?.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const userMessage = language === "Urdu" ? "Please answer in Urdu or Roman Urdu. " + text : text;
    const nextMessages = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          page: pathname,
          history: messages.slice(-8).map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The assistant is temporarily unavailable.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply || "I don't have a verified answer for that yet." }]);
    } catch (error) {
      setNotice(error.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="aw-sidebot">
      {open && (
        <section className="aw-sidebot-panel" role="dialog" aria-modal="false" aria-label="Ask the portfolio assistant">
          <header className="aw-sidebot-header">
            <div className="flex items-center gap-3 min-w-0">
              <span className="aw-sidebot-mark">AW<span>.</span></span>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Portfolio assistant</p>
                <h2 className="text-sm font-semibold text-white">Ask me anything</h2>
              </div>
            </div>
            <button type="button" className="aw-sidebot-close" onClick={() => setOpen(false)} aria-label="Close assistant">×</button>
          </header>

          <div className="aw-sidebot-links" aria-label="Portfolio pages">
            {QUICK_LINKS.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<span>↗</span></Link>
            ))}
          </div>

          <div className="aw-sidebot-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={message.role === "user" ? "aw-sidebot-message is-user" : "aw-sidebot-message"}>
                {message.content}
              </div>
            ))}
            {busy && <div className="aw-sidebot-message is-loading"><span /> <span /> <span /></div>}
            {notice && <p className="aw-sidebot-error">{notice}</p>}
            <div ref={endRef} />
          </div>

          <form className="aw-sidebot-form" onSubmit={send}>
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">English · Urdu</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label="Response language">
                <option>Auto</option><option>English</option><option>Urdu</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about a project…" maxLength={1000} aria-label="Your question" />
              <button type="submit" disabled={!input.trim() || busy} aria-label="Send question">↗</button>
            </div>
            <p className="mt-2 text-[8px] leading-relaxed text-white/25">Answers are based on the information available on this portfolio.</p>
          </form>
        </section>
      )}

      <button type="button" className={"aw-sidebot-launcher" + (open ? " is-open" : "")} onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}>
        <span className="aw-sidebot-launcher-ring" />
        <span className="aw-sidebot-launcher-text">AW<span>.</span></span>
        <span className="aw-sidebot-online" />
      </button>
    </div>
  );
}
