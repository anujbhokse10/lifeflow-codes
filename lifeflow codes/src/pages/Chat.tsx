
import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Sparkles, Loader2, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MessageBubble from "../components/chat/MessageBubble";
import SuggestedQuestions from "../components/chat/SuggestedQuestions";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef(null);
  const queryClient = useQueryClient();

  const { data: messages = [] } = useQuery({
    queryKey: ['chatMessages'],
    queryFn: () => base44.entities.ChatMessage.list('created_date'),
  });

  const { data: documents = [] } = useQuery({
    queryKey: ['documents'],
    queryFn: () => base44.entities.Document.list(),
  });

  const { data: reminders = [] } = useQuery({
    queryKey: ['reminders'],
    queryFn: () => base44.entities.Reminder.list(),
  });

  const createMessageMutation = useMutation({
    mutationFn: (data) => base44.entities.ChatMessage.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chatMessages'] });
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!message.trim() || isProcessing) return;

    const userMessage = message;
    setMessage("");
    setIsProcessing(true);

    await createMessageMutation.mutateAsync({
      message: userMessage,
      role: "user",
    });

    try {
      const context = `
Available documents: ${documents.map(d => `${d.title} (${d.file_type}): ${d.content?.substring(0, 200)}`).join('\n')}
Available reminders: ${reminders.map(r => `${r.title} - Due: ${r.due_date}`).join('\n')}
`;

      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are LifeFlow, a helpful AI assistant managing personal data. 
User question: ${userMessage}
Context: ${context}

Provide a helpful, concise response. If creating a reminder is mentioned, suggest details.
If searching for documents, reference specific ones from the context.
If summarizing expenses, calculate from the bills in context.
Be friendly and conversational.`,
      });

      await createMessageMutation.mutateAsync({
        message: response,
        role: "assistant",
      });
    } catch (error) {
      await createMessageMutation.mutateAsync({
        message: "I apologize, but I encountered an error processing your request. Please try again.",
        role: "assistant",
      });
    }

    setIsProcessing(false);
  };

  const handleSuggestedQuestion = (question) => {
    setMessage(question);
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="bg-white/80 backdrop-blur-lg border-b border-purple-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Chat with LifeFlow
              </h1>
              <p className="text-sm text-gray-500">Ask me anything about your data</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="w-10 h-10 text-purple-500" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Start a conversation</h2>
              <p className="text-gray-500 mb-8">Ask me to find documents, summarize expenses, or set reminders</p>
              <SuggestedQuestions onSelect={handleSuggestedQuestion} />
            </div>
          )}

          <AnimatePresence>
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
          </AnimatePresence>

          {isProcessing && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-purple-100"
            >
              <Loader2 className="w-5 h-5 text-purple-500 animate-spin" />
              <span className="text-gray-600">Thinking...</span>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-lg border-t border-purple-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 rounded-xl border-purple-200 focus:border-purple-400 bg-white"
              disabled={isProcessing}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!message.trim() || isProcessing}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-xl px-6"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
