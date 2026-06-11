import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Play, List, CheckCircle2, AlertCircle, RefreshCcw, Check, X } from 'lucide-react';
import { questions } from './data';
import { QuizState, UserAnswers, Question } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [appState, setAppState] = useState<QuizState>('intro');
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).filter(k => answers[Number(k)]?.length > 0).length;
  const totalQuestions = questions.length;

  // Calculate score logic: 
  // For multiple answers, must select EXACTLY all correct ones and NO incorrect ones
  const score = useMemo(() => {
    let s = 0;
    questions.forEach((q) => {
      const uA = answers[q.id] || [];
      const cA = q.correctAnswers;
      if (uA.length === cA.length && uA.every((val) => cA.includes(val))) {
        s += 1;
      }
    });
    return s;
  }, [answers]);

  const toggleOption = (q: Question, optionIndex: number) => {
    setAnswers((prev) => {
      const current = prev[q.id] || [];
      if (q.type === 'single') {
        return { ...prev, [q.id]: [optionIndex] };
      } else {
        if (current.includes(optionIndex)) {
          return { ...prev, [q.id]: current.filter((i) => i !== optionIndex) };
        } else {
          return { ...prev, [q.id]: [...current, optionIndex] };
        }
      }
    });
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((p) => p + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((p) => p - 1);
    }
  };

  const submitQuiz = () => {
    const unanswered = totalQuestions - answeredCount;
    if (unanswered > 0) {
      if (!window.confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài?`)) {
        return;
      }
    }
    setAppState('results');
    window.scrollTo(0, 0);
  };

  const restartQuiz = () => {
    if (window.confirm('Bạn có chắc chắn muốn làm lại từ đầu? Tất cả kết quả sẽ bị xóa.')) {
      setAnswers({});
      setCurrentIndex(0);
      setAppState('playing');
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (appState !== 'playing') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [appState, currentIndex]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 flex flex-col items-center">
      <AnimatePresence mode="wait">
        {appState === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex items-center justify-center p-6 w-full max-w-4xl"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-12 text-center max-w-2xl w-full">
              <div className="mb-6 inline-flex items-center justify-center p-3 bg-indigo-50 text-indigo-600 rounded-full">
                <List className="w-8 h-8" />
              </div>
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-4">
                Ôn Tập CS116 <br /> Lập Trình Python Cho Máy Học
              </h1>
              <p className="text-slate-500 mb-8 max-w-lg mx-auto leading-relaxed">
                Bộ 50 câu hỏi trắc nghiệm tương tự cấu trúc đề thi cuối kỳ. Lưu ý một số câu yêu cầu chọn "Nhiều đáp án đúng", bạn cần chọn <strong className="text-slate-800 font-medium">tất cả</strong> các phương án chính xác mới được điểm.
              </p>
              
              <button
                onClick={() => setAppState('playing')}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 transition-colors text-white px-8 py-3.5 rounded-full font-medium"
              >
                Bắt đầu làm bài
                <Play className="w-4 h-4 fill-current" />
              </button>
            </div>
          </motion.div>
        )}

        {appState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 w-full flex flex-col md:flex-row max-w-[1400px]"
          >
            {/* Mobile Header / Open Sidebar Button */}
            <div className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-50">
              <span className="font-medium">Tiến độ: {answeredCount}/{totalQuestions}</span>
              <div className="flex gap-2">
                <button 
                  onClick={restartQuiz}
                  className="p-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
                  title="Làm lại bài từ đầu"
                >
                  <RefreshCcw className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Sidebar Navigation */}
            <aside className={cn(
               "md:w-72 bg-white border-r border-slate-200 flex-shrink-0 md:flex flex-col h-[calc(100vh-69px)] md:h-screen sticky top-0 md:top-0 transition-transform z-40 overflow-hidden",
               isSidebarOpen ? "fixed inset-0 top-[69px] w-full" : "hidden md:flex"
            )}>
              <div className="p-6 border-b border-slate-100 hidden md:block">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-semibold text-lg text-slate-900 leading-tight">CS116 - Ôn tập</h2>
                    <div className="mt-1 text-sm text-slate-500 font-medium">
                      Hoàn thành: {answeredCount}/{totalQuestions}
                    </div>
                  </div>
                  <button 
                    onClick={restartQuiz}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    title="Làm lại từ đầu"
                  >
                    <RefreshCcw className="w-5 h-5" />
                  </button>
                </div>
                <div className="w-full bg-slate-100 h-2 mt-4 rounded-full overflow-hidden">
                  <div 
                    className="bg-indigo-500 h-full transition-all duration-300"
                    style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 lg:p-6 grid grid-cols-5 md:grid-cols-4 gap-2 content-start">
                {questions.map((q, i) => {
                  const isAnswered = (answers[q.id]?.length || 0) > 0;
                  const isCurrent = i === currentIndex;
                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        setCurrentIndex(i);
                        setIsSidebarOpen(false);
                      }}
                      className={cn(
                        "h-12 w-full rounded-lg text-sm font-medium transition-all flex items-center justify-center border",
                        isCurrent 
                          ? "border-indigo-600 ring-2 ring-indigo-600 ring-offset-2 bg-indigo-600 text-white" 
                          : isAnswered 
                            ? "bg-slate-800 border-slate-800 text-slate-100 hover:bg-slate-700"
                            : "bg-white border-slate-200 text-slate-600 hover:border-slate-400"
                      )}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>

              <div className="p-4 border-t border-slate-100">
                <button
                  onClick={submitQuiz}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition-colors"
                >
                  Nộp bài
                </button>
              </div>
            </aside>

            {/* Main Question Area */}
            <main className="flex-1 bg-slate-50 flex flex-col items-center">
               <div className="w-full max-w-3xl px-4 py-8 md:py-12 flex-1 flex flex-col">
                  {/* Category & Badge */}
                  <div className="mb-6 flex space-x-3 items-center">
                    <span className="bg-indigo-100/50 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase">
                      {currentQuestion.category}
                    </span>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5",
                      currentQuestion.type === 'multiple' ? "bg-amber-100/50 text-amber-700" : "bg-slate-200/50 text-slate-700"
                    )}>
                      {currentQuestion.type === 'multiple' ? <List className="w-3.5 h-3.5"/> : <CheckCircle2 className="w-3.5 h-3.5"/>}
                      {currentQuestion.type === 'multiple' ? 'Nhiều đáp án (Chọn tất cả)' : 'Một đáp án'}
                    </span>
                  </div>

                  {/* Question Content */}
                  <div className="mb-8 font-serif leading-relaxed">
                    <h3 className="text-xl md:text-2xl font-medium text-slate-900 mb-2">Câu {currentIndex + 1}.</h3>
                    <p className="text-lg md:text-xl text-slate-800 whitespace-pre-wrap">{currentQuestion.content}</p>
                  </div>

                  {/* Options */}
                  <div className="space-y-3 mb-10 w-full flex-1">
                    {currentQuestion.options.map((opt, optIdx) => {
                      const isSelected = (answers[currentQuestion.id] || []).includes(optIdx);
                      return (
                        <button
                          key={optIdx}
                          onClick={() => toggleOption(currentQuestion, optIdx)}
                          className={cn(
                            "w-full text-left p-5 rounded-xl border-2 transition-all flex items-start gap-4",
                            isSelected
                              ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-900/10"
                              : "bg-white border-slate-200 text-slate-700 hover:border-slate-400"
                          )}
                        >
                          <div className={cn(
                            "w-6 h-6 flex-shrink-0 mt-0.5 rounded flex items-center justify-center border-2 transition-colors",
                            currentQuestion.type === 'single' ? 'rounded-full' : 'rounded-md',
                            isSelected ? "border-transparent bg-white/20 text-white" : "border-slate-300"
                          )}>
                            {isSelected && <Check className="w-4 h-4" strokeWidth={3} />}
                          </div>
                          <span className="text-base font-medium font-mono leading-relaxed">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex items-center justify-between border-t border-slate-200 pt-6 mt-auto">
                    <button
                      onClick={handlePrev}
                      disabled={currentIndex === 0}
                      className="px-5 py-2.5 rounded-lg font-medium inline-flex items-center gap-2 text-slate-600 disabled:opacity-40 hover:bg-slate-200/50 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Câu trước
                    </button>
                    {currentIndex === totalQuestions - 1 ? (
                      <button
                        onClick={submitQuiz}
                        className="px-6 py-2.5 rounded-lg font-medium inline-flex items-center gap-2 bg-slate-900 text-white transition-colors hover:bg-slate-800"
                      >
                         Nộp bài
                      </button>
                    ) : (
                      <button
                        onClick={handleNext}
                        className="px-6 py-2.5 rounded-lg font-medium inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 transition-colors hover:bg-indigo-100"
                      >
                        Câu tiếp
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    )}
                  </div>
               </div>
            </main>
          </motion.div>
        )}

        {appState === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-4xl p-4 md:p-8 flex flex-col items-center"
          >
            {/* Score Banner */}
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100 text-center w-full mb-8 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
              <h2 className="text-xl text-slate-500 font-medium mb-2 opacity-80 uppercase tracking-widest">ĐIỂM CỦA BẠN</h2>
              <div className="text-6xl md:text-8xl font-bold tracking-tighter text-slate-900 mb-6 flex items-center justify-center gap-4">
                <span>{score}</span>
                <span className="text-4xl text-slate-300 font-light">/</span>
                <span className="text-4xl text-slate-400">{totalQuestions}</span>
              </div>
              <p className="text-lg text-slate-600 font-medium bg-slate-50 py-2 px-6 rounded-full inline-block">
                Hoàn thành {Math.round((score / totalQuestions) * 100)}% bài thi
              </p>

              <div className="mt-8">
                <button
                   onClick={restartQuiz}
                   className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-slate-800 transition shadow-sm font-medium"
                >
                  <RefreshCcw className="w-4 h-4" /> Làm lại bài
                </button>
              </div>
            </div>

            {/* Detailed Review List */}
            <div className="w-full space-y-6">
              <h3 className="text-2xl font-semibold text-slate-900 mb-6">Chi tiết kết quả</h3>
              {questions.map((q, idx) => {
                const uA = answers[q.id] || [];
                const cA = q.correctAnswers;
                // Perfect Match check (order doesn't matter, length and elements must match)
                const isCorrect = uA.length === cA.length && cA.every(val => uA.includes(val));
                const isPartiallyCorrect = !isCorrect && uA.some(val => cA.includes(val));
                const hasMissingMulti = q.type === 'multiple' && (!isCorrect && !isPartiallyCorrect && uA.length > 0);

                return (
                  <div key={q.id} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 relative overflow-hidden group">
                    <div className={cn(
                      "absolute top-0 bottom-0 left-0 w-2",
                      isCorrect ? "bg-emerald-500" : isPartiallyCorrect ? "bg-amber-500" : "bg-rose-500"
                    )}></div>
                    <div className="flex items-start justify-between mb-4 pl-4">
                      <h4 className="text-lg font-semibold text-slate-900">Câu {idx + 1} <span className="text-slate-400 font-normal text-sm ml-2">({q.category})</span></h4>
                      {isCorrect ? (
                        <div className="flex items-center gap-1.5 text-emerald-600 font-medium bg-emerald-50 px-3 py-1 rounded-full"><CheckCircle2 className="w-4 h-4"/> Đúng</div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-rose-600 font-medium bg-rose-50 px-3 py-1 rounded-full"><X className="w-4 h-4"/> Sai</div>
                      )}
                    </div>
                    
                    <p className="text-slate-700 font-serif leading-relaxed mb-6 whitespace-pre-wrap pl-4">{q.content}</p>

                    <div className="space-y-3 pl-4">
                      {q.options.map((opt, optIdx) => {
                        const isSelectedByU = uA.includes(optIdx);
                        const isActualCorrect = cA.includes(optIdx);
                        
                        let optStyle = "bg-slate-50 border-slate-200 text-slate-600 border border-dashed opacity-60";
                        if (isActualCorrect && isSelectedByU) {
                          optStyle = "bg-emerald-50 border-emerald-300 text-emerald-800 shadow-sm border-2 ring-1 ring-emerald-500/20";
                        } else if (isActualCorrect && !isSelectedByU) {
                          optStyle = "bg-emerald-50/50 border-emerald-300 text-emerald-700 border-2 border-dashed";
                        } else if (!isActualCorrect && isSelectedByU) {
                          optStyle = "bg-rose-50 border-rose-300 text-rose-800 shadow-sm border-2";
                        }

                        return (
                          <div key={optIdx} className={cn("p-4 rounded-xl flex items-start gap-4 transition-all duration-200 font-mono text-sm md:text-base", optStyle)}>
                            <div className="pt-0.5 min-w-[24px]">
                               {isActualCorrect && isSelectedByU && <Check className="w-5 h-5 text-emerald-600" />}
                               {isActualCorrect && !isSelectedByU && <Check className="w-5 h-5 text-emerald-500/60" />}
                               {!isActualCorrect && isSelectedByU && <X className="w-5 h-5 text-rose-600" />}
                            </div>
                            <span className="leading-snug">{opt}</span>
                          </div>
                        );
                      })}
                    </div>

                    {q.explanation && (
                      <div className="mt-6 pl-4 border-l-2 border-indigo-200 ml-4">
                        <div className="inline-flex items-center gap-1.5 text-indigo-700 text-sm font-semibold mb-2 bg-indigo-50 px-2.5 py-1 rounded-md">
                          <AlertCircle className="w-4 h-4" />
                          Giải thích
                        </div>
                        <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
