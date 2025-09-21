
import React, { useState, useRef } from 'react';
import { AssistantTask, InputImage } from '../types';
import { ActionButtons } from './ActionButtons';

interface InputPanelProps {
  inputText: string;
  setInputText: (text: string) => void;
  inputImage: InputImage | null;
  setInputImage: (image: InputImage | null) => void;
  onTaskRequest: (task: AssistantTask, customPrompt?: string) => void;
  isLoading: boolean;
}

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // remove the data url prefix
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const InputPanel: React.FC<InputPanelProps> = ({
  inputText,
  setInputText,
  inputImage,
  setInputImage,
  onTaskRequest,
  isLoading,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        setInputImage({ base64, mimeType: file.type });
      } catch (error) {
        console.error("Error converting file to base64", error);
        setInputImage(null);
      }
    }
  };

  const removeImage = () => {
    setInputImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg flex flex-col gap-6 h-full">
      <h2 className="text-xl font-semibold text-white">Your Content</h2>
      <div className="flex-grow flex flex-col gap-4">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste your text here, or type a question..."
          className="w-full h-64 p-4 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none flex-grow"
          disabled={isLoading}
        />

        <div className="flex flex-col gap-2">
            {!inputImage ? (
                 <button 
                 onClick={() => fileInputRef.current?.click()}
                 disabled={isLoading}
                 className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                         <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                     </svg>
                     <span>Add an Image (Optional)</span>
                 </button>
            ) : (
                <div className="relative group">
                    <img 
                        src={`data:${inputImage.mimeType};base64,${inputImage.base64}`} 
                        alt="User upload" 
                        className="w-full h-auto max-h-48 object-contain rounded-lg"
                    />
                    <button
                        onClick={removeImage}
                        disabled={isLoading}
                        className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 text-white rounded-full transition-opacity opacity-0 group-hover:opacity-100 disabled:opacity-50">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}
           
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/webp"
            className="hidden"
            disabled={isLoading}
          />
        </div>
      </div>
      
      <div className="mt-auto pt-4 border-t border-slate-700">
        <ActionButtons onTaskRequest={onTaskRequest} isLoading={isLoading} hasContent={!!inputText || !!inputImage} />
      </div>
    </div>
  );
};
