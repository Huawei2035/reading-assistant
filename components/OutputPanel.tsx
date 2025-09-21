
import React from 'react';
import { AssistantTask } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';

interface OutputPanelProps {
  output: string;
  isLoading: boolean;
  error: string;
  activeTask: AssistantTask | null;
}

const LoadingState: React.FC<{ activeTask: AssistantTask | null }> = ({ activeTask }) => (
  <div className="flex flex-col items-center justify-center h-full text-slate-400">
    <SparklesIcon className="h-12 w-12 text-blue-400 animate-pulse-fast" />
    <p className="mt-4 text-lg font-semibold">
        {activeTask ? `${activeTask}...` : 'Processing...'}
    </p>
    <p className="text-sm">Gemini is thinking</p>
  </div>
);

const EmptyState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-slate-500">
     <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9Z"/><path d="M8 12h8"/><path d="M12 8v8"/>
      </svg>
    <h3 className="text-xl font-semibold text-slate-400">Your results will appear here</h3>
    <p className="mt-2 max-w-md">Enter some text or an image, then choose an action to see the magic happen.</p>
  </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex flex-col items-center justify-center h-full text-center text-red-400 p-4 bg-red-900/20 rounded-lg">
     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
    <h3 className="text-lg font-semibold">Something went wrong</h3>
    <p className="text-sm mt-1">{message}</p>
  </div>
);

export const OutputPanel: React.FC<OutputPanelProps> = ({ output, isLoading, error, activeTask }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg h-full min-h-[500px] flex flex-col">
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <SparklesIcon className="w-6 h-6 text-blue-400" />
            <span>Assistant's Response</span>
        </h2>
        <div className="bg-slate-900 rounded-lg p-4 flex-grow overflow-y-auto text-slate-300">
            {isLoading ? (
                <LoadingState activeTask={activeTask} />
            ) : error ? (
                <ErrorState message={error} />
            ) : output ? (
                <div className="whitespace-pre-wrap text-base leading-relaxed prose prose-invert prose-p:my-2 prose-headings:my-4">
                    {output}
                </div>
            ) : (
                <EmptyState />
            )}
        </div>
    </div>
  );
};
