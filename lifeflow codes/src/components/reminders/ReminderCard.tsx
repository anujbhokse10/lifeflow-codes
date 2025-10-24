import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCircle, Circle, Clock, Pencil, Trash2, AlertCircle } from "lucide-react";
import { format, parseISO, isToday, isTomorrow, isPast } from "date-fns";
import { motion } from "framer-motion";

const priorityConfig = {
  high: { color: "from-red-500 to-orange-500", icon: AlertCircle },
  medium: { color: "from-orange-500 to-yellow-500", icon: Clock },
  low: { color: "from-green-500 to-teal-500", icon: CheckCircle },
};

const categoryColors = {
  personal: "bg-purple-100 text-purple-700",
  work: "bg-blue-100 text-blue-700",
  shopping: "bg-pink-100 text-pink-700",
  health: "bg-green-100 text-green-700",
  finance: "bg-orange-100 text-orange-700",
  other: "bg-gray-100 text-gray-700",
};

export default function ReminderCard({ reminder, onToggleComplete, onEdit, onDelete }) {
  const config = priorityConfig[reminder.priority];
  
  const getTimeStatus = () => {
    try {
      const date = parseISO(reminder.due_date);
      if (isPast(date) && !isToday(date)) return { label: "Overdue", class: "bg-red-100 text-red-700" };
      if (isToday(date)) return { label: "Today", class: "bg-blue-100 text-blue-700" };
      if (isTomorrow(date)) return { label: "Tomorrow", class: "bg-purple-100 text-purple-700" };
      return { label: format(date, "MMM d"), class: "bg-gray-100 text-gray-700" };
    } catch {
      return { label: "Soon", class: "bg-gray-100 text-gray-700" };
    }
  };

  const timeStatus = getTimeStatus();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-lg overflow-hidden ${
        reminder.completed ? 'opacity-60' : ''
      }`}>
        <div className={`h-2 bg-gradient-to-r ${config.color}`} />
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <button
              onClick={() => onToggleComplete(reminder)}
              className="flex-shrink-0 mt-1"
            >
              {reminder.completed ? (
                <CheckCircle className="w-6 h-6 text-green-500" />
              ) : (
                <Circle className="w-6 h-6 text-gray-300 hover:text-purple-500 transition-colors" />
              )}
            </button>
            
            <div className="flex-1 mx-3">
              <h3 className={`font-semibold text-lg text-gray-900 mb-2 ${
                reminder.completed ? 'line-through' : ''
              }`}>
                {reminder.title}
              </h3>
              {reminder.description && (
                <p className="text-sm text-gray-600 mb-3">{reminder.description}</p>
              )}
              
              <div className="flex flex-wrap gap-2">
                <Badge className={timeStatus.class}>
                  <Clock className="w-3 h-3 mr-1" />
                  {timeStatus.label}
                </Badge>
                <Badge className={categoryColors[reminder.category]} variant="secondary">
                  {reminder.category}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {reminder.priority} priority
                </Badge>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(reminder)}
                className="hover:bg-purple-50"
              >
                <Pencil className="w-4 h-4 text-purple-600" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(reminder.id)}
                className="hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 text-red-600" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}