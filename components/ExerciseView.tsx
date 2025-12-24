import React, { useState } from 'react';
import { comprehensionQuestions, vocabularyExercises } from '../data/lessonData';
import { UserProgress } from '../App';

interface ExerciseViewProps {
  progress: UserProgress;
  recordAnswer: (questionId: number, isCorrect: boolean) => void;
}

export const ExerciseView: React.FC<ExerciseViewProps> = ({
  progress,
  recordAnswer
}) => {
  const [selectedExercise, setSelectedExercise] = useState<'comprehension' | 'vocabulary'>('comprehension');
  const [vocabAnswers, setVocabAnswers] = useState<Map<number, string>>(new Map());
  const [submittedVocabExercises, setSubmittedVocabExercises] = useState<Set<number>>(new Set());

  const handleVocabAnswerSelect = (exerciseId: number, answer: string) => {
    if (!submittedVocabExercises.has(exerciseId)) {
      setVocabAnswers(prev => {
        const newMap = new Map(prev);
        newMap.set(exerciseId, answer);
        return newMap;
      });
    }
  };

  const handleVocabSubmit = (exerciseId: number, correctAnswer: string) => {
    const selectedAnswer = vocabAnswers.get(exerciseId);
    if (selectedAnswer) {
      const isCorrect = selectedAnswer === correctAnswer;
      setSubmittedVocabExercises(prev => new Set([...prev, exerciseId]));
      // We could track vocab exercise answers separately if needed
    }
  };

  // Calculate statistics
  const totalComprehensionQuestions = comprehensionQuestions.length;
  const answeredComprehensionQuestions = progress.answeredQuestions.size;
  const correctComprehensionAnswers = Array.from(progress.answeredQuestions.values()).filter(v => v).length;
  const comprehensionAccuracy = answeredComprehensionQuestions > 0 
    ? Math.round((correctComprehensionAnswers / answeredComprehensionQuestions) * 100) 
    : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center gap-3">
          <span>✏️</span>
          <span>练习题库</span>
        </h2>

        {/* Exercise Type Selection */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setSelectedExercise('comprehension')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              selectedExercise === 'comprehension'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            📖 阅读理解题
          </button>
          <button
            onClick={() => setSelectedExercise('vocabulary')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              selectedExercise === 'vocabulary'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            📝 词汇练习
          </button>
        </div>

        {/* Comprehension Statistics */}
        {selectedExercise === 'comprehension' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">总题数</p>
              <p className="text-3xl font-bold text-blue-600">{totalComprehensionQuestions}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">已完成</p>
              <p className="text-3xl font-bold text-green-600">{answeredComprehensionQuestions}</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">正确率</p>
              <p className="text-3xl font-bold text-orange-600">{comprehensionAccuracy}%</p>
            </div>
          </div>
        )}

        {/* Comprehension Exercises */}
        {selectedExercise === 'comprehension' && (
          <div className="space-y-6">
            <p className="text-gray-600 mb-4">
              这些问题来自文章的各个段落。在阅读视图中完成每个段落后，可以回答相应的理解测试题。
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <p className="font-semibold text-blue-800">💡 提示</p>
              <p className="text-blue-700 text-sm mt-1">
                请前往"阅读"页面，在每个段落下方找到对应的理解测试题
              </p>
            </div>

            {/* Show a summary of questions by paragraph */}
            <div className="space-y-4">
              {[1, 2, 3, 4, 5, 6, 7].map(paraId => {
                const paraQuestions = comprehensionQuestions.filter(q => q.paragraphId === paraId);
                const answeredCount = paraQuestions.filter(q => progress.answeredQuestions.has(q.id)).length;
                const correctCount = paraQuestions.filter(q => progress.answeredQuestions.get(q.id) === true).length;

                return (
                  <div key={paraId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800">Paragraph {paraId}</h3>
                        <p className="text-sm text-gray-600">
                          {paraQuestions.length} 道题目
                        </p>
                      </div>
                      <div className="text-right">
                        {answeredCount > 0 ? (
                          <>
                            <p className="text-sm text-gray-600">
                              已完成: {answeredCount}/{paraQuestions.length}
                            </p>
                            <p className="text-sm font-semibold text-green-600">
                              正确: {correctCount}
                            </p>
                          </>
                        ) : (
                          <span className="text-sm text-gray-400">未开始</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Vocabulary Exercises */}
        {selectedExercise === 'vocabulary' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">词汇填空练习</h3>
            
            {vocabularyExercises.map((exercise) => {
              const selectedAnswer = vocabAnswers.get(exercise.id);
              const isSubmitted = submittedVocabExercises.has(exercise.id);
              const isCorrect = selectedAnswer === exercise.correctAnswer;

              return (
                <div key={exercise.id} className="bg-gray-50 rounded-lg p-6">
                  <p className="text-lg font-medium text-gray-800 mb-4">{exercise.question}</p>
                  
                  {exercise.options && (
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {exercise.options.map((option) => {
                        const isSelected = selectedAnswer === option;
                        const showCorrect = isSubmitted && option === exercise.correctAnswer;
                        const showIncorrect = isSubmitted && isSelected && option !== exercise.correctAnswer;

                        return (
                          <button
                            key={option}
                            onClick={() => handleVocabAnswerSelect(exercise.id, option)}
                            disabled={isSubmitted}
                            className={`px-4 py-3 rounded-lg border-2 text-left transition-colors ${
                              showCorrect
                                ? 'bg-green-100 border-green-500 text-green-900'
                                : showIncorrect
                                ? 'bg-red-100 border-red-500 text-red-900'
                                : isSelected
                                ? 'bg-blue-100 border-blue-500 text-blue-900'
                                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                            } ${isSubmitted ? 'cursor-default' : 'cursor-pointer'}`}
                          >
                            <div className="flex items-center gap-2">
                              {showCorrect && <span className="text-green-600 text-xl">✓</span>}
                              {showIncorrect && <span className="text-red-600 text-xl">✗</span>}
                              <span className="font-medium">{option}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {!isSubmitted && selectedAnswer && (
                    <button
                      onClick={() => handleVocabSubmit(exercise.id, exercise.correctAnswer as string)}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      提交答案
                    </button>
                  )}

                  {isSubmitted && (
                    <div className={`mt-4 p-4 rounded-lg ${
                      isCorrect ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'
                    }`}>
                      <p className={`font-semibold mb-2 ${
                        isCorrect ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {isCorrect ? '✓ 正确!' : '✗ 错误'}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">解析: </span>
                        {exercise.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};