import React, { useState } from 'react';
import { paragraphs, vocabularyList, comprehensionQuestions } from '../data/lessonData';
import { UserProgress } from '../App';
import { VocabularyCard } from './VocabularyCard';
import { ParagraphNavigation } from './ParagraphNavigation';
import { VocabularySidebar } from './VocabularySidebar';
import { ComprehensionQuiz } from './ComprehensionQuiz';

type ChineseDisplayMode = 'all' | 'titles' | 'click' | 'none';

interface ReadingViewProps {
  currentParagraph: number;
  setCurrentParagraph: (id: number) => void;
  chineseMode: ChineseDisplayMode;
  setChineseMode: (mode: ChineseDisplayMode) => void;
  selectedVocabulary: string | null;
  setSelectedVocabulary: (word: string | null) => void;
  progress: UserProgress;
  markParagraphComplete: (id: number) => void;
  markVocabularyMastered: (word: string) => void;
  markVocabularyLearning: (word: string) => void;
  recordAnswer: (questionId: number, isCorrect: boolean) => void;
}

export const ReadingView: React.FC<ReadingViewProps> = ({
  currentParagraph,
  setCurrentParagraph,
  chineseMode,
  setChineseMode,
  selectedVocabulary,
  setSelectedVocabulary,
  progress,
  markParagraphComplete,
  markVocabularyMastered,
  markVocabularyLearning,
  recordAnswer
}) => {
  const [showChineseForSentences, setShowChineseForSentences] = useState<Set<number>>(new Set());
  const [showQuiz, setShowQuiz] = useState(false);

  const paragraph = paragraphs.find(p => p.id === currentParagraph);
  if (!paragraph) return null;

  const highlightVocabulary = (text: string) => {
    let result = text;
    const sortedVocab = [...vocabularyList].sort((a, b) => b.word.length - a.word.length);
    
    sortedVocab.forEach(vocab => {
      const regex = new RegExp(`\\b(${vocab.word})\\b`, 'gi');
      const colorClass = 
        vocab.level === 'advanced' ? 'bg-red-200 text-red-900 cursor-pointer hover:bg-red-300' :
        vocab.level === 'phrase' ? 'bg-yellow-200 text-yellow-900 cursor-pointer hover:bg-yellow-300' :
        'bg-green-200 text-green-900 cursor-pointer hover:bg-green-300';
      
      result = result.replace(regex, `<mark class="${colorClass}" data-word="${vocab.word}">$1</mark>`);
    });
    
    return result;
  };

  const handleTextClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'MARK') {
      const word = target.getAttribute('data-word');
      if (word) {
        setSelectedVocabulary(word);
        markVocabularyLearning(word);
      }
    }
  };

  const toggleSentenceChinese = (index: number) => {
    setShowChineseForSentences(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const shouldShowChinese = () => {
    if (chineseMode === 'all') return true;
    if (chineseMode === 'none') return false;
    return false; // for 'click' and 'titles', we handle separately
  };

  const currentQuestions = comprehensionQuestions.filter(q => q.paragraphId === currentParagraph);
  const selectedVocabData = vocabularyList.find(v => v.word === selectedVocabulary);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Left Sidebar - Paragraph Navigation */}
      <div className="lg:col-span-2">
        <ParagraphNavigation
          currentParagraph={currentParagraph}
          setCurrentParagraph={setCurrentParagraph}
          completedParagraphs={progress.completedParagraphs}
        />
      </div>

      {/* Main Reading Area */}
      <div className="lg:col-span-7 bg-white rounded-lg shadow-md p-6">
        {/* Title and Controls */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-blue-900 mb-2">
            Shaping Young Lives with Sports
          </h2>
          <p className="text-gray-600 mb-4">让运动塑造年轻人的人生</p>
          
          {/* Display Mode Controls */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setChineseMode('all')}
              className={`px-3 py-1 rounded text-sm font-medium ${
                chineseMode === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              全部显示中文
            </button>
            <button
              onClick={() => setChineseMode('titles')}
              className={`px-3 py-1 rounded text-sm font-medium ${
                chineseMode === 'titles'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              仅显示标题中文
            </button>
            <button
              onClick={() => setChineseMode('click')}
              className={`px-3 py-1 rounded text-sm font-medium ${
                chineseMode === 'click'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              点击显示中文 (推荐)
            </button>
            <button
              onClick={() => setChineseMode('none')}
              className={`px-3 py-1 rounded text-sm font-medium ${
                chineseMode === 'none'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              完全隐藏中文
            </button>
          </div>
        </div>

        {/* Paragraph Content */}
        <div className="border-2 border-blue-100 rounded-lg p-6 mb-6">
          <h3 className="text-xl font-bold text-blue-800 mb-2">
            📖 Paragraph {paragraph.id}
          </h3>
          {(chineseMode === 'all' || chineseMode === 'titles') && (
            <p className="text-gray-600 mb-4">{paragraph.title}</p>
          )}

          {/* Pre-reading Question */}
          {paragraph.preReadingQuestion && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
              <p className="font-semibold text-yellow-800">🤔 Pre-reading Question:</p>
              <p className="text-gray-700">{paragraph.preReadingQuestion}</p>
            </div>
          )}

          {/* English Text with Vocabulary Highlighting */}
          <div 
            className="text-lg leading-relaxed mb-4 text-gray-800"
            dangerouslySetInnerHTML={{ __html: highlightVocabulary(paragraph.englishText) }}
            onClick={handleTextClick}
          />

          {/* Chinese Translation */}
          {chineseMode === 'all' && (
            <div className="border-t pt-4 mt-4">
              <p className="text-gray-600 leading-relaxed">{paragraph.chineseText}</p>
            </div>
          )}

          {chineseMode === 'click' && (
            <button
              onClick={() => toggleSentenceChinese(paragraph.id)}
              className="mt-4 px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
            >
              {showChineseForSentences.has(paragraph.id) ? '隐藏中文翻译' : '显示中文翻译'}
            </button>
          )}

          {chineseMode === 'click' && showChineseForSentences.has(paragraph.id) && (
            <div className="border-t pt-4 mt-4">
              <p className="text-gray-600 leading-relaxed">{paragraph.chineseText}</p>
            </div>
          )}

          {/* Key Points */}
          {paragraph.keyPoints && paragraph.keyPoints.length > 0 && (
            <div className="bg-green-50 border-l-4 border-green-400 p-4 mt-4">
              <p className="font-semibold text-green-800 mb-2">🔑 Key Points:</p>
              <ul className="list-disc list-inside space-y-1">
                {paragraph.keyPoints.map((point, idx) => (
                  <li key={idx} className="text-gray-700">{point}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Sentence Patterns */}
          {paragraph.sentencePatterns && paragraph.sentencePatterns.length > 0 && (
            <div className="bg-purple-50 border-l-4 border-purple-400 p-4 mt-4">
              <p className="font-semibold text-purple-800 mb-2">🔍 Sentence Patterns:</p>
              {paragraph.sentencePatterns.map((pattern, idx) => (
                <div key={idx} className="mb-3">
                  <p className="font-medium text-gray-800">{pattern.pattern}</p>
                  <p className="text-sm text-gray-600 italic">{pattern.usage}</p>
                  <div className="mt-1 ml-4">
                    {pattern.examples.map((example, eidx) => (
                      <p key={eidx} className="text-sm text-gray-700">• {example}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Discussion Question */}
          {paragraph.discussionQuestion && (
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-4">
              <p className="font-semibold text-blue-800">💬 Discussion Question:</p>
              <p className="text-gray-700">{paragraph.discussionQuestion}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setShowQuiz(!showQuiz)}
              className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors font-medium"
            >
              {showQuiz ? '隐藏测试' : '📝 完成理解测试'}
            </button>
            {!progress.completedParagraphs.has(paragraph.id) && (
              <button
                onClick={() => markParagraphComplete(paragraph.id)}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors font-medium"
              >
                ✓ 标记为已完成
              </button>
            )}
            {progress.completedParagraphs.has(paragraph.id) && (
              <span className="px-4 py-2 bg-green-100 text-green-700 rounded font-medium">
                ✓ 已完成
              </span>
            )}
          </div>
        </div>

        {/* Comprehension Quiz */}
        {showQuiz && currentQuestions.length > 0 && (
          <ComprehensionQuiz
            questions={currentQuestions}
            progress={progress}
            recordAnswer={recordAnswer}
          />
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setCurrentParagraph(Math.max(1, currentParagraph - 1))}
            disabled={currentParagraph === 1}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>
          <button
            onClick={() => setCurrentParagraph(Math.min(paragraphs.length, currentParagraph + 1))}
            disabled={currentParagraph === paragraphs.length}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>
      </div>

      {/* Right Sidebar - Vocabulary */}
      <div className="lg:col-span-3">
        <VocabularySidebar
          progress={progress}
          setSelectedVocabulary={setSelectedVocabulary}
        />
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