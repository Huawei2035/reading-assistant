import React, { useState } from 'react';
import { vocabularyList } from '../data/lessonData';
import { UserProgress } from '../App';
import { VocabularyCard } from './VocabularyCard';

interface VocabularyViewProps {
  progress: UserProgress;
  markVocabularyMastered: (word: string) => void;
  markVocabularyLearning: (word: string) => void;
}

type FilterMode = 'all' | 'learning' | 'mastered' | 'notStarted';

export const VocabularyView: React.FC<VocabularyViewProps> = ({
  progress,
  markVocabularyMastered,
  markVocabularyLearning
}) => {
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [selectedVocabulary, setSelectedVocabulary] = useState<string | null>(null);

  const filteredVocabulary = vocabularyList.filter(vocab => {
    switch (filterMode) {
      case 'learning':
        return progress.learningVocabulary.has(vocab.word);
      case 'mastered':
        return progress.masteredVocabulary.has(vocab.word);
      case 'notStarted':
        return !progress.learningVocabulary.has(vocab.word) && !progress.masteredVocabulary.has(vocab.word);
      default:
        return true;
    }
  });

  const masteredCount = progress.masteredVocabulary.size;
  const learningCount = progress.learningVocabulary.size;
  const totalCount = vocabularyList.length;
  const notStartedCount = totalCount - masteredCount - learningCount;
  const masteryPercentage = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const selectedVocabData = vocabularyList.find(v => v.word === selectedVocabulary);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center gap-3">
          <span>📘</span>
          <span>我的生词本</span>
        </h2>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">总词汇数</p>
            <p className="text-3xl font-bold text-blue-600">{totalCount}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">已掌握</p>
            <p className="text-3xl font-bold text-green-600">{masteredCount}</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">学习中</p>
            <p className="text-3xl font-bold text-yellow-600">{learningCount}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">未开始</p>
            <p className="text-3xl font-bold text-gray-600">{notStartedCount}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>词汇掌握度</span>
            <span>{masteredCount}/{totalCount} ({masteryPercentage}%)</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-green-500 h-4 rounded-full transition-all duration-300"
              style={{ width: `${masteryPercentage}%` }}
            />
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterMode === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            全部 ({totalCount})
          </button>
          <button
            onClick={() => setFilterMode('learning')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterMode === 'learning'
                ? 'bg-yellow-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            学习中 ({learningCount})
          </button>
          <button
            onClick={() => setFilterMode('mastered')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterMode === 'mastered'
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            已掌握 ({masteredCount})
          </button>
          <button
            onClick={() => setFilterMode('notStarted')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterMode === 'notStarted'
                ? 'bg-gray-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            未开始 ({notStartedCount})
          </button>
        </div>

        {/* Vocabulary List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVocabulary.map((vocab) => {
            const isMastered = progress.masteredVocabulary.has(vocab.word);
            const isLearning = progress.learningVocabulary.has(vocab.word);
            
            const levelColor = 
              vocab.level === 'advanced' ? 'border-red-300 bg-red-50' :
              vocab.level === 'phrase' ? 'border-yellow-300 bg-yellow-50' :
              'border-green-300 bg-green-50';

            const levelIcon =
              vocab.level === 'advanced' ? '🔴' :
              vocab.level === 'phrase' ? '🟡' :
              '🟢';

            return (
              <div
                key={vocab.word}
                className={`border-2 rounded-lg p-4 cursor-pointer hover:shadow-lg transition-shadow ${levelColor}`}
                onClick={() => setSelectedVocabulary(vocab.word)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span>{levelIcon}</span>
                    <h3 className="font-bold text-lg text-gray-800">{vocab.word}</h3>
                  </div>
                  {isMastered && <span className="text-green-600 text-xl">✓</span>}
                  {isLearning && !isMastered && <span className="text-yellow-600 text-xl">⭐</span>}
                </div>
                <p className="text-sm text-gray-600 mb-1">{vocab.partOfSpeech}</p>
                <p className="text-gray-800 font-medium">{vocab.chineseDefinition}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{vocab.definition}</p>
              </div>
            );
          })}
        </div>

        {filteredVocabulary.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-lg">没有找到词汇</p>
            <p className="text-sm mt-2">尝试选择其他筛选条件</p>
          </div>
        )}
      </div>

      {/* Vocabulary Card Modal */}
      {selectedVocabulary && selectedVocabData && (
        <VocabularyCard
          vocabulary={selectedVocabData}
          onClose={() => setSelectedVocabulary(null)}
          markVocabularyMastered={markVocabularyMastered}
          markVocabularyLearning={markVocabularyLearning}
          isMastered={progress.masteredVocabulary.has(selectedVocabulary)}
          isLearning={progress.learningVocabulary.has(selectedVocabulary)}
        />
      )}
    </div>
  );
};