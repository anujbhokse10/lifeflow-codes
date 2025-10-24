import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Receipt, Image as ImageIcon, File, ExternalLink, Tag, PiggyBank, Shield, CreditCard } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const fileTypeIcons = {
  note: FileText,
  bill: Receipt,
  photo: ImageIcon,
  document: File,
  savings: PiggyBank,
  insurance: Shield,
  emi: CreditCard,
  other: File,
};

const fileTypeGradients = {
  note: "from-blue-500 to-cyan-500",
  bill: "from-orange-500 to-red-500",
  photo: "from-purple-500 to-pink-500",
  document: "from-green-500 to-teal-500",
  savings: "from-emerald-500 to-green-500",
  insurance: "from-indigo-500 to-purple-500",
  emi: "from-rose-500 to-pink-500",
  other: "from-gray-500 to-gray-600",
};

export default function DocumentCard({ document }) {
  const Icon = fileTypeIcons[document.file_type] || File;
  const gradient = fileTypeGradients[document.file_type] || fileTypeGradients.other;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-lg overflow-hidden group">
        <div className={`h-2 bg-gradient-to-r ${gradient}`} />
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
              <Icon className="w-7 h-7 text-white" />
            </div>
            <a
              href={document.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-700"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-2">
              {document.title}
            </h3>
            {document.summary && (
              <p className="text-sm text-gray-600 line-clamp-2">{document.summary}</p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">
              {format(new Date(document.created_date), "MMM d, yyyy")}
            </span>
            {document.amount && (
              <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-none">
                ₹{document.amount}
              </Badge>
            )}
          </div>

          {document.tags && document.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {document.tags.slice(0, 3).map((tag, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}