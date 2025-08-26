
import React, { useState, useCallback } from 'react';
import { AnalysisResult } from './types';
import FileUpload from './components/FileUpload';
import ResultsDisplay from './components/ResultsDisplay';
import Loader from './components/Loader';
import { extractTextFromFile } from './services/fileExtractor';
import { analyzeRfpText } from './services/geminiService';

const App: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [progressMessage, setProgressMessage] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    const handleFileSelect = useCallback(async (selectedFile: File) => {
        if (!selectedFile) return;

        // Simple file type validation
        if (!['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(selectedFile.type)) {
            setError('Invalid file type. Please upload a PDF or DOCX file.');
            return;
        }

        setFile(selectedFile);
        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);
        
        try {
            setProgressMessage('Extracting text from document...');
            const extractedText = await extractTextFromFile(selectedFile, setProgressMessage);
            
            if (!extractedText || extractedText.trim().length < 100) {
                 throw new Error('Could not extract sufficient text from the document. The document might be empty, corrupted, or a scanned image that could not be processed.');
            }

            setProgressMessage('Analyzing RFP with Gemini AI... This may take a moment.');
            const result = await analyzeRfpText(extractedText);
            setAnalysisResult(result);
        } catch (err) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Analysis Failed: ${errorMessage}`);
        } finally {
            setIsLoading(false);
            setProgressMessage('');
        }
    }, []);
    
    const handleReset = () => {
        setFile(null);
        setAnalysisResult(null);
        setError(null);
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
            <header className="w-full max-w-5xl text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
                    RFP Security Analyzer
                </h1>
                <p className="text-gray-400 mt-2 text-lg">
                    Upload an RFP document to automatically extract key security requirements and commercial terms.
                </p>
            </header>

            <main className="w-full max-w-5xl bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-700">
                {isLoading && <Loader message={progressMessage} />}
                
                {error && (
                    <div className="text-center p-4">
                        <div className="bg-red-900/50 text-red-300 border border-red-700 rounded-lg p-4 mb-4">
                            <p className="font-bold">Error</p>
                            <p>{error}</p>
                        </div>
                        <button
                            onClick={handleReset}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {!isLoading && !analysisResult && !error && (
                    <FileUpload onFileSelect={handleFileSelect} />
                )}

                {!isLoading && analysisResult && (
                    <ResultsDisplay result={analysisResult} onReset={handleReset} fileName={file?.name || 'analysis'} />
                )}
            </main>
            
            <footer className="w-full max-w-5xl text-center mt-8 text-gray-500 text-sm">
                <p>Powered by Google Gemini. For demonstration purposes only.</p>
            </footer>
        </div>
    );
};

export default App;
