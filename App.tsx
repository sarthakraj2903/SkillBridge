
import React, { useState, useCallback, useMemo } from 'react';
import ResumeUploader from './components/ResumeUploader';
import AnalysisReport from './components/AnalysisReport';
import Loader from './components/Loader';
import { generateAnalysis } from './services/geminiService';
import type { AnalysisResult } from './types';
import { GraduationCapIcon } from './components/icons';

const App: React.FC = () => {
    const [resumeText, setResumeText] = useState<string | null>(null);
    const [isParsing, setIsParsing] = useState<boolean>(false);
    const [targetRole, setTargetRole] = useState<string>('');
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleTextExtracted = useCallback((text: string) => {
        setResumeText(text);
    }, []);

    const handleProcessing = useCallback((processing: boolean) => {
        setIsParsing(processing);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!resumeText || !targetRole) {
            setError("Please upload a resume and enter a target role.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);

        try {
            const result = await generateAnalysis(resumeText, targetRole);
            setAnalysisResult(result);
        } catch (err: any) {
            setError(err.message || "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const isButtonDisabled = useMemo(() => {
        return isLoading || isParsing || !resumeText || targetRole.trim() === '';
    }, [isLoading, isParsing, resumeText, targetRole]);
    
    const loaderMessage = useMemo(() => {
        const messages = [
            "Scanning job market trends...",
            "Comparing skills with industry benchmarks...",
            "Identifying opportunities for growth...",
            "Building your custom learning roadmap...",
            "Consulting with our AI career experts..."
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }, []);

    return (
        <div className="min-h-screen bg-base-100 font-sans p-4 sm:p-6 md:p-8">
            <main className="max-w-4xl mx-auto">
                <header className="text-center mb-12">
                    <div className="flex justify-center items-center gap-4 mb-2">
                        <GraduationCapIcon className="w-10 h-10 text-brand-primary"/>
                        <h1 className="text-4xl sm:text-5xl font-bold text-slate-100 tracking-tight">SkillBridge</h1>
                    </div>
                    <p className="text-lg text-slate-400">Your AI-Powered Career Coach</p>
                </header>
                
                {!analysisResult && !isLoading && (
                    <form onSubmit={handleSubmit} className="space-y-8 bg-base-200 p-8 rounded-xl shadow-2xl shadow-black/20">
                        <ResumeUploader onTextExtracted={handleTextExtracted} onProcessing={handleProcessing} />

                        <div>
                            <label htmlFor="target-role" className="block text-sm font-medium text-slate-300 mb-2">2. Enter Your Target Role</label>
                            <input
                                type="text"
                                id="target-role"
                                value={targetRole}
                                onChange={(e) => setTargetRole(e.target.value)}
                                placeholder="e.g., Senior Data Scientist"
                                className="w-full bg-base-300/70 border border-base-300 rounded-md px-3 py-2 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isButtonDisabled}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary disabled:bg-base-300 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors duration-300"
                            >
                                {isParsing ? 'Processing Resume...' : isLoading ? 'Generating...' : 'Generate My Learning Path'}
                            </button>
                        </div>
                    </form>
                )}
                
                {isLoading && <Loader message={loaderMessage} />}

                {error && (
                     <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                     </div>
                )}
                
                {analysisResult && (
                    <div className="mt-8">
                        <AnalysisReport result={analysisResult} />
                        <div className="text-center mt-12">
                            <button
                                onClick={() => {
                                    setAnalysisResult(null);
                                    setResumeText(null);
                                    setTargetRole('');
                                    setError(null);
                                }}
                                className="py-2 px-6 border border-brand-primary text-brand-primary rounded-md hover:bg-brand-primary hover:text-white transition-colors duration-300"
                            >
                                Start a New Analysis
                            </button>
                        </div>
                    </div>
                )}
            </main>
            <footer className="text-center mt-16 text-slate-500 text-sm">
                <p>&copy; {new Date().getFullYear()} SkillBridge. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default App;
