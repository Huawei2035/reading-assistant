import React, { useState } from 'react';
import { ReadingView } from './components/ReadingView';
import { VocabularyView } from './components/VocabularyView';
import { ExerciseView } from './components/ExerciseView';
import { ProgressView } from './components/ProgressView';
import { paragraphs, vocabularyList, comprehensionQuestions, vocabularyExercises } from './data/lessonData';

type ViewMode = 'reading' | 'vocabulary' | 'exercise' | 'progress';
type ChineseDisplayMode = 'all' | 'titles' | 'click' | 'none';

export interface UserProgress {
  completedParagraphs: Set<number>;
  masteredVocabulary: Set<string>;
  learningVocabulary: Set<string>;
  answeredQuestions: Map<number, boolean>;
  totalScore: number;
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('reading');
  const [currentParagraph, setCurrentParagraph] = useState<number>(1);
  const [chineseMode, setChineseMode] = useState<ChineseDisplayMode>('click');
  const [selectedVocabulary, setSelectedVocabulary] = useState<string | null>(null);
  
  // User progress state
  const [progress, setProgress] = useState<UserProgress>({
    completedParagraphs: new Set(),
    masteredVocabulary: new Set(),
    learningVocabulary: new Set(),
    answeredQuestions: new Map(),
    totalScore: 0
  });

  const markParagraphComplete = (paragraphId: number) => {
    setProgress(prev => ({
      ...prev,
      completedParagraphs: new Set([...prev.completedParagraphs, paragraphId])
    }));
  };

  const markVocabularyMastered = (word: string) => {
    setProgress(prev => {
      const newLearning = new Set(prev.learningVocabulary);
      newLearning.delete(word);
      return {
        ...prev,
        learningVocabulary: newLearning,
        masteredVocabulary: new Set([...prev.masteredVocabulary, word])
      };
    });
  };

  const markVocabularyLearning = (word: string) => {
    setProgress(prev => ({
      ...prev,
      learningVocabulary: new Set([...prev.learningVocabulary, word])
    }));
  };

  const recordAnswer = (questionId: number, isCorrect: boolean) => {
    setProgress(prev => {
      const newAnswers = new Map(prev.answeredQuestions);
      newAnswers.set(questionId, isCorrect);
      return {
        ...prev,
        answeredQuestions: newAnswers,
        totalScore: prev.totalScore + (isCorrect ? 5 : 0)
      };
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-blue-800 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
              <h1 className="text-xl md:text-2xl font-bold text-white">
                英语自学平台
              </h1>
            </div>
            <nav className="flex gap-2 md:gap-4">
              <button
                onClick={() => setCurrentView('reading')}
                className={`px-3 py-2 rounded-lg font-semibold transition-colors ${
                  currentView === 'reading'
                    ? 'bg-orange-500 text-white'
                    : 'bg-blue-700 text-blue-100 hover:bg-blue-600'
                }`}
              >
                📚 阅读
              </button>
              <button
                onClick={() => setCurrentView('vocabulary')}
                className={`px-3 py-2 rounded-lg font-semibold transition-colors ${
                  currentView === 'vocabulary'
                    ? 'bg-orange-500 text-white'
                    : 'bg-blue-700 text-blue-100 hover:bg-blue-600'
                }`}
              >
                📘 生词本
              </button>
              <button
                onClick={() => setCurrentView('exercise')}
                className={`px-3 py-2 rounded-lg font-semibold transition-colors ${
                  currentView === 'exercise'
                    ? 'bg-orange-500 text-white'
                    : 'bg-blue-700 text-blue-100 hover:bg-blue-600'
                }`}
              >
                ✏️ 练习
              </button>
              <button
                onClick={() => setCurrentView('progress')}
                className={`px-3 py-2 rounded-lg font-semibold transition-colors ${
                  currentView === 'progress'
                    ? 'bg-orange-500 text-white'
                    : 'bg-blue-700 text-blue-100 hover:bg-blue-600'
                }`}
              >
                📊 进度
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto p-4">
        {currentView === 'reading' && (
          <ReadingView
            currentParagraph={currentParagraph}
            setCurrentParagraph={setCurrentParagraph}
            chineseMode={chineseMode}
            setChineseMode={setChineseMode}
            selectedVocabulary={selectedVocabulary}
            setSelectedVocabulary={setSelectedVocabulary}
            progress={progress}
            markParagraphComplete={markParagraphComplete}
            markVocabularyMastered={markVocabularyMastered}
            markVocabularyLearning={markVocabularyLearning}
            recordAnswer={recordAnswer}
          />
        )}
        {currentView === 'vocabulary' && (
          <VocabularyView
            progress={progress}
            markVocabularyMastered={markVocabularyMastered}
            markVocabularyLearning={markVocabularyLearning}
          />
        )}
        {currentView === 'exercise' && (
          <ExerciseView
            progress={progress}
            recordAnswer={recordAnswer}
          />
        )}
        {currentView === 'progress' && (
          <ProgressView progress={progress} />
        )}
      </main>

      {/* Footer */}
      <footer className="text-center p-4 mt-8 text-gray-500 text-sm border-t border-gray-200">
        <p>新视野大学英语 - Book 1 Unit 6B: Shaping Young Lives with Sports</p>
      </footer>
    </div>
  );
};

export default App;
