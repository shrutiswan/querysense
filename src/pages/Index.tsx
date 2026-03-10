import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Sparkles, TrendingUp, Upload as UploadIcon, User } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AuthModal } from "@/components/AuthModal";
import { FileUploadModal } from "@/components/FileUploadModal";
import { ExampleQuestions } from "@/components/ExampleQuestions";
import { QueryInput } from "@/components/QueryInput";
import { DashboardCharts } from "@/components/DashboardCharts";
import { generateMockDashboard, DashboardResponse } from "@/lib/mockData";

interface Conversation {
  id: string;
  query: string;
  response: DashboardResponse;
}

const Index = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(false);
  const [queryInput, setQueryInput] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [dataSource, setDataSource] = useState<string | null>(null);
  const feedEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (conversations.length > 0) {
      feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [conversations]);

  const handleQuery = useCallback((query: string) => {
    setLoading(true);
    // Simulate AI processing
    setTimeout(() => {
      const response = generateMockDashboard(query);
      setConversations(prev => [
        ...prev,
        { id: Date.now().toString(), query, response },
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  const handleExport = async (convId: string) => {
    const el = document.getElementById(`charts-${convId}`);
    if (!el) return;
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(el, { backgroundColor: null, useCORS: true });
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `insightflow-${convId}.png`;
    a.click();
  };

  const showLanding = conversations.length === 0 && !loading;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="font-display font-bold text-lg text-foreground tracking-tight">
            InsightFlow
          </h1>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setUploadOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-display font-medium text-muted-foreground hover:text-foreground border border-border hover:border-primary transition-colors"
            >
              <UploadIcon size={16} />
              Upload Files
            </button>
            <ThemeToggle />
            <button
              onClick={() => setAuthOpen(true)}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Sign in"
            >
              <User size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {showLanding && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center min-h-[60vh] space-y-8"
            >
              {/* Title */}
              <div className="text-center space-y-3">
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-display font-extrabold text-4xl sm:text-5xl text-foreground tracking-tight"
                >
                  InsightFlow
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="text-muted-foreground font-body text-lg"
                >
                  Ask. Analyze. Visualize.
                </motion.p>
              </div>

              {/* Viz intro */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-3 max-w-md"
              >
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Sparkles size={16} className="text-accent-foreground" />
                </div>
                <p className="text-foreground font-body text-sm leading-relaxed">
                  Ask <span className="font-semibold text-accent">Viz</span>, the AI that turns questions into dashboards. Type a business question below or try one of the examples.
                </p>
              </motion.div>

              {/* Data source indicator */}
              {dataSource && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-xs text-accent font-body px-3 py-1.5 rounded-full bg-viz-muted"
                >
                  📊 Analyzing: {dataSource}
                </motion.div>
              )}

              {/* Query input */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="w-full"
              >
                <QueryInput onSubmit={handleQuery} disabled={loading} />
              </motion.div>

              {/* Examples */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="w-full"
              >
                <ExampleQuestions onSelect={(q) => {
                  setQueryInput(q);
                  handleQuery(q);
                }} />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Conversation Feed */}
        {!showLanding && (
          <div className="space-y-10 pb-32">
            <button
              onClick={() => setConversations([])}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-display"
            >
              ← Back to Ask Viz
            </button>
            {conversations.map((conv, idx) => (
              <motion.div
                key={conv.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* User query */}
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User size={14} className="text-secondary-foreground" />
                  </div>
                  <p className="text-foreground font-body text-sm pt-1">{conv.query}</p>
                </div>

                {/* Viz response */}
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sparkles size={14} className="text-accent-foreground" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-6">
                    {/* Export button */}
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleExport(conv.id)}
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg border border-border"
                      >
                        <Download size={13} /> Download as Image
                      </button>
                    </div>

                    {/* Charts */}
                    <div id={`charts-${conv.id}`}>
                      <DashboardCharts charts={conv.response.charts} />
                    </div>

                    {/* AI Insight */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.2 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles size={14} className="text-accent" />
                        <span className="font-display font-semibold text-sm text-foreground">AI Insight</span>
                      </div>
                      <p className="text-sm text-muted-foreground font-body leading-relaxed pl-6">
                        {conv.response.insight}
                      </p>
                    </motion.div>

                    {/* Prediction */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.5 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <TrendingUp size={14} className="text-accent" />
                        <span className="font-display font-semibold text-sm text-foreground">Prediction</span>
                      </div>
                      <p className="text-sm text-muted-foreground font-body leading-relaxed pl-6">
                        {conv.response.prediction}
                      </p>
                    </motion.div>

                    {/* Separator */}
                    {idx < conversations.length - 1 && (
                      <div className="border-t border-border mt-8" />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Loading state */}
            {loading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3"
              >
                <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center flex-shrink-0 sonar-pulse">
                  <Sparkles size={14} className="text-accent-foreground" />
                </div>
                <div className="pt-1.5 space-y-2">
                  <p className="text-sm text-muted-foreground font-body">Viz is analyzing your data…</p>
                  <div className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-accent"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={feedEndRef} />
          </div>
        )}

        {/* Sticky input when in conversation mode */}
        {!showLanding && (
          <div className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-sm border-t border-border">
            <div className="max-w-3xl mx-auto px-4 py-4">
              <QueryInput onSubmit={handleQuery} disabled={loading} />
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <FileUploadModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onFileProcessed={(name) => setDataSource(name)}
      />
    </div>
  );
};

export default Index;
