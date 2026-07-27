import React from 'react';
import { GraduationCap, Sparkles, Cpu, ShieldCheck, BookOpen, Layers, CheckCircle2, Heart, Award } from './Icons.jsx';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
          <GraduationCap className="w-4 h-4 text-indigo-400" />
          <span>Empowering University Education</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          About MS Study Assistant AI
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          MS Study Assistant AI was created to solve the overwhelming workload faced by modern university students. By harnessing Google’s generative AI, it transforms lengthy lectures into manageable, high-yield study assets in seconds.
        </p>
      </div>

      {/* 4 Pillars of MS Study Assistant */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">1. Smart Note Summarization</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Extracts core principles, formulas, and key takeaways from dense textbook chapters or recorded lecture transcripts, complete with exam highlight warnings.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">2. Concept Breakdown & Analogies</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Explains abstract concepts with real-world analogies, step-by-step algorithms, and common exam pitfalls so you understand the "why" behind the theory.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">3. Active Recall & Quizzes</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Tests memory with auto-generated multiple-choice questions, instant scoring, and detailed answer explanations to boost active recall ahead of finals.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">4. 3D Flashcards & AI Q&A Tutor</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Spaced-repetition 3D flip cards combined with an interactive Q&A tutor anchored to your actual class materials.
          </p>
        </div>

      </div>

      {/* Tech Architecture Section */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 space-y-6">
        <h3 className="text-xl font-bold text-white flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span>Technology & Privacy Guarantee</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
            <span className="font-bold text-indigo-400">Google Gemini API</span>
            <p className="text-slate-400">Leverages Gemini 2.5 Flash and Gemini 1.5 Pro for speed, zero hallucination, and accurate academic reasoning.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
            <span className="font-bold text-emerald-400">Privacy First</span>
            <p className="text-slate-400">All data and API keys stay inside your local browser storage. No user accounts or external server tracking required.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
            <span className="font-bold text-purple-400">Zero Lock-In</span>
            <p className="text-slate-400">Export generated quizzes and study notes anytime to standard Markdown or print format.</p>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center text-xs text-slate-500 pt-4 flex items-center justify-center space-x-1">
        <span>Crafted for University Students worldwide</span>
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
        <span>MS Study Assistant AI</span>
      </div>

    </div>
  );
}
