import React from 'react';
import { paragraphs } from '../data/lessonData';

interface ParagraphNavigationProps {
  currentParagraph: number;
  setCurrentParagraph: (id: number) => void;
  completedParagraphs: Set<number>;
}

export const ParagraphNavigation: React.FC<ParagraphNavigationProps> = ({
  currentParagraph,
  setCurrentParagraph,
  completedParagraphs
}) => {
  const completedCount = completedParagraphs.size;
  const totalCount = paragraphs.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sticky top-20">
      <h3 className="font-bold text-gray-800 mb-3">段落导航</h3>
      
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>进度</span>
          <span>{completedCount}/{totalCount}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Paragraph List */}
      <div className="space-y-2">
        {paragraphs.map((para) => (
          <button
            key={para.id}
            onClick={() => setCurrentParagraph(para.id)}
            className={`w-full text-left px-3 py-2 rounded transition-colors ${
              currentParagraph === para.id
                ? 'bg-blue-600 text-white'
                : completedParagraphs.has(para.id)
                ? 'bg-green-100 text-green-800 hover:bg-green-200'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Para {para.id}</span>
              {completedParagraphs.has(para.id) && (
                <span className="text-green-600">✓</span>
              )}
              {currentParagraph === para.id && (
                <span>■</span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};