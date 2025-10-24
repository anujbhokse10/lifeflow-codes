import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { FileText, Receipt, Image as ImageIcon, File, ExternalLink } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

const fileTypeIcons = {
  note: FileText,
  bill: Receipt,
  photo: ImageIcon,
  document: File,
  other: File,
};

const fileTypeColors = {
  note: "from-blue-500 to-cyan-500",
  bill: "from-orange-500 to-red-500",
  photo: "from-purple-500 to-pink-500",
  document: "from-green-500 to-teal-500",
  other: "from-gray-500 to-gray-600",
};

export default function RecentDocuments({ documents, isLoading }) {
  return (
    <Card className="border-none shadow-lg bg-white/80 backdrop-blur-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Documents</CardTitle>
        <Link to={createPageUrl("Library")}>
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
        ) : documents.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No documents yet</p>
        ) : (
          <div className="space-y-3">
            {documents.slice(0, 5).map((doc) => {
              const Icon = fileTypeIcons[doc.file_type] || File;
              const gradient = fileTypeColors[doc.file_type] || fileTypeColors.other;
              
              return (
                <div
                  key={doc.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-purple-50 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shadow-sm`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{doc.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-gray-500">
                        {format(new Date(doc.created_date), "MMM d, yyyy")}
                      </p>
                      {doc.amount && (
                        <Badge variant="secondary" className="text-xs">
                          ₹{doc.amount}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <a
                    href={doc.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-700"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}