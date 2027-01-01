import React, { useEffect, useState } from 'react';
import { Award, BookOpen, CheckCircle2, ChevronRight, RotateCw } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import api from '../services/api';

export default function LearningHubPage() {
  const [modules, setModules] = useState([]);
  const [summary, setSummary] = useState({ totalModules: 10, completedCount: 0, completionPercentage: 0, badges: [] });
  const [selected, setSelected] = useState(null);
  const [flippedCard, setFlippedCard] = useState({});
  const [answers, setAnswers] = useState([]);
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);

  const fetchModules = async () => {
    try {
      const res = await api.get('/learning/modules');
      setModules(res.data.modules);
      setSummary(res.data.summary);
    } catch {
      toast.error('Failed to load learning modules.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModules();
  }, []);

  const openModule = (mod) => {
    setSelected(mod);
    setFlippedCard({});
    setAnswers(new Array(mod.quiz.length).fill(null));
    setQuizResult(null);
  };

  const handleSubmitQuiz = async (e) => {
    e.preventDefault();
    if (answers.some((a) => a === null)) {
      return toast.error('Please answer every question before submitting.');
    }
    setSubmittingQuiz(true);
    try {
      const res = await api.post('/learning/progress', {
        moduleNumber: selected.moduleNumber,
        answers,
      });
      setQuizResult(res.data);
      if (res.data.passed) {
        toast.success(`Quiz passed! Badge unlocked: ${res.data.badgeEarned}`);
      } else {
        toast.error(`Score: ${res.data.score}%. Review explanations and try again!`);
      }
      fetchModules();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit quiz.');
    } finally {
      setSubmittingQuiz(false);
    }
  };

  return (
    <DashboardLayout title="Financial Literacy Learning Hub">
      <div className="space-y-6">
        {/* Progress & Badges Banner */}
        <div className="card-surface p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Your Learning Progress
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {summary.completedCount} of {summary.totalModules} modules completed ({summary.completionPercentage}%)
            </p>
            <div className="mt-3 h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden max-w-md">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${summary.completionPercentage}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {summary.badges.length === 0 ? (
              <span className="text-xs text-slate-400">Complete a module quiz (≥60%) to earn your first badge!</span>
            ) : (
              summary.badges.map((b) => (
                <span
                  key={b.moduleNumber}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-semibold border border-amber-200 dark:border-amber-500/30"
                >
                  <Award className="w-3.5 h-3.5" /> {b.badgeName}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Module Detail View or Grid */}
        {selected ? (
          <div className="card-surface p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  Module {selected.moduleNumber} • {selected.level}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {selected.title}
                </h2>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Back to All Modules
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Beginner Explanation
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selected.explanation}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20">
                  <h4 className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300 mb-1">
                    Real-Life Example
                  </h4>
                  <p className="text-sm text-slate-700 dark:text-slate-200">
                    {selected.realLifeExample}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Important Financial Terms
                  </h3>
                  <div className="space-y-2">
                    {selected.keyTerms.map((kt) => (
                      <div key={kt.term} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-sm">
                        <strong className="text-navy-600 dark:text-sky-400">{kt.term}:</strong>{' '}
                        {kt.definition}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Flashcards & Quiz */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Interactive Learning Cards (Click to Flip)
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {selected.interactiveCards.map((card, idx) => {
                      const isFlipped = Boolean(flippedCard[idx]);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setFlippedCard({ ...flippedCard, [idx]: !isFlipped })}
                          className={`p-4 rounded-xl border text-left transition min-h-[110px] flex flex-col justify-between ${
                            isFlipped
                              ? 'bg-navy-600 text-white border-navy-600'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <p className="text-xs font-semibold">
                            {isFlipped ? card.back : card.front}
                          </p>
                          <span className="text-[10px] opacity-75 flex items-center gap-1 mt-2">
                            <RotateCw className="w-3 h-3" /> {isFlipped ? 'Answer' : 'Tap to reveal'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <form onSubmit={handleSubmitQuiz} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
                  <h3 className="text-base font-bold">Quick Module Quiz</h3>
                  {selected.quiz.map((q, qIdx) => (
                    <div key={qIdx} className="space-y-2">
                      <p className="text-sm font-semibold">
                        {qIdx + 1}. {q.question}
                      </p>
                      <div className="space-y-1.5">
                        {q.options.map((opt, oIdx) => (
                          <label
                            key={oIdx}
                            className="flex items-center gap-2.5 text-sm p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            <input
                              type="radio"
                              name={`q-${qIdx}`}
                              checked={answers[qIdx] === oIdx}
                              onChange={() => {
                                const next = [...answers];
                                next[qIdx] = oIdx;
                                setAnswers(next);
                              }}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                      {quizResult && (
                        <p
                          className={`text-xs p-2 rounded-lg ${
                            quizResult.results[qIdx].isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          {quizResult.results[qIdx].isCorrect ? 'Correct! ' : 'Review: '}
                          {quizResult.results[qIdx].explanation}
                        </p>
                      )}
                    </div>
                  ))}
                  <button type="submit" disabled={submittingQuiz} className="btn-emerald w-full">
                    {submittingQuiz ? 'Submitting...' : 'Submit Quiz & Claim Badge'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        ) : loading ? (
          <p className="text-sm text-slate-400">Loading modules...</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map((mod) => (
              <div
                key={mod._id}
                onClick={() => openModule(mod)}
                className="card-surface p-5 cursor-pointer hover:shadow-md hover:border-emerald-400 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-bold text-navy-600 dark:text-sky-400">
                      Module {mod.moduleNumber}
                    </span>
                    {mod.progress?.completed ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Completed ({mod.progress.score}%)
                      </span>
                    ) : (
                      <span className="text-slate-400">{mod.estimatedMinutes} min</span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-500 shrink-0" />
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {mod.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                  <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" /> {mod.badgeName}
                  </span>
                  <span className="text-navy-600 dark:text-sky-400 flex items-center">
                    Open <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
