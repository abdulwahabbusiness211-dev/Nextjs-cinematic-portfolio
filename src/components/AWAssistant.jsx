"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const AvatarScene = dynamic(() => import("./AWAvatarScene"), { ssr: false, loading: () => <div className="aw-avatar-loading">AW</div> });
const PAGE = {
  "/": ["Welcome to Abdul's portfolio", "Welcome! I'm AW, your portfolio guide. I can show you around, explain the projects, and answer questions about Abdul's work. Ask me in English or Urdu."],
  "/about": ["About Abdul", "You're on the About page. Learn about Abdul Wahab, his background as a student and independent digital creator, what motivates him, and how he approaches building digital experiences."],
  "/projects": ["The project archive", "You're exploring the project archive: selected website concepts and digital initiatives across hospitality, construction, real estate, fashion, AI, healthcare, automotive, creative work and education. Ask me about any project."],
  "/journey": ["The journey so far", "This page follows Abdul's learning journey, from experimenting with digital tools to building websites, exploring product thinking and developing the CDAO initiative."],
  "/capabilities": ["Capabilities and tools", "You're on the Capabilities page. It outlines Abdul's developing skills in web development, interface design, AI-assisted automation, and shipping digital projects. Ask me about any technology listed here."],
  "/contact": ["Get in touch", "You're on the Contact page. To discuss a project or ask Abdul a question, use the contact form or email abdulwahabbusiness211@gmail.com."]
};
function guideFor(path) {
  if (PAGE[path]) return PAGE[path];
  if (path && path.startsWith("/project/")) return ["Project details", "You're viewing an individual project. I can explain its purpose, design direction and the ideas behind it."];
  return ["Portfolio guide", "I can help you explore Abdul's portfolio, projects, skills and journey. Ask me anything in English or Urdu."];
}
function speechLang(text, preference) {
  if (preference === "English") return "en-US";
  if (preference === "Urdu") return "ur-PK";
  if (/[\u0600-\u06FF]/.test(text)) return "ur-PK";
  return /\b(acha|achha|hai|hain|aap|apka|apni|mera|meri|mein|mujhe|kya|kaise|kyun|aur|yeh|ye|woh|ko|se|karna|karta|karti|hoon|nahi|nahin|chahiye|batao|samjhao)\b/i.test(text) ? "ur-PK" : "en-US";
}

