import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload as UploadIcon, Loader2, CheckCircle } from "lucide-react";
import UploadZone from "../components/upload/UploadZone";
import ProcessingSteps from "../components/upload/ProcessingSteps";
import DocumentPreview from "../components/upload/DocumentPreview";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [extractedData, setExtractedData] = useState(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createDocMutation = useMutation({
    mutationFn: (data) => base44.entities.Document.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
  };

  const handleProcess = async () => {
    if (!file) return;
    setIsProcessing(true);
    setProcessingStep(1);

    try {
      setProcessingStep(2);
      const { file_url } = await base44.integrations.Core.UploadFile({ file });

      setProcessingStep(3);
      const extractResult = await base44.integrations.Core.ExtractDataFromUploadedFile({
        file_url,
        json_schema: await base44.entities.Document.schema(),
      });

      if (extractResult.status === "success") {
        setProcessingStep(4);
        
        const aiResult = await base44.integrations.Core.InvokeLLM({
          prompt: `Analyze this document and provide:
1. A clear title (if not already provided)
2. Tags for categorization (max 5 tags)
3. A brief summary (2-3 sentences)
4. If it's a bill/expense, extract the amount

Document content: ${JSON.stringify(extractResult.output)}`,
          response_json_schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              tags: { type: "array", items: { type: "string" } },
              summary: { type: "string" },
              amount: { type: "number" },
            },
          },
        });

        setExtractedData({
          ...extractResult.output,
          ...aiResult,
          file_url,
        });
        setProcessingStep(5);
      } else {
        throw new Error("Failed to extract data");
      }
    } catch (error) {
      console.error("Error processing file:", error);
      alert("Failed to process the file. Please try again.");
      setIsProcessing(false);
      setProcessingStep(0);
    }
  };

  const handleSave = async (finalData) => {
    setIsProcessing(true);
    await createDocMutation.mutateAsync(finalData);
    navigate(createPageUrl("Library"));
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Upload Document
          </h1>
          <p className="text-gray-600">
            Add new notes, bills, photos, or documents to your library
          </p>
        </div>

        {!extractedData ? (
          <>
            <Card className="border-none shadow-xl bg-white/80 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UploadIcon className="w-6 h-6 text-purple-500" />
                  Select File
                </CardTitle>
              </CardHeader>
              <CardContent>
                <UploadZone onFileSelect={handleFileSelect} selectedFile={file} />
              </CardContent>
            </Card>

            {file && !isProcessing && (
              <Button
                onClick={handleProcess}
                className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-lg py-6 rounded-xl"
              >
                Process Document
              </Button>
            )}

            {isProcessing && (
              <ProcessingSteps currentStep={processingStep} />
            )}
          </>
        ) : (
          <DocumentPreview
            data={extractedData}
            onSave={handleSave}
            onCancel={() => {
              setExtractedData(null);
              setFile(null);
              setIsProcessing(false);
              setProcessingStep(0);
            }}
            isProcessing={isProcessing}
          />
        )}
      </div>
    </div>
  );
}