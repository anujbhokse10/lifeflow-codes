import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Bell, Clock, AlertCircle } from "lucide-react";
import { format, parseISO, isToday, isTomorrow, isPast } from "date-fns";
import { Badge } from "@/components/ui/badge";

export default function UpcomingReminders({ reminders, isLoading }) {
  const getTimeLabel = (dateStr) => {
    try {
      const date = parseISO(dateStr);
      if (isPast(date) && !isToday(date)) return { label: "Overdue", color: "bg-red-100 text-red-700" };
      if (isToday(date)) return { label: "Today", color: "bg-blue-100 text-blue-700" };
      if (isTomorrow(date)) return { label: "Tomorrow", color: "bg-purple-100 text-purple-700" };
      return { label: format(date, "MMM d"), color: "bg-gray-100 text-gray-700" };
    } catch {
      return { label: "Soon", color: "bg-gray-100 text-gray-700" };
    }
  };

  const priorityColors = {
    high: "text-red-500",
    medium: "text-orange-500",
    low: "text-green-500",
  };

  return (
    <Card className="border-none shadow-lg bg-white/80 backdrop-blur-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Upcoming Reminders</CardTitle>
        <Link to={createPageUrl("Reminders")}>
          <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700">
            View All
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : reminders.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No pending reminders</p>
        ) : (
          <div className="space-y-3">
            {reminders.slice(0, 5).map((reminder) => {
              const timeInfo = getTimeLabel(reminder.due_date);
              
              return (
                <div
                  key={reminder.id}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-purple-50 transition-colors"
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-sm`}>
                    <Bell className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-gray-900 truncate">{reminder.title}</p>
                      <AlertCircle className={`w-3 h-3 ${priorityColors[reminder.priority]}`} />
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={timeInfo.color}>
                        <Clock className="w-3 h-3 mr-1" />
                        {timeInfo.label}
                      </Badge>
                      {reminder.category && (
                        <Badge variant="outline" className="text-xs capitalize">
                          {reminder.category}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}