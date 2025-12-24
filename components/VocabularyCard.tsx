import React from 'react';
import { Vocabulary } from '../data/lessonData';

interface VocabularyCardProps {
  vocabulary: Vocabulary;
  onClose: () => void;
  markVocabularyMastered: (word: string) => void;
  markVocabularyLearning: (word: string) => void;
  isMastered: boolean;
  isLearning: boolean;
}

export const VocabularyCard: React.FC<VocabularyCardProps> = ({
  vocabulary,
  onClose,
  markVocabularyMastered,
  markVocabularyLearning,
  isMastered,
  isLearning
}) => {
  const levelColor = 
    vocabulary.level === 'advanced' ? 'text-red-600' :
    vocabulary.level === 'phrase' ? 'text-yellow-600' :
    'text-green-600';

  const levelLabel =
    vocabulary.level === 'advanced' ? '🔴 高级词汇' :
    vocabulary.level === 'phrase' ? '🟡 重要短语' :
    '🟢 常用搭配';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-2xl font-bold ${levelColor}`}>{vocabulary.word}</span>
            <span className="text-sm">{levelLabel}</span>
          </div>
          <p className="text-gray-600 text-sm">{vocabulary.partOfSpeech}</p>
          {vocabulary.etymology && (
            <p className="text-gray-500 text-xs">词根: {vocabulary.etymology}</p>
          )}
        </div>

        {/* Definitions */}
        <div className="space-y-3 mb-4">
          <div>
            <p className="text-sm font-semibold text-gray-700">英文释义:</p>
            <p className="text-gray-800">{vocabulary.definition}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700">中文释义:</p>
            <p className="text-gray-800">{vocabulary.chineseDefinition}</p>
          </div>
        </div>

        {/* Example */}
        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">例句:</p>
          <p className="text-gray-800 italic mb-2">{vocabulary.exampleSentence}</p>
          <p className="text-gray-600 text-sm">{vocabulary.exampleTranslation}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          {!isMastered && (
            <>
              {!isLearning && (
                <button
                  onClick={() => {
                    markVocabularyLearning(vocabulary.word);
                    onClose();
                  }}
                  className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors font-medium"
                >
                  加入生词本
                </button>
              )}
              <button
                onClick={() => {
                  markVocabularyMastered(vocabulary.word);
                  onClose();
                }}
                className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                已掌握
              </button>
            </>
          )}
          {isMastered && (
            <div className="flex-1 px-4 py-2 bg-green-100 text-green-700 rounded-lg text-center font-medium">
              ✓ 已掌握
            </div>
          )}
        </div>
      </div>
    </div>
  );
};