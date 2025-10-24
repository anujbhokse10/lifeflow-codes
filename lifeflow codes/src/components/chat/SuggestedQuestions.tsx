import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const questions = [
  "Show me all my bills from this month",
  "Summarize my expenses",
  "Find my grocery shopping list",
  "Remind me to pay electricity bill tomorrow",
  "What documents did I upload last week?",
];

export default function SuggestedQuestions({ onSelect }) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {questions.map((question, index) => (
        <motion.div
          key={question}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <Button
            variant="outline"
            onClick={() => onSelect(question)}
            className="rounded-full border-purple-200 hover:border-purple-400 hover:bg-purple-50 transition-all"
          >
            {question}
          </Button>
        </motion.div>
      ))}
    </div>
  );
}