import React from 'react';
import { vocabularyList } from '../data/lessonData';
import { UserProgress } from '../App';

interface VocabularySidebarProps {
  progress: UserProgress;
  setSelectedVocabulary: (word: string) => void;
}

export const VocabularySidebar: React.FC<VocabularySidebarProps> = ({
  progress,
  setSelectedVocabulary
}) => {
  const masteredCount = progress.masteredVocabulary.size;
  const learningCount = progress.learningVocabulary.size;
  
  // Get sample vocabulary to display
  const learningWords = vocabularyList.filter(v => progress.learningVocabulary.has(v.word));
  const displayWords = learningWords.slice(0, 8);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sticky top-20">
      <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
        <span>📘</span>
        <span>生词列表</span>
      </h3>

      {/* Stats */}
      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600">已掌握:</span>
          <span className="font-semibold text-green-600">{masteredCount}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">学习中:</span>
          <span className="font-semibold text-yellow-600">{learningCount}</span>
        </div>
      </div>

      {/* Vocabulary List */}
      {displayWords.length > 0 ? (
        <div className="space-y-2 mb-3">
          {displayWords.map((vocab) => {
            const colorClass = 
              vocab.level === 'advanced' ? 'bg-red-100 text-red-800 border-red-300' :
              vocab.level === 'phrase' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
              'bg-green-100 text-green-800 border-green-300';

            return (
              <button
                key={vocab.word}
                onClick={() => setSelectedVocabulary(vocab.word)}
                className={`w-full text-left px-3 py-2 rounded border ${colorClass} hover:opacity-80 transition-opacity`}
              >
                <div className="font-medium text-sm">{vocab.word}</div>
                <div className="text-xs opacity-75">{vocab.chineseDefinition}</div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-6 text-gray-500 text-sm">
          <p className="mb-2">点击课文中高亮的</p>
          <p className="mb-2">词汇来学习！</p>
          <div className="flex flex-col gap-2 text-xs">
            <div className="flex items-center justify-center gap-2">
              <span className="inline-block w-3 h-3 bg-red-400 rounded"></span>
              <span>高级词汇</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="inline-block w-3 h-3 bg-yellow-400 rounded"></span>
              <span>重要短语</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="inline-block w-3 h-3 bg-green-400 rounded"></span>
              <span>常用搭配</span>
            </div>
          </div>
        </div>
      )}

      {/* Hint */}
      <div className="text-xs text-gray-500 mt-4 p-2 bg-gray-50 rounded">
        💡 提示: 点击文章中的高亮词汇查看详细解释
      </div>
    </div>
  );
};