import { motion } from "framer-motion";

const EXAMPLES = [
  "Show me monthly sales revenue for Q3 broken down by region",
  "What are the top-performing product categories this year?",
  "Display customer growth trends over the last 12 months",
  "Compare revenue vs profit margins by department",
  "Show me the market share breakdown for our products",
];

interface ExampleQuestionsProps {
  onSelect: (question: string) => void;
}

export function ExampleQuestions({ onSelect }: ExampleQuestionsProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground font-display font-medium">
        Example questions you can ask Viz
      </p>
      <div className="flex flex-wrap gap-2">
        {EXAMPLES.map((q, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.3 }}
            onClick={() => onSelect(q)}
            className="text-left text-sm px-4 py-2.5 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-primary transition-colors font-body"
          >
            {q}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
