import React, { useState } from 'react';
import { ComprehensionQuestion } from '../data/lessonData';
import { UserProgress } from '../App';

interface ComprehensionQuizProps {
  questions: ComprehensionQuestion[];
  progress: UserProgress;
  recordAnswer: (questionId: number, isCorrect: boolean) => void;
}

export const ComprehensionQuiz: React.FC<ComprehensionQuizProps> = ({
  questions,
  progress,
  recordAnswer
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Map<number, number>>(new Map());
  const [submittedQuestions, setSubmittedQuestions] = useState<Set<number>>(new Set());

  const handleSelectAnswer = (questionId: number, optionIndex: number) => {
    if (!submittedQuestions.has(questionId)) {
      setSelectedAnswers(prev => {
        const newMap = new Map(prev);
        newMap.set(questionId, optionIndex);
        return newMap;
      });
    }
  };

  const handleSubmitAnswer = (question: ComprehensionQuestion) => {
    const selectedAnswer = selectedAnswers.get(question.id);
    if (selectedAnswer !== undefined) {
      const isCorrect = selectedAnswer === question.correctAnswer;
      recordAnswer(question.id, isCorrect);
      setSubmittedQuestions(prev => new Set([...prev, question.id]));
    }
  };

  return (
    <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6">
      <h3 className="text-xl font-bold text-orange-800 mb-4">✅ 理解测试</h3>
      
      <div className="space-y-6">
        {questions.map((question) => {
          const selectedAnswer = selectedAnswers.get(question.id);
          const isSubmitted = submittedQuestions.has(question.id);
          const wasAnswered = progress.answeredQuestions.has(question.id);
          const wasCorrect = progress.answeredQuestions.get(question.id);

          return (
            <div key={question.id} className="bg-white rounded-lg p-4 shadow-sm">
              <p className="font-semibold text-gray-800 mb-3">{question.question}</p>
              
              <div className="space-y-2 mb-3">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrectAnswer = index === question.correctAnswer;
                  const showCorrect = isSubmitted && isCorrectAnswer;
                  const showIncorrect = isSubmitted && isSelected && !isCorrectAnswer;

                  return (
                    <button
                      key={index}
                      onClick={() => handleSelectAnswer(question.id, index)}
                      disabled={isSubmitted}
                      className={`w-full text-left px-4 py-2 rounded border-2 transition-colors ${
                        showCorrect
                          ? 'bg-green-100 border-green-500 text-green-900'
                          : showIncorrect
                          ? 'bg-red-100 border-red-500 text-red-900'
                          : isSelected
                          ? 'bg-blue-100 border-blue-500 text-blue-900'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      } ${isSubmitted ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-center gap-2">
                        {isSelected && !isSubmitted && (
                          <span className="text-blue-600">●</span>
                        )}
                        {showCorrect && <span className="text-green-600">✓</span>}
                        {showIncorrect && <span className="text-red-600">✗</span>}
                        <span>{option}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {!isSubmitted && selectedAnswer !== undefined && (
                <button
                  onClick={() => handleSubmitAnswer(question)}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
                >
                  提交答案
                </button>
              )}

              {isSubmitted && (
                <div className={`mt-3 p-3 rounded ${
                  wasCorrect ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'
                }`}>
                  <p className={`font-semibold mb-1 ${
                    wasCorrect ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {wasCorrect ? '✓ 正确!' : '✗ 错误'}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">解析: </span>
                    {question.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};