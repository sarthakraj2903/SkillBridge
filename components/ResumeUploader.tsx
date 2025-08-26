
import React, { useState, useCallback } from 'react';
import { UploadIcon, FileIcon, CheckCircleIcon } from './icons';

// pdfjs is loaded from CDN in index.html
declare const pdfjsLib: any;

interface ResumeUploaderProps {
  onTextExtracted: (text: string) => void;
  onProcessing: (isProcessing: boolean) => void;
}

const ResumeUploader: React.FC<ResumeUploaderProps> = ({ onTextExtracted, onProcessing }) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    const file = files[0];
    if (file.type !== 'application/pdf') {
        setError('Please upload a PDF file.');
        setFileName(null);
        return;
    }

    onProcessing(true);
    setError(null);
    setFileName(file.name);

    try {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
        
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        let fullText = '';

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map((item: any) => item.str).join(' ');
            fullText += pageText + '\n';
        }
        onTextExtracted(fullText);
    } catch (err) {
        console.error("Failed to parse PDF:", err);
        setError('Could not read the PDF file. Please try another one.');
        setFileName(null);
        onTextExtracted('');
    } finally {
        onProcessing(false);
    }
  }, [onTextExtracted, onProcessing]);

  return (
    <div className="w-full">
        <label htmlFor="resume-upload" className="block text-sm font-medium text-slate-300 mb-2">1. Upload Your Resume (PDF)</label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-base-300 border-dashed rounded-md transition-colors duration-300 hover:border-brand-primary bg-base-200/50">
            <div className="space-y-1 text-center">
                 {fileName ? (
                    <CheckCircleIcon className="mx-auto h-12 w-12 text-green-500" />
                ) : (
                    <UploadIcon className="mx-auto h-12 w-12 text-slate-400" />
                )}
                <div className="flex text-sm text-slate-400">
                    <label
                        htmlFor="resume-upload"
                        className="relative cursor-pointer bg-base-200 rounded-md font-medium text-brand-primary hover:text-brand-secondary focus-within:outline-none"
                    >
                        <span>{fileName ? 'Change file' : 'Upload a file'}</span>
                        <input id="resume-upload" name="resume-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf" />
                    </label>
                    <p className="pl-1">{fileName ? '' : 'or drag and drop'}</p>
                </div>
                {fileName ? (
                     <p className="text-sm text-slate-300 flex items-center justify-center">
                        <FileIcon className="w-4 h-4 mr-2" />
                        {fileName}
                     </p>
                ) : (
                    <p className="text-xs text-slate-500">PDF up to 10MB</p>
                )}
            </div>
        </div>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default ResumeUploader;
