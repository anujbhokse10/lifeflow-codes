import React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileText, Receipt, Image as ImageIcon, File, ExternalLink, Tag, PiggyBank, Shield, CreditCard } from "lucide-react";
import { format } from "date-fns";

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

export default function DocumentList({ documents }) {
  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-purple-50 border-b border-purple-100">
            <TableHead className="font-semibold">Document</TableHead>
            <TableHead className="font-semibold">Type</TableHead>
            <TableHead className="font-semibold">Date</TableHead>
            <TableHead className="font-semibold">Tags</TableHead>
            <TableHead className="font-semibold">Amount</TableHead>
            <TableHead className="font-semibold"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((doc) => {
            const Icon = fileTypeIcons[doc.file_type] || File;
            
            return (
              <TableRow key={doc.id} className="hover:bg-purple-50 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{doc.title}</p>
                      {doc.summary && (
                        <p className="text-xs text-gray-500 line-clamp-1">{doc.summary}</p>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="capitalize">
                    {doc.file_type}
                  </Badge>
                </TableCell>
                <TableCell className="text-gray-600">
                  {format(new Date(doc.created_date), "MMM d, yyyy")}
                </TableCell>
                <TableCell>
                  {doc.tags && doc.tags.length > 0 ? (
                    <div className="flex gap-1">
                      {doc.tags.slice(0, 2).map((tag, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {doc.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{doc.tags.length - 2}
                        </Badge>
                      )}
                    </div>
                  ) : (
                    <span className="text-gray-400 text-sm">-</span>
                  )}
                </TableCell>
                <TableCell>
                  {doc.amount ? (
                    <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                      ₹{doc.amount}
                    </Badge>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </TableCell>
                <TableCell>
                  <a
                    href={doc.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-700"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}