import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Circle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  { id: 1, title: "Uploading file", description: "Securely uploading your document" },
  { id: 2, title: "Uploading complete", description: "File stored successfully" },
  { id: 3, title: "Extracting content", description: "Reading and analyzing document" },
  { id: 4, title: "AI analysis", description: "Generating tags and summary" },
  { id: 5, title: "Complete", description: "Ready to save" },
];

export default function ProcessingSteps({ currentStep }) {
  return (
    <Card className="border-none shadow-xl bg-white/80 backdrop-blur-lg">
      <CardContent className="p-6">
        <div className="space-y-4">
          {steps.map((step) => {
            const isComplete = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            const isPending = currentStep < step.id;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: step.id * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  isComplete 
                    ? 'bg-gradient-to-br from-green-500 to-teal-500' 
                    : isCurrent 
                    ? 'bg-gradient-to-br from-purple-500 to-blue-500' 
                    : 'bg-gray-200'
                }`}>
                  {isComplete ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : isCurrent ? (
                    <Loader2 className="w-6 h-6 text-white animate-spin" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${
                    isComplete || isCurrent ? 'text-gray-900' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </p>
                  <p className="text-sm text-gray-500">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}