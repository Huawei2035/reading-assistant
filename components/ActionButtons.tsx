
import React, { useState } from 'react';
import { AssistantTask } from '../types';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { ChildIcon } from './icons/ChildIcon';
import { KeyIcon } from './icons/KeyIcon';
import { QuestionIcon } from './icons/QuestionIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ActionButtonsProps {
  onTaskRequest: (task: AssistantTask, customPrompt?: string) => void;
  isLoading: boolean;
  hasContent: boolean;
}

interface ActionButtonConfig {
  task: AssistantTask;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const actions: ActionButtonConfig[] = [
  { task: AssistantTask.Summarize, label: "Summarize", icon: BookOpenIcon, description: "Get a quick summary of the content." },
  { task: AssistantTask.ELI5, label: "Explain (ELI5)", icon: ChildIcon, description: "Simplify complex topics." },
  { task: AssistantTask.KeyConcepts, label: "Key Concepts", icon: KeyIcon, description: "Extract main ideas and keywords." },
];

export const ActionButtons: React.FC<ActionButtonsProps> = ({ onTaskRequest, isLoading, hasContent }) => {
  const [question, setQuestion] = useState('');

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
        onTaskRequest(AssistantTask.AskQuestion, question);
    } else {
        // If question input is empty, use the main textarea's content as the question
        onTaskRequest(AssistantTask.AskQuestion);
    }
  };

  return (
    <div className="flex flex-col gap-4">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {actions.map(({ task, label, icon: Icon, description }) => (
          <button
            key={task}
            onClick={() => onTaskRequest(task)}
            disabled={isLoading || !hasContent}
            title={description}
            className="group flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 text-slate-200 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-700 disabled:hover:text-slate-200"
          >
            <Icon className="h-5 w-5" />
            <span className="font-semibold">{label}</span>
          </button>
        ))}
      </div>
       <form onSubmit={handleQuestionSubmit} className="flex gap-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a specific question..."
          className="flex-grow p-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
          disabled={isLoading || !hasContent}
        />
        <button
          type="submit"
          disabled={isLoading || !hasContent}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <QuestionIcon className="h-5 w-5" />
          <span className="font-semibold">Ask</span>
        </button>
      </form>
    </div>
  );
};
