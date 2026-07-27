import React from 'react';
import { 
  Sparkles, 
  BookOpenCheck, 
  Brain, 
  Target, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Zap,
  GraduationCap
} from './Icons.jsx';
import { SAMPLE_NOTES } from '../data/sampleNotes';

export default function Hero({ onStartWorkspace, onLoadSampleNotes }) {
  const features = [
    {
      icon: BookOpenCheck,
      color: 'from-blue-500 to-indigo-600',
      title: 'Bulleted Summarizer',
      description: 'Condense 20-page lecture slides into clear executive summaries, key terms, and exam highlights.'
    },
    {
      icon: Brain,
      color: 'from-purple-500 to-pink-600',
      title: 'Concept Simplifier',
      description: 'Stuck on complex theories? Get plain-English explanations with analogies, steps, and real-world examples.'
    },
    {
      icon: Target,
      color: 'from-amber-500 to-orange-600',
      title: 'Interactive Quiz Generator',
      description: 'Auto-generate multiple-choice practice exams complete with instant scoring and detailed feedback.'
    },
    {
      icon: Layers,
      color: 'from-emerald-500 to-teal-600',
      title: '3D Flashcard Deck Generator',
      description: 'Transform raw notes into flip flashcard decks tailored for spaced repetition self-testing.'
    }
  ];

  return (
    <div className="relative overflow-hidden pt-8 pb-16">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-indigo-600/20 via-purple-600/10 to-pink-500/20 blur-3xl -z-10 pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Powered by Google Gemini 2.5 Flash & 1.5 Pro</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Study Smarter, Not Longer with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">
              MS Study Assistant AI
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed">
            The ultimate AI study companion tailored for university students. Turn dense lecture slides, textbooks, and notes into instant summaries, practice quizzes, flashcards, and step-by-step concept explanations.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onStartWorkspace}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 text-white font-bold text-base shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
            >
              <span>Launch AI Study Workspace</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Sample Notes Try-It Launcher */}
        <div className="mt-12 bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white">Try Sample University Lecture Notes</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Click any sample topic below to pre-load notes into the AI Assistant workspace:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SAMPLE_NOTES.map((sample) => (
              <button
                key={sample.id}
                onClick={() => onLoadSampleNotes(sample)}
                className="text-left p-3.5 rounded-xl bg-slate-900/60 hover:bg-indigo-950/60 border border-slate-700/60 hover:border-indigo-500/50 transition-all group duration-200"
              >
                <span className="text-[10px] uppercase font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 inline-block mb-1.5">
                  {sample.category}
                </span>
                <h4 className="text-xs font-semibold text-slate-200 group-hover:text-white line-clamp-2">
                  {sample.title}
                </h4>
                <div className="flex items-center space-x-1 text-[11px] text-indigo-400 mt-2 font-medium">
                  <span>Load in Workspace</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Feature Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx}
                className="bg-slate-800/50 border border-slate-700/60 p-6 rounded-2xl shadow-lg hover:border-slate-600 transition-all hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${item.color} flex items-center justify-center shadow-md mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Key Benefits List */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 p-8 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
              <GraduationCap className="w-5 h-5" />
              <span>Designed for Higher Education</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              Built for STEM, Humanities, Business, and Medical Students
            </h3>
            <p className="text-xs text-slate-400 max-w-xl">
              Handles equations, complex definitions, case studies, and dense technical jargon with multi-model Gemini precision.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs font-semibold text-slate-300">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Offline / Demo Fallback</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Export Quiz to Markdown</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>100% Free & Customizable</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Saved History in Browser</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