export default function AWAssistant() {
  const pathname = usePathname();
  const guide = guideFor(pathname || "/");
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [liveActive, setLiveActive] = useState(false);
  const [liveConnecting, setLiveConnecting] = useState(false);
  const [listening, setListening] = useState(false);
  const [preference, setPreference] = useState("Auto");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const [notice, setNotice] = useState("");
  const [nudge, setNudge] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const peerRef = useRef(null);
  const streamRef = useRef(null);
  const channelRef = useRef(null);
  const audioRef = useRef(null);
  const mountedRef = useRef(false);
  const audioUnlockedRef = useRef(false);
  const pendingGuideRef = useRef("");
  const speakRef = useRef(null);

  const speak = useCallback((text) => {
    if (!window.speechSynthesis || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const lang = speechLang(text, preference);
    utterance.lang = lang;
    utterance.rate = 0.96;
    utterance.pitch = 1.02;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((item) => item.lang && item.lang.toLowerCase() === lang.toLowerCase()) || voices.find((item) => item.lang && item.lang.toLowerCase().startsWith(lang.slice(0, 2)));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }, [preference]);
  speakRef.current = speak;

  useEffect(() => {
    setVoiceSupported(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
    try { setVoiceEnabled(window.localStorage.getItem("aw-ai-voice-enabled") !== "false"); } catch { setVoiceEnabled(true); }
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      recognitionRef.current?.stop?.();
      window.speechSynthesis?.cancel?.();
      setSpeaking(false);
    };
  }, []);

  useEffect(() => {
    if (!mountedRef.current) return;
    setMessages((current) => [...current.filter((item) => item.page !== "__guide"), { role: "assistant", content: guide[1], page: "__guide" }]);
    setNudge(true);
    const timer = window.setTimeout(() => setNudge(false), 6500);
    if (voiceEnabled) {
      if (audioUnlockedRef.current) speak(guide[1]);
      else pendingGuideRef.current = guide[1];
    }
    return () => window.clearTimeout(timer);
  }, [pathname, guide[1], voiceEnabled, speak]);

  useEffect(() => {
    const unlockAndGuide = () => {
      audioUnlockedRef.current = true;
      const pending = pendingGuideRef.current;
      if (pending) {
        pendingGuideRef.current = "";
        speakRef.current?.(pending);
      }
    };
    window.addEventListener("pointerdown", unlockAndGuide, { once: true, capture: true });
    window.addEventListener("keydown", unlockAndGuide, { once: true, capture: true });
    return () => {
      window.removeEventListener("pointerdown", unlockAndGuide, true);
      window.removeEventListener("keydown", unlockAndGuide, true);
    };
  }, []);

  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages, busy, open]);
  useEffect(() => { if (open) window.setTimeout(() => inputRef.current?.focus(), 180); }, [open]);

  const stopLiveVoice = useCallback(() => {
    try { channelRef.current?.close?.(); } catch {}
    try { peerRef.current?.close?.(); } catch {}
    streamRef.current?.getTracks?.().forEach((track) => track.stop());
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.srcObject = null;
    }
    channelRef.current = null;
    peerRef.current = null;
    streamRef.current = null;
    audioRef.current = null;
    setLiveActive(false);
    setLiveConnecting(false);
    setSpeaking(false);
  }, []);

  const startLiveVoice = useCallback(async () => {
    if (liveActive || liveConnecting) { stopLiveVoice(); return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection) {
      setNotice("Live voice needs a modern browser with microphone access. Please use Chrome on HTTPS.");
      return;
    }
    setLiveConnecting(true);
    setNotice("");
    window.speechSynthesis?.cancel?.();
    try {
      const tokenResponse = await fetch("/api/assistant/voice-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page: pathname })
      });
      const tokenData = await tokenResponse.json();
      if (!tokenResponse.ok || !tokenData.value) throw new Error(tokenData.error || "Live voice is not configured yet.");

      const peer = new RTCPeerConnection();
      peerRef.current = peer;
      const remoteAudio = new Audio();
      remoteAudio.autoplay = true;
      audioRef.current = remoteAudio;
      peer.ontrack = (event) => {
        remoteAudio.srcObject = event.streams[0];
        remoteAudio.play().catch(() => setNotice("Tap the page once to allow audio playback."));
      };
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = media;
      media.getTracks().forEach((track) => peer.addTrack(track, media));

      const channel = peer.createDataChannel("oai-events");
      channelRef.current = channel;
      channel.onopen = () => { setLiveActive(true); setLiveConnecting(false); setNotice(""); };
      channel.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === "conversation.item.input_audio_transcription.completed" && payload.transcript) {
            setMessages((current) => [...current, { role: "user", content: payload.transcript, page: pathname }]);
          }
          if (payload.type === "response.output_audio_transcript.done" && payload.transcript) {
            setMessages((current) => [...current, { role: "assistant", content: payload.transcript, page: pathname }]);
          }
          if (payload.type === "response.output_audio.delta" || payload.type === "response.created") setSpeaking(true);
          if (payload.type === "response.done") setSpeaking(false);
        } catch {}
      };
      peer.onconnectionstatechange = () => {
        if (peer.connectionState === "failed") {
          setNotice("The live voice connection dropped. Please start it again.");
          stopLiveVoice();
        }
      };

      const offer = await peer.createOffer();
      await peer.setLocalDescription(offer);
      const sdpResponse = await fetch("https://api.openai.com/v1/realtime/calls", {
        method: "POST",
        body: offer.sdp,
        headers: { Authorization: "Bearer " + tokenData.value, "Content-Type": "application/sdp" }
      });
      if (!sdpResponse.ok) {
        const rawError = await sdpResponse.text();
        let detail = "";
        try {
          const parsed = JSON.parse(rawError);
          detail = parsed?.error?.message || parsed?.message || "";
        } catch {
          detail = rawError.replace(/\s+/g, " ").slice(0, 260);
        }
        console.error("AW Realtime WebRTC handshake rejected:", sdpResponse.status, detail);
        throw new Error(`Live Voice connection rejected (HTTP ${sdpResponse.status})${detail ? ": " + detail : ". Please check Realtime access and project limits."}`);
      }
      await peer.setRemoteDescription({ type: "answer", sdp: await sdpResponse.text() });
    } catch (error) {
      stopLiveVoice();
      setNotice(error.message || "Couldn't start live voice. Check microphone permission and try again.");
    }
  }, [liveActive, liveConnecting, pathname, stopLiveVoice]);

  const sendMessage = useCallback(async (raw) => {
    const text = (raw || input).trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user", content: text, page: pathname }];
    setMessages(next);
    setInput("");
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, page: pathname, history: next.slice(0, -1).filter((item) => item.page !== "__guide").slice(-12) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "I couldn't reach the assistant service.");
      const reply = data.reply || "I couldn't prepare a response just now.";
      setMessages((current) => [...current, { role: "assistant", content: reply, page: pathname }]);
      if (voiceEnabled) speak(reply);
    } catch (error) {
      const detail = error.message || "Something went wrong. Please try again.";
      setNotice(detail);
      setMessages((current) => [...current, { role: "assistant", content: detail.includes("not connected") ? "My AI connection isn't switched on yet. The guide is ready, but the site owner still needs to connect the secure AI service." : "I couldn't connect just now. Please try again in a moment.", page: pathname }]);
    } finally { setBusy(false); }
  }, [input, busy, messages, pathname, voiceEnabled, speak]);

  const toggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    try { window.localStorage.setItem("aw-ai-voice-enabled", String(next)); } catch {}
    if (next) speak("Voice guide enabled. I'll explain each page as you explore.");
    else window.speechSynthesis?.cancel?.();
  };

  const startListening = () => {
    if (listening) { recognitionRef.current?.stop?.(); setListening(false); return; }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) { setVoiceSupported(false); setNotice("Voice input isn't supported here. Try the latest Chrome browser."); return; }
    try {
      window.speechSynthesis?.cancel?.();
      const recognition = new Recognition();
      recognition.lang = preference === "Urdu" ? "ur-PK" : "en-US";
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = () => { setListening(true); setNotice(""); };
      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) transcript += event.results[i][0].transcript;
        setInput(transcript);
        if (event.results[event.results.length - 1].isFinal && transcript.trim()) { setListening(false); sendMessage(transcript.trim()); }
      };
      recognition.onerror = (event) => { setListening(false); if (event.error !== "aborted") setNotice(event.error === "not-allowed" ? "Please allow microphone access in your browser." : "Voice input stopped. Please try again."); };
      recognition.onend = () => setListening(false);
      recognitionRef.current = recognition;
      recognition.start();
    } catch { setListening(false); setNotice("Couldn't start the microphone. Check browser permissions."); }
  };

  const closePanel = () => { setOpen(false); recognitionRef.current?.stop?.(); stopLiveVoice(); setListening(false); };

  return <>
    <div className="aw-assistant-anchor" aria-live="polite">
      {nudge && !open && <button className="aw-page-nudge" onClick={() => setOpen(true)}><span className="aw-nudge-dot" /><span>{guide[1].slice(0, 92)}{guide[1].length > 92 ? "…" : ""}</span><b>↗</b></button>}
      <button className={"aw-assistant-launcher" + (open ? " is-open" : "")} onClick={() => setOpen((value) => !value)} aria-label={open ? "Close AW AI assistant" : "Open AW AI portfolio assistant"} aria-expanded={open}>
        <span className="aw-launcher-halo" /><span className="aw-launcher-face"><i className="aw-face-hair" /><i className="aw-face-eyes"><b /><b /></i><i className="aw-face-mouth" /></span><span className="aw-launcher-status" /><span className="aw-launcher-label">ASK AW</span>
      </button>
    </div>
    {open && <section className="aw-assistant-panel" role="dialog" aria-label="AW AI portfolio assistant">
      <header className="aw-assistant-header">
        <div className="aw-header-identity"><span className="aw-header-mark">AW<span>.</span></span><span><strong>AW AI</strong><small>YOUR PORTFOLIO GUIDE</small></span></div>
        <div className="aw-header-actions"><button className={"aw-live-button" + (liveActive ? " active" : "")} onClick={startLiveVoice} disabled={liveConnecting}>{liveConnecting ? "CONNECTING…" : liveActive ? "END LIVE" : "LIVE VOICE"}</button><button className={"aw-voice-toggle" + (voiceEnabled ? " active" : "")} onClick={toggleVoice} aria-label={voiceEnabled ? "Turn assistant voice off" : "Turn assistant voice on"} title={voiceEnabled ? "Mute spoken replies" : "Enable spoken replies"}>{voiceEnabled ? "◖ VOICE ON" : "◗ VOICE OFF"}</button><button className="aw-close-button" onClick={closePanel} aria-label="Close assistant">×</button></div>
      </header>
      <div className="aw-avatar-stage"><div className="aw-avatar-orbit aw-orbit-one" /><div className="aw-avatar-orbit aw-orbit-two" /><AvatarScene speaking={speaking || busy || listening} /><div className="aw-avatar-caption"><i className="aw-online-dot" /> AW · DIGITAL GUIDE <span>/</span> {liveConnecting ? "CONNECTING" : liveActive ? "LIVE VOICE" : busy ? "THINKING" : listening ? "LISTENING" : "ONLINE"}</div><div className="aw-avatar-intro"><b>01</b> Ask me about this page</div></div>
      <div className="aw-assistant-context"><span>CURRENT LOCATION</span><strong>{guide[0]}</strong></div>
      <div className="aw-chat-messages custom-scroll" ref={scrollRef}>
        {messages.map((message, index) => <div key={index} className={"aw-message-row " + (message.role === "user" ? "user" : "assistant")}>
          {message.role === "assistant" && <span className="aw-message-avatar">AW</span>}
          <div className="aw-message-bubble"><small>{message.role === "user" ? "YOU" : "AW AI"}</small><p>{message.content}</p>{message.role === "assistant" && <button className="aw-speak-message" onClick={() => speak(message.content)}>↗ <span>Listen</span></button>}</div>
        </div>)}
        {busy && <div className="aw-typing"><i /><i /><i /><small>AW is thinking</small></div>}
      </div>
      {notice && <p className="aw-assistant-notice" role="status">{notice}</p>}
      <div className="aw-composer">
        <div className="aw-composer-tools"><label>LANGUAGE <select value={preference} onChange={(event) => setPreference(event.target.value)} aria-label="Voice language"><option>Auto</option><option>English</option><option>Urdu</option></select></label><span>ENGLISH · اردو</span></div>
        <form className="aw-input-row" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
          <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask me anything..." aria-label="Ask AW AI a question" maxLength={1200} disabled={busy} />
          <button type="button" className={"aw-mic-button" + (listening ? " listening" : "")} onClick={startListening} aria-label={listening ? "Stop listening" : "Start voice input"} disabled={busy || liveActive}>{listening ? "■" : "◉"}</button>
          <button type="submit" className="aw-send-button" disabled={!input.trim() || busy} aria-label="Send message">↗</button>
        </form>
        <p className="aw-assistant-disclaimer">{voiceSupported ? "Voice input needs browser support and microphone permission." : "Voice input isn't supported in this browser. Text chat is available."}</p>
      </div>
    </section>}
  </>;
}
