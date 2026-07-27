import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StudyAssistant from './components/StudyAssistant';
import InteractiveQuiz from './components/InteractiveQuiz';
import FlashcardDeck from './components/FlashcardDeck';
import SavedSessions from './components/SavedSessions';
import AboutPage from './components/AboutPage';
import ApiKeyModal from './components/ApiKeyModal';
import Toast from './components/Toast';
import { getStoredApiKey, setStoredApiKey } from './services/geminiService';

const SAVED_HISTORY_KEY = 'ms_study_saved_sessions';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [apiKey, setApiKey] = useState(getStoredApiKey());
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [preloadedNotes, setPreloadedNotes] = useState('');
  const [toast, setToast] = useState(null);

  // Saved history persistent storage
  const [savedHistory, setSavedHistory] = useState(() => {
    const raw = localStorage.getItem(SAVED_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  });

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSaveApiKey = (key) => {
    setStoredApiKey(key);
    setApiKey(key);
  };

  const handleSaveToHistory = (item) => {
    const updated = [item, ...savedHistory.filter(h => h.id !== item.id)];
    setSavedHistory(updated);
    localStorage.setItem(SAVED_HISTORY_KEY, JSON.stringify(updated));
  };

  const handleDeleteSession = (id) => {
    const updated = savedHistory.filter(h => h.id !== id);
    setSavedHistory(updated);
    localStorage.setItem(SAVED_HISTORY_KEY, JSON.stringify(updated));
    showToast('Session deleted from history.', 'info');
  };

  const handleClearAllHistory = () => {
    if (confirm('Are you sure you want to clear all saved study history?')) {
      setSavedHistory([]);
      localStorage.removeItem(SAVED_HISTORY_KEY);
      showToast('All study history cleared.', 'info');
    }
  };

  const handleLoadSampleNotes = (sample) => {
    setPreloadedNotes(sample.content);
    setActiveTab('assistant');
    showToast(`Loaded sample: ${sample.title}`, 'success');
  };

  const handleLoadSavedSession = (item) => {
    if (item.notesText) {
      setPreloadedNotes(item.notesText);
    }
    setActiveTab('assistant');
    showToast(`Loaded session: ${item.title}`, 'info');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        apiKey={apiKey}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'home' && (
          <Hero
            onStartWorkspace={() => setActiveTab('assistant')}
            onLoadSampleNotes={handleLoadSampleNotes}
          />
        )}

        {activeTab === 'assistant' && (
          <StudyAssistant
            apiKey={apiKey}
            preloadedNotes={preloadedNotes}
            onSaveToHistory={handleSaveToHistory}
            showToast={showToast}
          />
        )}

        {activeTab === 'quiz' && (
          <div className="max-w-5xl mx-auto space-y-6 pt-2">
            <h2 className="text-2xl font-extrabold text-white">Quiz & Flashcard Hub</h2>
            <p className="text-xs text-slate-400">
              Access AI generated quizzes and study flashcard decks. You can generate custom quizzes directly inside the AI Study Hub tab!
            </p>
            <StudyAssistant
              apiKey={apiKey}
              preloadedNotes={preloadedNotes}
              onSaveToHistory={handleSaveToHistory}
              showToast={showToast}
            />
          </div>
        )}

        {activeTab === 'saved' && (
          <SavedSessions
            savedItems={savedHistory}
            onLoadSession={handleLoadSavedSession}
            onDeleteSession={handleDeleteSession}
            onClearAll={handleClearAllHistory}
            showToast={showToast}
          />
        )}

        {activeTab === 'about' && <AboutPage />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900/60 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-semibold text-slate-400">MS Study Assistant AI © 2026</span>
          <span className="text-[11px]">Powered by Google Gemini 2.5 Flash & 1.5 Pro</span>
          <button
            onClick={() => setIsApiKeyModalOpen(true)}
            className="text-indigo-400 hover:underline text-[11px]"
          >
            {apiKey ? 'API Key Configured' : 'Configure Gemini API Key'}
          </button>
        </div>
      </footer>

      {/* API Key Modal */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        currentApiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
        showToast={showToast}
      />

      {/* Toast Notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />

    </div>
  );
}
