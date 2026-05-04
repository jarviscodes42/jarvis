import { useEffect, useRef, useState } from "react";
import { Sparkles, Mic, MicOff, Send, Volume2, Brain, BookOpen, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Msg { role: "user" | "ai"; text: string; }

const suggestions = [
  { icon: Brain, label: "Explain binary search trees" },
  { icon: BookOpen, label: "Summarize OS scheduling notes" },
  { icon: ListChecks, label: "Quiz me on DBMS normalization" },
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hi Aarav 👋 I'm your AI tutor. Ask me anything from your syllabus, or try one of the suggestions below." },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const recogRef = useRef<any>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const send = async (text?: string) => {
    const q = (text ?? input).trim();
    if (!q) return;

    const newUserMsg: Msg = { role: "user", text: q };
    const currentMessages = [...messages, newUserMsg];
    setMessages(currentMessages);
    setInput("");
    setThinking(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

      if (!apiKey) {
        setMessages((p) => [
          ...p,
          { role: "ai", text: "Please add your Gemini API key to the .env file to use the AI assistant." }
        ]);
        return;
      }

      const contents = currentMessages.slice(1).map(m => ({
        role: m.role === "ai" ? "model" : "user",
        parts: [{ text: m.text }]
      }));

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.error) throw new Error(data.error.message);

      const candidate = data.candidates?.[0];
      const finishReason = candidate?.finishReason;
      
      let ans = "";
      
      if (finishReason === "SAFETY") {
        ans = "I'm sorry, I cannot answer that due to safety guidelines.";
      } else {
        ans = candidate?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response.";
      }

      setMessages((p) => [...p, { role: "ai", text: ans }]);

    } catch (err: any) {
      console.error("AI Error:", err);
      toast.error("Failed to connect to AI");
      setMessages((p) => [...p, { role: "ai", text: "Error: " + err.message }]);
    } finally {
      setThinking(false);
    }
  };

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) {
      return toast.error("Speech not supported");
    }
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1;
    u.pitch = 1;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  };

  const toggleMic = () => {
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SR) return toast.error("Voice input not supported in this browser");

    if (listening) {
      recogRef.current?.stop();
      return;
    }

    const r = new SR();
    r.lang = "en-US";
    r.interimResults = false;
    r.continuous = false;

    r.onresult = (e: any) => {
      const t = e.results[0][0].transcript;
      setInput(t);
      send(t);
    };

    r.onend = () => setListening(false);
    r.onerror = () => {
      setListening(false);
      toast.error("Mic error");
    };

    recogRef.current = r;
    r.start();
    setListening(true);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-9rem)] flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-12 w-12 rounded-2xl gradient-primary flex items-center justify-center shadow-glow animate-pulse-glow">
          <Sparkles className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">AI Study Assistant</h1>
          <p className="text-xs text-muted-foreground">
            Voice-first • trained on your course materials
          </p>
        </div>
      </div>

      <div className="glass-card flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"
                } animate-fade-in`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${m.role === "user"
                    ? "gradient-primary text-primary-foreground rounded-br-sm"
                    : "bg-muted rounded-bl-sm"
                  }`}
              >
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {m.text}
                </p>

                {m.role === "ai" && (
                  <button
                    onClick={() => speak(m.text)}
                    className="mt-2 text-xs flex items-center gap-1 opacity-60 hover:opacity-100 transition"
                  >
                    <Volume2 className="h-3 w-3" /> Listen
                  </button>
                )}
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex justify-start">
              <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "150ms" }} />
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {messages.length <= 1 && (
          <div className="px-5 pb-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s.label}
                onClick={() => send(s.label)}
                className="text-xs flex items-center gap-1.5 px-3 py-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition"
              >
                <s.icon className="h-3 w-3" /> {s.label}
              </button>
            ))}
          </div>
        )}

        <div className="border-t border-border p-3 flex gap-2 items-center">
          <Button
            size="icon"
            variant={listening ? "default" : "outline"}
            onClick={toggleMic}
            className={
              listening ? "gradient-primary border-0 animate-pulse-glow" : ""
            }
          >
            {listening ? (
              <MicOff className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </Button>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder={
              listening ? "Listening..." : "Ask anything from your syllabus..."
            }
            className="flex-1 bg-muted/60 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
          />

          <Button
            onClick={() => send()}
            className="gradient-primary border-0 shadow-glow"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}