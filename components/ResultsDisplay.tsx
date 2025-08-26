
import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import JsonViewer from './JsonViewer';
import UserFriendlyResults from './UserFriendlyResults';
import { downloadAsJson, downloadAsCsv, downloadAsPdf } from '../services/downloadService';
import { JsonIcon } from './icons/JsonIcon';
import { CsvIcon } from './icons/CsvIcon';
import { PdfIcon } from './icons/PdfIcon';

interface ResultsDisplayProps {
  result: AnalysisResult;
  onReset: () => void;
  fileName: string;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, onReset, fileName }) => {
  const [viewMode, setViewMode] = useState<'friendly' | 'json'>('friendly');
  const baseFileName = fileName.substring(0, fileName.lastIndexOf('.')) || fileName;

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-100">Analysis Complete</h2>
        <div className="flex items-center gap-2">
           <button onClick={() => downloadAsJson(result, baseFileName)} className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-2 px-3 rounded-lg transition-colors text-sm">
              <JsonIcon className="w-5 h-5" />
              JSON
           </button>
           <button onClick={() => downloadAsCsv(result, baseFileName)} className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-2 px-3 rounded-lg transition-colors text-sm">
              <CsvIcon className="w-5 h-5" />
              CSV
           </button>
           <button onClick={() => downloadAsPdf(result, baseFileName)} className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-2 px-3 rounded-lg transition-colors text-sm">
              <PdfIcon className="w-5 h-5" />
              PDF
           </button>
        </div>
      </div>
      
      {/* View Mode Toggle */}
      <div className="flex justify-center mb-6">
        <div className="bg-gray-800 rounded-lg p-1 flex">
          <button
            onClick={() => setViewMode('friendly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'friendly'
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Structured View
          </button>
          <button
            onClick={() => setViewMode('json')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'json'
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            JSON View
          </button>
        </div>
      </div>
      
      <div className="bg-gray-900/50 p-4 sm:p-6 rounded-xl border border-gray-700">
        {viewMode === 'friendly' ? (
          <UserFriendlyResults result={result} />
        ) : (
          <JsonViewer data={result} />
        )}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
        >
          Analyze Another Document
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
