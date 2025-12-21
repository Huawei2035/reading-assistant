import React, { useState } from 'react';
import { Article, LanguagePoint } from '../articles/genderFriendship';

interface ArticleViewerProps {
  article: Article;
  onBack: () => void;
}

const getColorForType = (type: LanguagePoint['type']): string => {
  switch (type) {
    case 'phrase':
      return 'bg-blue-500/20 border-blue-400 text-blue-300';
    case 'pattern':
      return 'bg-green-500/20 border-green-400 text-green-300';
    case 'grammar':
      return 'bg-purple-500/20 border-purple-400 text-purple-300';
    case 'vocabulary':
      return 'bg-orange-500/20 border-orange-400 text-orange-300';
    default:
      return 'bg-slate-500/20 border-slate-400 text-slate-300';
  }
};

const getLabelForType = (type: LanguagePoint['type']): string => {
  switch (type) {
    case 'phrase':
      return '词组';
    case 'pattern':
      return '句型';
    case 'grammar':
      return '语法';
    case 'vocabulary':
      return '词汇';
    default:
      return '';
  }
};

const LanguagePointBadge: React.FC<{ point: LanguagePoint }> = ({ point }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  
  return (
    <span 
      className="relative inline-block"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <span className={`px-2 py-0.5 rounded border font-bold cursor-help ${getColorForType(point.type)}`}>
        {point.text}
      </span>
      {showTooltip && (
        <span className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-800 border border-slate-600 rounded-lg shadow-xl text-sm">
          <div className="mb-2">
            <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${getColorForType(point.type)}`}>
              {getLabelForType(point.type)}
            </span>
          </div>
          {point.translation && (
            <div className="text-slate-300 mb-1">
              <span className="font-semibold">中文：</span>{point.translation}
            </div>
          )}
          {point.explanation && (
            <div className="text-slate-400 text-xs">
              <span className="font-semibold">说明：</span>{point.explanation}
            </div>
          )}
        </span>
      )}
    </span>
  );
};

const highlightText = (text: string, languagePoints: LanguagePoint[] = []): React.ReactNode => {
  if (!languagePoints || languagePoints.length === 0) {
    return text;
  }

  // Sort points by their position in text (longest first to avoid partial matches)
  const sortedPoints = [...languagePoints].sort((a, b) => b.text.length - a.text.length);
  
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  const textLower = text.toLowerCase();
  
  // Track which positions have been highlighted
  const highlightedRanges: Array<[number, number]> = [];
  
  sortedPoints.forEach((point) => {
    const pointTextLower = point.text.toLowerCase();
    let index = textLower.indexOf(pointTextLower, 0);
    
    while (index !== -1) {
      // Check if this range overlaps with already highlighted ranges
      const overlaps = highlightedRanges.some(([start, end]) => 
        (index >= start && index < end) || (index + point.text.length > start && index + point.text.length <= end)
      );
      
      if (!overlaps) {
        highlightedRanges.push([index, index + point.text.length]);
      }
      
      index = textLower.indexOf(pointTextLower, index + 1);
    }
  });
  
  // Sort ranges by start position
  highlightedRanges.sort((a, b) => a[0] - b[0]);
  
  // Build the highlighted text
  highlightedRanges.forEach(([start, end]) => {
    if (start > lastIndex) {
      parts.push(text.substring(lastIndex, start));
    }
    
    const highlightedText = text.substring(start, end);
    const point = sortedPoints.find(p => p.text.toLowerCase() === highlightedText.toLowerCase());
    
    if (point) {
      parts.push(
        <LanguagePointBadge key={`${start}-${end}`} point={point} />
      );
    }
    
    lastIndex = end;
  });
  
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  
  return <>{parts}</>;
};

export const ArticleViewer: React.FC<ArticleViewerProps> = ({ article, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 p-4 sticky top-0 z-10">
        <div className="container mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            返回
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">{article.title}</h1>
            <p className="text-lg text-slate-400">{article.titleChinese}</p>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8 max-w-5xl">
        {/* Legend */}
        <div className="mb-8 p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold mb-4 text-white">语言点图例 (Language Points Legend)</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded border font-bold bg-blue-500/20 border-blue-400 text-blue-300">
                词组
              </span>
              <span className="text-sm text-slate-400">Phrases</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded border font-bold bg-green-500/20 border-green-400 text-green-300">
                句型
              </span>
              <span className="text-sm text-slate-400">Patterns</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded border font-bold bg-purple-500/20 border-purple-400 text-purple-300">
                语法
              </span>
              <span className="text-sm text-slate-400">Grammar</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded border font-bold bg-orange-500/20 border-orange-400 text-orange-300">
                词汇
              </span>
              <span className="text-sm text-slate-400">Vocabulary</span>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-400 italic">
            💡 提示：将鼠标悬停在高亮的语言点上，可以查看中文翻译和详细说明。
          </p>
        </div>

        {/* Article Content */}
        <div className="space-y-8">
          {article.paragraphs.map((paragraph, index) => (
            <div key={index} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              {/* English */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-blue-400 mb-2 uppercase tracking-wide">English</h4>
                <p className="text-base leading-relaxed text-slate-200">
                  {highlightText(paragraph.english, paragraph.languagePoints)}
                </p>
              </div>
              
              {/* Chinese */}
              <div className="pt-4 border-t border-slate-700">
                <h4 className="text-sm font-semibold text-green-400 mb-2 uppercase tracking-wide">中文翻译</h4>
                <p className="text-base leading-relaxed text-slate-300">
                  {paragraph.chinese}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Box */}
        <div className="mt-12 p-6 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl border border-blue-700/50">
          <h3 className="text-xl font-bold mb-3 text-white flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            学习要点 (Key Takeaways)
          </h3>
          <ul className="space-y-2 text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-1">✓</span>
              <span>本文探讨了男女在友谊表达方式上的差异</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-1">✓</span>
              <span>包含丰富的词组、句型和语法结构，适合英语学习</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-1">✓</span>
              <span>通过个人故事展示叙事技巧和情感表达</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
};
