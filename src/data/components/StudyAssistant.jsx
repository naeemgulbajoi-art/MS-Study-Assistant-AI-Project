import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Sparkles, 
  Brain, 
  Target, 
  Layers, 
  MessageSquare, 
  Trash2, 
  Clipboard, 
  Copy, 
  Check, 
  Download, 
  Bookmark, 
  Loader2, 
  Zap, 
  HelpCircle,
  BookOpen
} from './Icons.jsx';
import { summarizeNotes, explainConcept, generateQuiz, generateFlashcards } from '../services/geminiService';
import { SAMPLE_NOTES } from '../data/sampleNotes';
import InteractiveQuiz from './InteractiveQuiz';
import FlashcardDeck from './FlashcardDeck';
import AskAITutor from './AskAITutor';

export default function StudyAssistant({ apiKey, preloadedNotes, onSaveToHistory, showToast }) {
  const [notesText, setNotesText] = useState(preloadedNotes || '');
  const [conceptQuery, setConceptQuery] = useState('');
  
  // Output workspace tab
  const [activeOutputTab, setActiveOutputTab] = useState('summary'); // 'summary' | 'concept' | 'quiz' | 'flashcards' | 'tutor'
  
  // State for generated results
  const [summaryResult, setSummaryResult] = useState('');
  const [conceptResult, setConceptResult] = useState('');
  const [quizData, setQuizData] = useState(null);
  const [flashcardData, setFlashcardData] = useState([]);
  
  // Loading states
  const [loadingAction, setLoadingAction] = useState(null); // 'summarize' | 'concept' | 'quiz' | 'flashcards'
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preloadedNotes) {
      setNotesText(preloadedNotes);
    }
  }, [preloadedNotes]);

  const wordCount = notesText.trim() ? notesText.trim().split(/\s+/).length : 0;

  /* Handlers for AI Tools */
  const handleSummarize = async () => {
    if (!notesText.trim()) {
      showToast('Please paste your study notes first.', 'error');
      return;
    }
    setLoadingAction('summarize');
    setActiveOutputTab('summary');
    try {
      const res = await summarizeNotes(notesText, apiKey);
      setSummaryResult(res);
      showToast('Study notes summarized!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to summarize notes.', 'error');
    } finally {
      setLoadingAction(null);
    }
  };

  const handleExplainConcept = async () => {
    const target = conceptQuery.trim() || notesText.split('\n')[0] || 'Core Concept';
    setLoadingAction('concept');
    setActiveOutputTab('concept');
    try {
      const res = await explainConcept(target, notesText, 'standard', apiKey);
      setConceptResult(res);
      showToast(`Concept "${target}" explained!`, 'success');
    } catch (err) {
      showToast(err.message || 'Failed to explain concept.', 'error');
    } finally {
      setLoadingAction(null);
    }
  };

  const handleGenerateQuiz = async () => {
    if (!notesText.trim()) {
      showToast('Please paste study notes first to generate a quiz.', 'error');
      return;
    }
    setLoadingAction('quiz');
    setActiveOutputTab('quiz');
    try {
      const qData = await generateQuiz(notesText, 4, apiKey);
      setQuizData(qData);
      showToast('Interactive quiz generated!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to generate quiz.', 'error');
    } finally {
      setLoadingAction(null);
    }
  };

  const handleGenerateFlashcards = async () => {
    if (!notesText.trim()) {
      showToast('Please paste study notes first to generate flashcards.', 'error');
      return;
    }
    setLoadingAction('flashcards');
    setActiveOutputTab('flashcards');
    try {
      const fcData = await generateFlashcards(notesText, 6, apiKey);
      setFlashcardData(fcData);
      showToast('Flashcard deck created!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to generate flashcards.', 'error');
    } finally {
      setLoadingAction(null);
    }
  };

  const handleCopyResult = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast('Copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveCurrent = () => {
    let title = 'Study Session';
    let snippet = notesText.slice(0, 100) + '...';
    let type = activeOutputTab;

    if (type === 'summary' && summaryResult) {
      title = 'Summary: ' + (notesText.split('\n')[0]?.slice(0, 40) || 'Lecture Notes');
    } else if (type === 'quiz' && quizData) {
      title = quizData.title || 'Practice Quiz';
    } else if (type === 'flashcards' && flashcardData.length) {
      title = `Flashcard Deck (${flashcardData.length} cards)`;
    }

    onSaveToHistory({
      id: Date.now().toString(),
      type,
      title,
      snippet,
      notesText,
      summaryResult,
      quizData,
      flashcardData,
      date: new Date().toLocaleDateString()
    });

    showToast('Saved to your Study History!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI Study Assistant Workspace</h2>
            <p className="text-xs text-slate-400">Paste your lecture notes below and select an AI tool</p>
          </div>
        </div>

        {/* Preset Notes Dropdown / Quick Buttons */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 hidden lg:inline">Sample Presets:</span>
          <div className="flex space-x-1.5 overflow-x-auto">
            {SAMPLE_NOTES.map(sample => (
              <button
                key={sample.id}
                onClick={() => setNotesText(sample.content)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-indigo-900/50 text-slate-300 hover:text-white border border-slate-700 whitespace-nowrap transition-colors"
              >
                {sample.category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Input Workspace (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            
            {/* Header & Controls */}
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold uppercase tracking-wider text-indigo-400 flex items-center space-x-1.5">
                <FileText className="w-4 h-4" />
                <span>Lecture Notes / Text Input</span>
              </label>

              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-400 font-mono">{wordCount} words</span>
                {notesText && (
                  <button
                    onClick={() => setNotesText('')}
                    className="text-slate-500 hover:text-rose-400 p-1"
                    title="Clear text"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Notes Textarea */}
            <textarea
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              placeholder="Paste lecture slides, textbook excerpts, or study notes here..."
              rows={12}
              className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-white placeholder-slate-500 text-xs sm:text-sm font-sans leading-relaxed resize-none shadow-inner"
            />

            {/* Specific Concept Query Field (Optional) */}
            <div className="space-y-1 pt-1">
              <label className="block text-[11px] font-semibold text-slate-400">
                Optional: Specific Concept to Explain
              </label>
              <input
                type="text"
                value={conceptQuery}
                onChange={(e) => setConceptQuery(e.target.value)}
                placeholder="e.g. Belady's Anomaly, Photosynthesis, Nash Equilibrium..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-indigo-500"
              />
            </div>

            {/* AI Action Tool Buttons Grid */}
            <div className="space-y-2.5 pt-2">
              <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider block">
                Select AI Action Tool:
              </span>

              <div className="grid grid-cols-2 gap-2">
                
                {/* Summarize */}
                <button
                  onClick={handleSummarize}
                  disabled={loadingAction !== null}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center space-x-2 ${
                    loadingAction === 'summarize'
                      ? 'bg-indigo-600 text-white animate-pulse'
                      : 'bg-indigo-600/20 hover:bg-indigo-600 text-indigo-200 hover:text-white border-indigo-500/30'
                  }`}
                >
                  {loadingAction === 'summarize' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
                  <span>Summarize Notes</span>
                </button>

                {/* Explain Concept */}
                <button
                  onClick={handleExplainConcept}
                  disabled={loadingAction !== null}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center space-x-2 ${
                    loadingAction === 'concept'
                      ? 'bg-purple-600 text-white animate-pulse'
                      : 'bg-purple-600/20 hover:bg-purple-600 text-purple-200 hover:text-white border-purple-500/30'
                  }`}
                >
                  {loadingAction === 'concept' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4 text-purple-300" />}
                  <span>Explain Concept</span>
                </button>

                {/* Generate Quiz */}
                <button
                  onClick={handleGenerateQuiz}
                  disabled={loadingAction !== null}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center space-x-2 ${
                    loadingAction === 'quiz'
                      ? 'bg-amber-600 text-white animate-pulse'
                      : 'bg-amber-600/20 hover:bg-amber-600 text-amber-200 hover:text-white border-amber-500/30'
                  }`}
                >
                  {loadingAction === 'quiz' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Target className="w-4 h-4 text-amber-300" />}
                  <span>Generate Quiz</span>
                </button>

                {/* Generate Flashcards */}
                <button
                  onClick={handleGenerateFlashcards}
                  disabled={loadingAction !== null}
                  className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center space-x-2 ${
                    loadingAction === 'flashcards'
                      ? 'bg-emerald-600 text-white animate-pulse'
                      : 'bg-emerald-600/20 hover:bg-emerald-600 text-emerald-200 hover:text-white border-emerald-500/30'
                  }`}
                >
                  {loadingAction === 'flashcards' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Layers className="w-4 h-4 text-emerald-300" />}
                  <span>Flashcard Deck</span>
                </button>

              </div>

              {/* Ask AI Tutor Button */}
              <button
                onClick={() => setActiveOutputTab('tutor')}
                className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-colors flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4 text-indigo-400" />
                <span>Open Interactive AI Tutor Chat</span>
              </button>

            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: Output Workspace (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Workspace Output Tabs Navigation */}
          <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-1.5 rounded-2xl overflow-x-auto">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setActiveOutputTab('summary')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeOutputTab === 'summary' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Summary</span>
              </button>

              <button
                onClick={() => setActiveOutputTab('concept')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeOutputTab === 'concept' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Brain className="w-3.5 h-3.5" />
                <span>Explanation</span>
              </button>

              <button
                onClick={() => setActiveOutputTab('quiz')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeOutputTab === 'quiz' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                <span>Quiz</span>
              </button>

              <button
                onClick={() => setActiveOutputTab('flashcards')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeOutputTab === 'flashcards' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Flashcards</span>
              </button>

              <button
                onClick={() => setActiveOutputTab('tutor')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  activeOutputTab === 'tutor' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Ask AI</span>
              </button>
            </div>

            {/* Quick Actions (Save / Copy) */}
            <div className="flex items-center space-x-1.5">
              <button
                onClick={handleSaveCurrent}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700"
                title="Save session to history"
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active Tab Panel Content */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 min-h-[520px] shadow-2xl relative">
            
            {/* Loading Indicator Overlay */}
            {loadingAction && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-20 rounded-2xl flex flex-col items-center justify-center space-y-4">
                <Loader2 className="w-10 h-10 text-indigo-400 animate-spin" />
                <p className="text-sm font-bold text-white">Gemini AI is analyzing your lecture notes...</p>
              </div>
            )}

            {/* TAB 1: SUMMARY */}
            {activeOutputTab === 'summary' && (
              <div className="space-y-4">
                {summaryResult ? (
                  <div>
                    <div className="flex justify-end mb-2">
                      <button
                        onClick={() => handleCopyResult(summaryResult)}
                        className="flex items-center space-x-1 text-xs text-indigo-400 hover:text-indigo-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                      </button>
                    </div>
                    <div className="prose prose-invert max-w-none text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans">
                      {summaryResult}
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-3">
                    <Sparkles className="w-12 h-12 text-indigo-400/40 mx-auto" />
                    <h3 className="text-base font-bold text-slate-300">Ready to Summarize</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Paste your lecture notes on the left and click "Summarize Notes" to generate bulleted highlights.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: CONCEPT EXPLANATION */}
            {activeOutputTab === 'concept' && (
              <div className="space-y-4">
                {conceptResult ? (
                  <div>
                    <div className="flex justify-end mb-2">
                      <button
                        onClick={() => handleCopyResult(conceptResult)}
                        className="flex items-center space-x-1 text-xs text-indigo-400 hover:text-indigo-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied!' : 'Copy Explanation'}</span>
                      </button>
                    </div>
                    <div className="prose prose-invert max-w-none text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans">
                      {conceptResult}
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center space-y-3">
                    <Brain className="w-12 h-12 text-purple-400/40 mx-auto" />
                    <h3 className="text-base font-bold text-slate-300">Ready to Explain Concepts</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Type a concept or term and click "Explain Concept" for plain-English breakdowns and analogies.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: INTERACTIVE QUIZ */}
            {activeOutputTab === 'quiz' && (
              <InteractiveQuiz quizData={quizData} onSaveQuiz={onSaveToHistory} showToast={showToast} />
            )}

            {/* TAB 4: FLASHCARDS */}
            {activeOutputTab === 'flashcards' && (
              <FlashcardDeck flashcards={flashcardData} showToast={showToast} />
            )}

            {/* TAB 5: ASK AI TUTOR */}
            {activeOutputTab === 'tutor' && (
              <AskAITutor notesText={notesText} apiKey={apiKey} showToast={showToast} />
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
