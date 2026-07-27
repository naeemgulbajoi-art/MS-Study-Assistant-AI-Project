import React, { useState } from 'react';
import { Target, CheckCircle2 as CheckCircle, XCircle, RotateCcw, Award, Download, ArrowRight, HelpCircle } from './Icons.jsx';

export default function InteractiveQuiz({ quizData, onSaveQuiz, showToast }) {
  const [userAnswers, setUserAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!quizData || !quizData.questions || quizData.questions.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-900 border border-slate-800 rounded-2xl">
        <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <h3 className="text-base font-bold text-slate-300">No Quiz Generated Yet</h3>
        <p className="text-xs text-slate-500 mt-1">Paste your notes and click "Generate Quiz" to practice.</p>
      </div>
    );
  }

  const handleOptionSelect = (qId, optionIdx) => {
    if (submitted) return; // Locked after submit
    setUserAnswers(prev => ({
      ...prev,
      [qId]: optionIdx
    }));
  };

  const calculateScore = () => {
    let score = 0;
    quizData.questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  const totalQuestions = quizData.questions.length;
  const score = calculateScore();
  const percentage = Math.round((score / totalQuestions) * 100);

  const handleSubmit = () => {
    if (Object.keys(userAnswers).length < totalQuestions) {
      if (!confirm('You have unanswered questions. Are you sure you want to submit?')) {
        return;
      }
    }
    setSubmitted(true);
    if (onSaveQuiz) {
      onSaveQuiz({
        ...quizData,
        date: new Date().toLocaleDateString(),
        score,
        totalQuestions
      });
    }
  };

  const handleReset = () => {
    setUserAnswers({});
    setSubmitted(false);
  };

  const exportMarkdown = () => {
    let md = `# 🎯 Quiz: ${quizData.title || 'Practice Quiz'}\n\n`;
    quizData.questions.forEach((q, idx) => {
      md += `### Q${idx + 1}: ${q.question}\n`;
      q.options.forEach((opt, oIdx) => {
        const isCorrect = oIdx === q.correctAnswer;
        md += `- [${isCorrect ? 'x' : ' '}] ${opt}${isCorrect ? ' (Correct)' : ''}\n`;
      });
      md += `\n*Explanation*: ${q.explanation}\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quiz-${Date.now()}.md`;
    a.click();
    showToast('Quiz exported to Markdown file!', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Quiz Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">{quizData.title || 'Interactive Practice Quiz'}</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {totalQuestions} Multiple Choice Questions • Test your knowledge
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {submitted ? (
            <button
              onClick={handleReset}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700"
            >
              <RotateCcw className="w-4 h-4 text-indigo-400" />
              <span>Retake Quiz</span>
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-md shadow-indigo-600/30"
            >
              <span>Submit Answers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={exportMarkdown}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
            title="Export Quiz as Markdown"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Score Summary Box (shown after submission) */}
      {submitted && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-indigo-500/40 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl animate-fadeIn">
          <div className="flex items-center space-x-4">
            <div className={`p-4 rounded-2xl ${percentage >= 70 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
              <Award className="w-10 h-10" />
            </div>
            <div>
              <span className="text-xs uppercase font-bold text-indigo-400 tracking-wider">Quiz Completed</span>
              <h4 className="text-2xl font-extrabold">
                Your Score: {score} / {totalQuestions} ({percentage}%)
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                {percentage >= 80 ? '🌟 Outstanding work! You have mastered these key concepts.' :
                 percentage >= 60 ? '👍 Good effort! Review the detailed explanations below to polish weak areas.' :
                 '📚 Keep practicing! Read through the answer explanations to solidify understanding.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {quizData.questions.map((q, idx) => {
          const selectedOpt = userAnswers[q.id];
          const isAnswered = selectedOpt !== undefined;
          const isCorrect = selectedOpt === q.correctAnswer;

          return (
            <div
              key={q.id || idx}
              className={`p-5 rounded-2xl bg-slate-900 border transition-colors ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-500/50 bg-emerald-950/10'
                    : 'border-rose-500/50 bg-rose-950/10'
                  : 'border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-xs font-extrabold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-500/20">
                  Question {idx + 1}
                </span>

                {submitted && (
                  <div className="flex items-center space-x-1 text-xs font-bold">
                    {isCorrect ? (
                      <span className="flex items-center space-x-1 text-emerald-400">
                        <CheckCircle className="w-4 h-4" />
                        <span>Correct (+1)</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 text-rose-400">
                        <XCircle className="w-4 h-4" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <h4 className="text-base font-bold text-white mb-4">{q.question}</h4>

              {/* Options */}
              <div className="space-y-2">
                {q.options.map((opt, oIdx) => {
                  const isThisSelected = selectedOpt === oIdx;
                  const isThisCorrect = q.correctAnswer === oIdx;

                  let optBtnStyle = 'bg-slate-850 border-slate-700/70 text-slate-200 hover:bg-slate-800';

                  if (submitted) {
                    if (isThisCorrect) {
                      optBtnStyle = 'bg-emerald-900/40 border-emerald-500 text-emerald-200 font-bold';
                    } else if (isThisSelected && !isThisCorrect) {
                      optBtnStyle = 'bg-rose-900/40 border-rose-500 text-rose-200 line-through';
                    } else {
                      optBtnStyle = 'bg-slate-900/40 border-slate-800 text-slate-500 opacity-60';
                    }
                  } else if (isThisSelected) {
                    optBtnStyle = 'bg-indigo-600/30 border-indigo-500 text-white font-semibold shadow-sm';
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={submitted}
                      onClick={() => handleOptionSelect(q.id, oIdx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-sm transition-all flex items-center justify-between ${optBtnStyle}`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          isThisSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span>{opt}</span>
                      </div>

                      {submitted && isThisCorrect && (
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      )}
                      {submitted && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-4 h-4 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Reveal */}
              {submitted && (
                <div className="mt-4 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
                  <span className="font-bold text-indigo-400 uppercase tracking-wider block">Explanation:</span>
                  <p>{q.explanation}</p>
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
