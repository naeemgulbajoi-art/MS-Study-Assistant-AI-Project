import React, { useState } from 'react';
import { Layers, ChevronLeft, ChevronRight, RotateCw, CheckCircle2, AlertCircle, HelpCircle, Grid, Play } from './Icons.jsx';

export default function FlashcardDeck({ flashcards, showToast }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' or 'grid'
  const [ratings, setRatings] = useState({});

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-900 border border-slate-800 rounded-2xl">
        <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <h3 className="text-base font-bold text-slate-300">No Flashcards Generated Yet</h3>
        <p className="text-xs text-slate-500 mt-1">Paste your study notes and click "Generate Flashcards" to create cards.</p>
      </div>
    );
  }

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const handleRate = (cardId, rating) => {
    setRatings(prev => ({
      ...prev,
      [cardId]: rating
    }));
    handleNext();
  };

  return (
    <div className="space-y-6">
      
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-indigo-400" />
            <h3 className="text-lg font-bold text-white">3D Study Flashcard Deck</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {flashcards.length} Cards • Flip card to test memory
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-800 p-1 rounded-xl border border-slate-700">
          <button
            onClick={() => setViewMode('carousel')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
              viewMode === 'carousel' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Interactive Deck</span>
          </button>
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
              viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Grid View</span>
          </button>
        </div>
      </div>

      {viewMode === 'carousel' ? (
        <div className="max-w-xl mx-auto space-y-4">
          
          {/* Card Flip Container */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="cursor-pointer group h-72 w-full perspective"
          >
            <div 
              className={`relative w-full h-full duration-500 transform-style-3d transition-transform ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* FRONT OF CARD */}
              <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-tr from-slate-900 via-indigo-950/40 to-slate-900 border-2 border-indigo-500/40 p-6 flex flex-col justify-between shadow-2xl backface-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-indigo-400 bg-indigo-500/20 px-2.5 py-1 rounded-md border border-indigo-500/30">
                    {currentCard.tag || 'Question / Term'}
                  </span>
                  <span className="text-xs text-slate-400 font-mono font-semibold">
                    {currentIndex + 1} / {flashcards.length}
                  </span>
                </div>

                <div className="my-auto text-center px-4">
                  <h4 className="text-xl font-bold text-white leading-snug">
                    {currentCard.front}
                  </h4>
                </div>

                <div className="flex items-center justify-center space-x-1.5 text-xs text-indigo-300 font-medium group-hover:text-white">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Click to flip card</span>
                </div>
              </div>

              {/* BACK OF CARD */}
              <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-tr from-indigo-950 via-slate-900 to-purple-950/40 border-2 border-purple-500/50 p-6 flex flex-col justify-between shadow-2xl rotate-y-180 backface-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-purple-300 bg-purple-500/20 px-2.5 py-1 rounded-md border border-purple-500/30">
                    Answer / Explanation
                  </span>
                  <span className="text-xs text-slate-400 font-mono font-semibold">
                    {currentIndex + 1} / {flashcards.length}
                  </span>
                </div>

                <div className="my-auto text-center px-4">
                  <p className="text-base font-semibold text-slate-100 leading-relaxed">
                    {currentCard.back}
                  </p>
                </div>

                <div className="flex items-center justify-center space-x-1.5 text-xs text-purple-300 font-medium">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Click to flip back</span>
                </div>
              </div>

            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Self Rating Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleRate(currentCard.id, 'hard')}
                className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold"
              >
                Hard 😓
              </button>
              <button
                onClick={() => handleRate(currentCard.id, 'medium')}
                className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold"
              >
                Medium 🤔
              </button>
              <button
                onClick={() => handleRate(currentCard.id, 'easy')}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold"
              >
                Easy ⚡
              </button>
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      ) : (
        /* Grid Mode */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {flashcards.map((card, idx) => (
            <div 
              key={card.id || idx}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 mb-2 inline-block">
                  Card {idx + 1}
                </span>
                <h4 className="text-sm font-bold text-white">{card.front}</h4>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                <span className="font-semibold text-purple-300 block mb-0.5">Answer:</span>
                {card.back}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
