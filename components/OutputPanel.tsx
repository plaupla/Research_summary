
import React from 'react';
import { AnalysisResult } from '../types';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface OutputPanelProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
}

const SkeletonLoader: React.FC = () => (
  <div className="animate-pulse space-y-6">
    <div className="space-y-3">
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-4/5"></div>
    </div>
    <div className="space-y-3">
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
      <div className="space-y-2">
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
      </div>
    </div>
  </div>
);

const InitialState: React.FC = () => (
    <div className="text-center py-12">
        <svg className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-slate-900 dark:text-white">Awaiting Analysis</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your summary and recommendations will appear here.</p>
    </div>
);

export const OutputPanel: React.FC<OutputPanelProps> = ({ result, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return <SkeletonLoader />;
    }
    if (error) {
      return (
        <div className="rounded-md bg-red-50 dark:bg-red-900/20 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800 dark:text-red-300">Analysis Error</h3>
              <div className="mt-2 text-sm text-red-700 dark:text-red-200">
                <p>{error}</p>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (result) {
      return (
        <div className="space-y-8">
          <div>
            <div className="flex items-center mb-3">
              <DocumentTextIcon className="h-6 w-6 text-indigo-500 mr-3" />
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Summary</h3>
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{result.summary}</p>
            </div>
          </div>
          <div>
            <div className="flex items-center mb-3">
              <SparklesIcon className="h-6 w-6 text-indigo-500 mr-3" />
              <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">Recommendations</h3>
            </div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
              <ul className="space-y-3">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="flex-shrink-0 h-5 w-5 text-green-500 mt-1 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-600 dark:text-slate-300 leading-relaxed">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }
    return <InitialState />;
  };

  return (
    <div className="h-full">
        <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">Synthesis & Recommendations</h2>
        <div className="p-6 bg-slate-100 dark:bg-slate-800/50 rounded-lg min-h-[400px] border border-slate-200 dark:border-slate-700">
            {renderContent()}
        </div>
    </div>
  );
};
