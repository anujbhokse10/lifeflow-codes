
import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus, Filter, Bell } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReminderCard from "../components/reminders/ReminderCard";
import ReminderForm from "../components/reminders/ReminderForm";
import { isToday, isTomorrow, isPast, parseISO } from "date-fns";

export default function Reminders() {
  const [showForm, setShowForm] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const queryClient = useQueryClient();

  const { data: reminders = [], isLoading } = useQuery({
    queryKey: ['reminders'],
    queryFn: () => base44.entities.Reminder.list('due_date'),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Reminder.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
      setShowForm(false);
      setEditingReminder(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Reminder.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
      setShowForm(false);
      setEditingReminder(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Reminder.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
    },
  });

  const handleSubmit = (data) => {
    if (editingReminder) {
      updateMutation.mutate({ id: editingReminder.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleToggleComplete = (reminder) => {
    updateMutation.mutate({
      id: reminder.id,
      data: { ...reminder, completed: !reminder.completed },
    });
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this reminder?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (reminder) => {
    setEditingReminder(reminder);
    setShowForm(true);
  };

  const filteredReminders = reminders.filter(reminder => {
    try {
      const dueDate = parseISO(reminder.due_date);
      switch (activeTab) {
        case "today":
          return !reminder.completed && isToday(dueDate);
        case "upcoming":
          return !reminder.completed && !isPast(dueDate);
        case "overdue":
          return !reminder.completed && isPast(dueDate) && !isToday(dueDate);
        case "completed":
          return reminder.completed;
        default:
          return true;
      }
    } catch {
      return activeTab === "all";
    }
  });

  const todayCount = reminders.filter(r => {
    try {
      return !r.completed && isToday(parseISO(r.due_date));
    } catch {
      return false;
    }
  }).length;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Reminders
            </h1>
            <p className="text-gray-600 mt-1">
              {todayCount > 0 ? `${todayCount} reminder${todayCount > 1 ? 's' : ''} due today` : 'Stay organized and on track'}
            </p>
          </div>

          <Button
            onClick={() => {
              setEditingReminder(null);
              setShowForm(true);
            }}
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-xl"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Reminder
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white border border-purple-100">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="today">Today</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="overdue">Overdue</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        {showForm && (
          <ReminderForm
            reminder={editingReminder}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingReminder(null);
            }}
            isProcessing={createMutation.isPending || updateMutation.isPending}
          />
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="h-48 bg-white rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filteredReminders.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-4">
              <Bell className="w-10 h-10 text-purple-500" />
            </div>
            <p className="text-gray-500 text-lg">No reminders found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onToggleComplete={handleToggleComplete}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
