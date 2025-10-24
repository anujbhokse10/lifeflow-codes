import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, X, Tag } from "lucide-react";

const fileTypes = ["note", "bill", "photo", "document", "savings", "insurance", "emi", "other"];
const financialCategories = ["expense", "savings", "insurance", "emi", "income", "investment"];

export default function DocumentPreview({ data, onSave, onCancel, isProcessing }) {
  const [editedData, setEditedData] = useState(data);

  const handleChange = (field, value) => {
    setEditedData(prev => ({ ...prev, [field]: value }));
  };

  const handleTagAdd = (newTag) => {
    if (newTag && !editedData.tags?.includes(newTag)) {
      setEditedData(prev => ({
        ...prev,
        tags: [...(prev.tags || []), newTag],
      }));
    }
  };

  const handleTagRemove = (tagToRemove) => {
    setEditedData(prev => ({
      ...prev,
      tags: (prev.tags || []).filter(tag => tag !== tagToRemove),
    }));
  };

  return (
    <Card className="border-none shadow-xl bg-white/80 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="w-6 h-6 text-green-500" />
          Review & Save Document
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={editedData.title || ""}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="Document title"
            className="rounded-xl"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="type">Type</Label>
            <Select
              value={editedData.file_type || "other"}
              onValueChange={(value) => handleChange("file_type", value)}
            >
              <SelectTrigger className="rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {fileTypes.map((type) => (
                  <SelectItem key={type} value={type} className="capitalize">
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="financial_category">Financial Category</Label>
            <Select
              value={editedData.financial_category || ""}
              onValueChange={(value) => handleChange("financial_category", value)}
            >
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {financialCategories.map((category) => (
                  <SelectItem key={category} value={category} className="capitalize">
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="summary">Summary</Label>
          <Textarea
            id="summary"
            value={editedData.summary || ""}
            onChange={(e) => handleChange("summary", e.target.value)}
            placeholder="Brief summary"
            className="rounded-xl h-24"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={editedData.date || ""}
              onChange={(e) => handleChange("date", e.target.value)}
              className="rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount (₹)</Label>
            <Input
              id="amount"
              type="number"
              value={editedData.amount || ""}
              onChange={(e) => handleChange("amount", parseFloat(e.target.value))}
              placeholder="0.00"
              className="rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Tags</Label>
          <div className="flex flex-wrap gap-2 mb-2">
            {editedData.tags?.map((tag, index) => (
              <Badge key={index} className="bg-purple-100 text-purple-700 pr-1">
                <Tag className="w-3 h-3 mr-1" />
                {tag}
                <button
                  onClick={() => handleTagRemove(tag)}
                  className="ml-2 hover:bg-purple-200 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
          <Input
            placeholder="Add tag and press Enter"
            className="rounded-xl"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleTagAdd(e.target.value);
                e.target.value = '';
              }
            }}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Extracted Content</Label>
          <Textarea
            id="content"
            value={editedData.content || ""}
            onChange={(e) => handleChange("content", e.target.value)}
            placeholder="Document content"
            className="rounded-xl h-32"
          />
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-3">
        <Button
          variant="outline"
          onClick={onCancel}
          disabled={isProcessing}
          className="rounded-xl"
        >
          Cancel
        </Button>
        <Button
          onClick={() => onSave(editedData)}
          disabled={isProcessing}
          className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 rounded-xl"
        >
          {isProcessing ? "Saving..." : "Save Document"}
        </Button>
      </CardFooter>
    </Card>
  );
}