import { useState, useRef } from "react";
import { Send, Mic, MicOff } from "lucide-react";
import { motion } from "framer-motion";

interface QueryInputProps {
  onSubmit: (query: string) => void;
  disabled?: boolean;
}

export function QueryInput({ onSubmit, disabled }: QueryInputProps) {
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !disabled) {
      onSubmit(query.trim());
      setQuery("");
    }
  };

  const toggleVoice = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((r: any) => r[0].transcript)
        .join("");
      setQuery(transcript);
    };

    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className={`flex items-center gap-2 rounded-lg border-2 transition-colors bg-background ${
        disabled ? "border-border opacity-60" : "border-border focus-within:border-primary"
      }`}>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Ask anything about your data… Example: Show monthly sales for Q3 by region."
          disabled={disabled}
          className="flex-1 px-4 py-4 bg-transparent text-foreground placeholder:text-muted-foreground font-body text-sm focus:outline-none"
        />
        <div className="flex items-center gap-1 pr-2">
          <button
            type="button"
            onClick={toggleVoice}
            className={`p-2.5 rounded-lg transition-colors ${
              listening
                ? "text-accent sonar-pulse"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-label="Voice input"
          >
            {listening ? <MicOff size={18} /> : <Mic size={18} />}
          </button>
          <motion.button
            type="submit"
            disabled={!query.trim() || disabled}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-lg bg-primary text-primary-foreground disabled:opacity-40 transition-opacity"
            aria-label="Generate dashboard"
          >
            <Send size={18} />
          </motion.button>
        </div>
      </div>
    </form>
  );
}

export function setQueryValue(ref: { setQuery: (q: string) => void }, query: string) {
  ref.setQuery(query);
}
