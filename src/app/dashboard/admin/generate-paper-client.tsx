'use client';

import { useState } from 'react';
import { generateQuestionPaper } from '@/ai/flows/generate-question-paper';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import ReactMarkdown from 'react-markdown';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

export type PaperRequest = {
    id: string;
    organizationName: string;
    organizationType: 'school' | 'college' | 'university' | 'government_body';
    subject: string;
    class: string;
    marks: number;
    syllabus: string;
};


export function GeneratePaperClient({ requests }: { requests: PaperRequest[] }) {
  const [selectedRequest, setSelectedRequest] = useState<PaperRequest | null>(null);
  const [generationState, setGenerationState] = useState<{
    pending: boolean;
    data: string;
    error: string | null;
  }>({
    pending: false,
    data: '',
    error: null,
  });

  const handleGenerate = async () => {
    if (!selectedRequest) return;

    setGenerationState({ pending: true, data: '', error: null });

    try {
      const { questionPaper } = await generateQuestionPaper({
        syllabus: selectedRequest.syllabus,
        numberOfQuestions: selectedRequest.marks / 5, // Simple logic for now
        organizationType: selectedRequest.organizationType,
      });
      setGenerationState({ pending: false, data: questionPaper, error: null });
    } catch (error) {
      console.error(error);
      setGenerationState({ pending: false, data: '', error: 'Failed to generate question paper.' });
    }
  };

  const handleSelectRequest = (requestId: string) => {
    const request = requests.find(r => r.id === requestId);
    setSelectedRequest(request || null);
    setGenerationState({ pending: false, data: '', error: null });
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write('<html><head><title>Print Question Paper</title>');
      printWindow.document.write('<style>body { font-family: sans-serif; } table { width: 100%; border-collapse: collapse; } td, th { border: 1px solid #ddd; padding: 8px; } pre { white-space: pre-wrap; word-wrap: break-word; }</style>');
      printWindow.document.write('</head><body>');
      const content = document.getElementById('printable-paper')?.innerHTML;
      if (content) {
        printWindow.document.write(content);
      }
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.print();
    }
  };


  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Generate Question Paper</CardTitle>
          <CardDescription>Select a request to generate a question paper.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="request">Select Request</Label>
            <Select onValueChange={handleSelectRequest} value={selectedRequest?.id || ''}>
              <SelectTrigger>
                <SelectValue placeholder="Select a paper request..." />
              </SelectTrigger>
              <SelectContent>
                {requests.length > 0 ? requests.map((req) => (
                  <SelectItem key={req.id} value={req.id}>
                    {req.organizationName} - {req.subject}
                  </SelectItem>
                )) : <SelectItem value="none" disabled>No requests found</SelectItem>}
              </SelectContent>
            </Select>
          </div>

          {selectedRequest && (
            <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
               <h3 className="font-semibold">{selectedRequest.organizationName}</h3>
               <p className="text-sm"><span className="font-medium">Subject:</span> {selectedRequest.subject}</p>
                <p className="text-sm"><span className="font-medium">Class/Course:</span> {selectedRequest.class}</p>
                <p className="text-sm"><span className="font-medium">Marks:</span> {selectedRequest.marks}</p>
               <p className="text-sm font-medium">Syllabus:</p>
               <pre className="text-sm whitespace-pre-wrap font-sans bg-background p-2 rounded-md max-h-40 overflow-y-auto">{selectedRequest.syllabus}</pre>
            </div>
          )}
          
          <Button onClick={handleGenerate} disabled={generationState.pending || !selectedRequest}>
            {generationState.pending ? 'Generating...' : 'Generate Paper'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Generated Paper</CardTitle>
            <CardDescription>The AI-generated question paper will appear here.</CardDescription>
          </div>
           {generationState.data && (
            <Button variant="outline" size="sm" onClick={handlePrint}>Print</Button>
          )}
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none rounded-md border bg-muted/20 p-4 min-h-[400px] overflow-y-auto">
          {generationState.pending && <p>Generating, please wait...</p>}
          {generationState.error && <p className="text-destructive">{generationState.error}</p>}
          {generationState.data && (
             <div id="printable-paper">
                <ReactMarkdown>{generationState.data}</ReactMarkdown>
             </div>
          )}
          {!generationState.pending && !generationState.data && !generationState.error && (
            <p className="text-muted-foreground">The generated paper will be displayed here.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
