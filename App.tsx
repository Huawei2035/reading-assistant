
import React, { useState, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { AssistantTask, InputImage } from './types';
import { runAssistant } from './services/geminiService';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [inputImage, setInputImage] = useState<InputImage | null>(null);
  const [output, setOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [activeTask, setActiveTask] = useState<AssistantTask | null>(null);

  const handleTaskRequest = useCallback(async (task: AssistantTask, customPrompt?: string) => {
    if (!inputText && !inputImage) {
      setError('Please provide some text or an image to get started.');
      return;
    }

    setIsLoading(true);
    setError('');
    setOutput('');
    setActiveTask(task);

    try {
      const result = await runAssistant(task, inputText, inputImage, customPrompt);
      setOutput(result);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(`An error occurred: ${e.message}`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
      setActiveTask(null);
    }
  }, [inputText, inputImage]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 p-4 sticky top-0 z-10">
        <div className="container mx-auto flex items-center gap-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
          </svg>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Gemini Reading Assistant
          </h1>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputPanel
            inputText={inputText}
            setInputText={setInputText}
            inputImage={inputImage}
            setInputImage={setInputImage}
            onTaskRequest={handleTaskRequest}
            isLoading={isLoading}
          />
          <OutputPanel
            output={output}
            isLoading={isLoading}
            error={error}
            activeTask={activeTask}
          />
        </div>
      </main>

       <footer className="text-center p-4 mt-8 text-slate-500 text-sm">
        <p>Powered by Google Gemini. Built by a world-class senior frontend React engineer.</p>
      </footer>
    </div>
  );
};

export default App;
