"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const PAGE = {
  "/": ["Welcome to Abdul's portfolio", "Welcome! I'm AW, your interactive portfolio guide. I'll walk you through the work, explain the ideas, and help you explore. You can ask me in English or Urdu."],
  "/about": ["About Abdul", "This is the About page. It introduces Abdul Wahab, a student and independent digital creator from Pakistan, his learning journey, interests, and approach to building digital experiences."],
  "/projects": ["Explore the project archive", "Here you'll find the project archive. I'll guide you through selected concepts and digital initiatives, including VELORA, Summit Roofing, and CDAO 2027. Select any project to explore it."],
  "/journey": ["The journey so far", "This page follows Abdul's learning journey, from experimenting with digital tools to building websites, exploring product thinking, and developing the CDAO initiative."],
  "/capabilities": ["Capabilities and tools", "This page outlines Abdul's developing capabilities in web development, interface design, AI-assisted automation, and shipping digital projects."],
  "/contact": ["Get in touch", "You're on the Contact page. You can use the contact form or email Abdul at abdulwahabbusiness211@gmail.com to discuss a project."]
};
function guideFor(path) {
  if (PAGE[path]) return PAGE[path];
  if (path?.startsWith("/project/")) return ["Project spotlight", "Let's take a closer look at this project. I'll explain its purpose, design direction, and the thinking behind the experience."];
  return ["Portfolio guide", "I'm here to help you explore Abdul's portfolio, projects, capabilities, and journey. Ask me a question in English or Urdu."];
}
function speechLang(text, preference) {
  if (preference === "English") return "en-US";
  if (preference === "Urdu") return "ur-PK";
  if (/[\u0600-\u06FF]/.test(text) || /\b(acha|achha|hai|hain|aap|apka|apni|mera|meri|mein|mujhe|kya|kaise|kyun|aur|yeh|ye|woh|ko|se|karna|karta|karti|hoon|nahi|nahin|chahiye|batao|samjhao)\b/i.test(text)) return "ur-PK";
  return "en-US";
}
export default function AWAssistant() {
  const pathname = usePathname() || "/";
  const guide = guideFor(pathname);
  const [speaking, setSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [gesture, setGesture] = useState("welcome");
  const [bubble, setBubble] = useState(guide[1]);
  const [questionOpen, setQuestionOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [language, setLanguage] = useState("Auto");
  const [notice, setNotice] = useState("");
  const audioUnlocked = useRef(false);
  const pendingSpeech = useRef("");
  const recognition = useRef(null);
  const speakRef = useRef(null);

  const speak = useCallback((text) => {
    if (!text || !voiceEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const lang = speechLang(text, language);
    utterance.lang = lang;
    utterance.rate = .94;
    utterance.pitch = 1.02;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => { setSpeaking(false); setGesture("present"); };
    utterance.onerror = () => { setSpeaking(false); };
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang?.toLowerCase() === lang.toLowerCase()) || voices.find(v => v.lang?.toLowerCase().startsWith(lang.slice(0,2)));
    if (match) utterance.voice = match;
    setGesture("present");
    window.speechSynthesis.speak(utterance);
  }, [voiceEnabled, language]);
  speakRef.current = speak;

  useEffect(() => {
    try { setVoiceEnabled(localStorage.getItem("aw-ai-voice-enabled") !== "false"); } catch {}
    const unlock = () => {
      audioUnlocked.current = true;
      if (pendingSpeech.current) { const text = pendingSpeech.current; pendingSpeech.current = ""; speakRef.current?.(text); }
    };
    window.addEventListener("pointerdown", unlock, { once: true, capture: true });
    window.addEventListener("keydown", unlock, { once: true, capture: true });
    return () => {
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("keydown", unlock, true);
      recognition.current?.stop?.();
      window.speechSynthesis?.cancel?.();
    };
  }, []);

  useEffect(() => {
    setBubble(guide[1]);
    setGesture(pathname === "/" ? "welcome" : "present");
    if (voiceEnabled) {
      if (audioUnlocked.current) speak(guide[1]);
      else pendingSpeech.current = guide[1];
    }
  }, [pathname, guide[1], voiceEnabled, speak]);

  const ask = async (raw) => {
    const message = (raw || question).trim();
    if (!message || busy) return;
    setBusy(true); setNotice(""); setQuestion(""); setGesture("listen");
    setBubble("Let me think that through and explain it to you…");
    if (voiceEnabled) window.speechSynthesis?.cancel?.();
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, page: pathname, history: [] })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The guide couldn't connect right now.");
      const answer = data.reply || "I don't have an answer for that just yet.";
      setBubble(answer);
      setGesture("present");
      if (voiceEnabled) speak(answer);
    } catch (error) {
      const fallback = error.message || "Something went wrong. Please try again.";
      setNotice(fallback); setBubble("I couldn't connect to my answer service just now. You can still explore the page.");
      setGesture("present");
    } finally { setBusy(false); }
  };

  const toggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    try { localStorage.setItem("aw-ai-voice-enabled", String(next)); } catch {}
    if (next) {
      const line = "Voice guide is on. I'll talk you through the portfolio as you explore.";
      setBubble(line); speak(line);
    } else {
      window.speechSynthesis?.cancel?.(); setSpeaking(false);
    }
  };

  const toggleMic = () => {
    if (listening) { recognition.current?.stop?.(); setListening(false); setGesture("present"); return; }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) { setNotice("Voice input isn't supported in this browser. Try Chrome."); return; }
    try {
      window.speechSynthesis?.cancel?.();
      const instance = new Recognition();
      instance.lang = language === "Urdu" ? "ur-PK" : "en-US";
      instance.interimResults = false; instance.continuous = false; instance.maxAlternatives = 1;
      instance.onstart = () => { setListening(true); setGesture("listen"); setNotice(""); setBubble("I'm listening. Go ahead…"); };
      instance.onresult = (event) => { const transcript = event.results?.[0]?.[0]?.transcript; if (transcript) ask(transcript); };
      instance.onerror = (event) => { setListening(false); setGesture("present"); if (event.error !== "aborted") setNotice(event.error === "not-allowed" ? "Please allow microphone access." : "I couldn't hear that clearly. Try again."); };
      instance.onend = () => { setListening(false); setGesture("present"); };
      recognition.current = instance; instance.start();
    } catch { setListening(false); setGesture("present"); setNotice("Couldn't start the microphone. Check browser permissions."); }
  };

  return <div className="aw-hero-companion" aria-label="Abdul Wahab interactive portfolio guide">
    <div className="aw-companion-scene">
      <div className="aw-companion-glow"/>
      <div className="aw-companion-speech" role="status">
        <span className="aw-guide-eyebrow"><i/> AW · YOUR PORTFOLIO GUIDE</span>
        <strong>{busy ? "One moment…" : guide[0]}</strong>
        <p>{bubble}</p>
        {notice && <small>{notice}</small>}
      </div>
      <div className={"aw-companion-person" + (speaking ? " is-speaking" : "") + (listening ? " is-listening" : "") + " gesture-" + gesture}>
        <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3NCCMaXhHpFKisjWuFWCRhnLWpQ/88aa5cf4-c63d-4d9a-a573-8d69ec40cea9.png" alt="Portrait of Abdul Wahab in a black suit and glasses" />
        <span className="aw-companion-hand aw-companion-hand-left" aria-hidden="true">✧</span>
        <span className="aw-companion-hand aw-companion-hand-right" aria-hidden="true">✧</span>
      </div>
      <div className="aw-companion-controls">
        <button type="button" onClick={() => setQuestionOpen(v => !v)} aria-expanded={questionOpen}>ASK AW</button>
        <button type="button" className={gesture === "present" ? "active" : ""} aria-pressed={gesture === "present"} onClick={() => setGesture("present")} aria-label="Presenter pose">PRESENT</button>
        <button type="button" className={gesture === "welcome" ? "active" : ""} aria-pressed={gesture === "welcome"} onClick={() => setGesture("welcome")} aria-label="Wave pose">WAVE</button>
        <button type="button" className={gesture === "point" ? "active" : ""} aria-pressed={gesture === "point"} onClick={() => setGesture("point")} aria-label="Pointing pose">POINT</button>
        <button type="button" className={listening ? "active" : ""} onClick={toggleMic} aria-label={listening ? "Stop listening" : "Ask by voice"}>{listening ? "■" : "◉"}</button>
        <button type="button" className={voiceEnabled ? "active" : ""} onClick={toggleVoice}>{voiceEnabled ? "VOICE ON" : "VOICE OFF"}</button>
        <select value={language} onChange={e => setLanguage(e.target.value)} aria-label="Guide language"><option>Auto</option><option>English</option><option>Urdu</option></select>
      </div>
      {questionOpen && <form className="aw-companion-question" onSubmit={e => { e.preventDefault(); ask(); }}>
        <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about this page…" maxLength={1000} aria-label="Ask AW a question"/>
        <button type="submit" disabled={!question.trim() || busy}>SEND ↗</button>
      </form>}
      <span className="aw-companion-name">ABDUL WAHAB <i/></span>
    </div>
  </div>
}