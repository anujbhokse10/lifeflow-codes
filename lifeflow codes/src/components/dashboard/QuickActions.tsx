import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card } from "@/components/ui/card";
import { Upload, MessageSquare, Bell, FileText } from "lucide-react";
import { motion } from "framer-motion";

const actions = [
  {
    title: "Upload Document",
    description: "Add new files",
    icon: Upload,
    url: "Upload",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Chat with AI",
    description: "Ask questions",
    icon: MessageSquare,
    url: "Chat",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Set Reminder",
    description: "Create task",
    icon: Bell,
    url: "Reminders",
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Browse Library",
    description: "View all docs",
    icon: FileText,
    url: "Library",
    gradient: "from-green-500 to-teal-500",
  },
];

export default function QuickActions() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {actions.map((action, index) => (
        <motion.div
          key={action.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <Link to={createPageUrl(action.url)}>
            <Card className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-none bg-white/80 backdrop-blur-lg group">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
              <p className="text-sm text-gray-500">{action.description}</p>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}