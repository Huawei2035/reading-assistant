import React from 'react';
import { UserProgress } from '../App';
import { paragraphs, vocabularyList, comprehensionQuestions } from '../data/lessonData';

interface ProgressViewProps {
  progress: UserProgress;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ progress }) => {
  // Calculate statistics
  const completedParagraphsCount = progress.completedParagraphs.size;
  const totalParagraphs = paragraphs.length;
  const paragraphProgress = totalParagraphs > 0 ? Math.round((completedParagraphsCount / totalParagraphs) * 100) : 0;

  const masteredVocabCount = progress.masteredVocabulary.size;
  const learningVocabCount = progress.learningVocabulary.size;
  const totalVocab = vocabularyList.length;
  const vocabProgress = totalVocab > 0 ? Math.round((masteredVocabCount / totalVocab) * 100) : 0;

  const answeredQuestionsCount = progress.answeredQuestions.size;
  const totalQuestions = comprehensionQuestions.length;
  const correctAnswers = Array.from(progress.answeredQuestions.values()).filter(v => v).length;
  const exerciseProgress = totalQuestions > 0 ? Math.round((answeredQuestionsCount / totalQuestions) * 100) : 0;
  const accuracy = answeredQuestionsCount > 0 ? Math.round((correctAnswers / answeredQuestionsCount) * 100) : 0;

  // Calculate achievements
  const achievements = [];
  if (completedParagraphsCount === totalParagraphs) {
    achievements.push({ icon: '📚', title: '勤奋读者', description: '完成全部7个段落' });
  }
  if (masteredVocabCount >= 50) {
    achievements.push({ icon: '💡', title: '词汇大师', description: '掌握50个以上单词' });
  }
  if (correctAnswers === totalQuestions && answeredQuestionsCount === totalQuestions) {
    achievements.push({ icon: '🎯', title: '满分达人', description: '所有测验100分' });
  }
  if (completedParagraphsCount >= 5) {
    achievements.push({ icon: '⚡', title: '积极学习者', description: '完成5个以上段落' });
  }

  // Calculate overall completion
  const overallProgress = Math.round((paragraphProgress + vocabProgress + exerciseProgress) / 3);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-3xl font-bold text-blue-900 mb-6 flex items-center gap-3">
          <span>📊</span>
          <span>我的学习数据</span>
        </h2>

        {/* Overall Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-semibold text-gray-800">总体完成度</h3>
            <span className="text-3xl font-bold text-blue-600">{overallProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-6">
            <div
              className="bg-gradient-to-r from-blue-500 to-green-500 h-6 rounded-full transition-all duration-300 flex items-center justify-center text-white text-sm font-medium"
              style={{ width: `${overallProgress}%` }}
            >
              {overallProgress > 10 && `${overallProgress}%`}
            </div>
          </div>
        </div>

        {/* Detailed Progress */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Paragraphs */}
          <div className="bg-blue-50 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-800">已完成段落</h4>
              <span className="text-2xl">📖</span>
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>进度</span>
                <span>{completedParagraphsCount}/{totalParagraphs}</span>
              </div>
              <div className="w-full bg-blue-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${paragraphProgress}%` }}
                />
              </div>
            </div>
            <p className="text-3xl font-bold text-blue-600">{paragraphProgress}%</p>
          </div>

          {/* Vocabulary */}
          <div className="bg-green-50 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-800">词汇掌握度</h4>
              <span className="text-2xl">📘</span>
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>已掌握/总数</span>
                <span>{masteredVocabCount}/{totalVocab}</span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-3">
                <div
                  className="bg-green-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${vocabProgress}%` }}
                />
              </div>
            </div>
            <p className="text-3xl font-bold text-green-600">{vocabProgress}%</p>
            <p className="text-sm text-gray-600 mt-2">学习中: {learningVocabCount}</p>
          </div>

          {/* Exercises */}
          <div className="bg-orange-50 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-800">练习完成度</h4>
              <span className="text-2xl">✏️</span>
            </div>
            <div className="mb-3">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>已完成/总数</span>
                <span>{answeredQuestionsCount}/{totalQuestions}</span>
              </div>
              <div className="w-full bg-orange-200 rounded-full h-3">
                <div
                  className="bg-orange-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${exerciseProgress}%` }}
                />
              </div>
            </div>
            <p className="text-3xl font-bold text-orange-600">{exerciseProgress}%</p>
            <p className="text-sm text-gray-600 mt-2">正确率: {accuracy}%</p>
          </div>
        </div>

        {/* Score Display */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90 mb-1">总积分</p>
              <p className="text-4xl font-bold">{progress.totalScore}</p>
              <p className="text-sm opacity-90 mt-2">继续努力，获取更多积分！</p>
            </div>
            <div className="text-6xl">🏆</div>
          </div>
        </div>

        {/* Achievements */}
        {achievements.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">🏆 已获得徽章</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 text-center"
                >
                  <div className="text-4xl mb-2">{achievement.icon}</div>
                  <p className="font-semibold text-gray-800 text-sm">{achievement.title}</p>
                  <p className="text-xs text-gray-600 mt-1">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Available Achievements */}
        {achievements.length < 4 && (
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">🎯 可获得的徽章</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {!achievements.some(a => a.icon === '📚') && (
                <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 text-center opacity-60">
                  <div className="text-4xl mb-2">📚</div>
                  <p className="font-semibold text-gray-600 text-sm">勤奋读者</p>
                  <p className="text-xs text-gray-500 mt-1">完成全部7个段落</p>
                </div>
              )}
              {!achievements.some(a => a.icon === '💡') && (
                <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 text-center opacity-60">
                  <div className="text-4xl mb-2">💡</div>
                  <p className="font-semibold text-gray-600 text-sm">词汇大师</p>
                  <p className="text-xs text-gray-500 mt-1">掌握50个以上单词</p>
                </div>
              )}
              {!achievements.some(a => a.icon === '🎯') && (
                <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 text-center opacity-60">
                  <div className="text-4xl mb-2">🎯</div>
                  <p className="font-semibold text-gray-600 text-sm">满分达人</p>
                  <p className="text-xs text-gray-500 mt-1">所有测验100分</p>
                </div>
              )}
              {!achievements.some(a => a.icon === '⚡') && (
                <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-4 text-center opacity-60">
                  <div className="text-4xl mb-2">⚡</div>
                  <p className="font-semibold text-gray-600 text-sm">积极学习者</p>
                  <p className="text-xs text-gray-500 mt-1">完成5个以上段落</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Learning Insights */}
        <div className="mt-8 border-t pt-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">💡 学习建议</h3>
          <div className="space-y-3">
            {paragraphProgress < 100 && (
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-blue-800">
                  继续阅读课文，还有 {totalParagraphs - completedParagraphsCount} 个段落等待完成！
                </p>
              </div>
            )}
            {vocabProgress < 50 && (
              <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
                <p className="text-green-800">
                  多点击文章中的高亮词汇，扩充你的词汇量。目标：掌握 {totalVocab} 个词汇！
                </p>
              </div>
            )}
            {exerciseProgress < 100 && (
              <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
                <p className="text-orange-800">
                  完成更多练习题来巩固所学知识。还有 {totalQuestions - answeredQuestionsCount} 道题目！
                </p>
              </div>
            )}
            {accuracy < 80 && answeredQuestionsCount > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                <p className="text-yellow-800">
                  当前正确率 {accuracy}%，建议重新阅读文章并理解关键点。
                </p>
              </div>
            )}
            {overallProgress === 100 && (
              <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                <p className="text-purple-800 font-semibold">
                  🎉 恭喜！你已经完成了所有学习内容。继续保持学习热情！
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};