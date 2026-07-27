import React from 'react';
import { Bookmark, Trash2, ArrowRight, Clock, FileText, Target, Layers, Sparkles } from './Icons.jsx';

export default function SavedSessions({ savedItems, onLoadSession, onDeleteSession, onClearAll, showToast }) {
  if (!savedItems || savedItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center">
        <div className="p-4 w-16 h-16 rounded-2xl bg-slate-800 text-slate-500 mx-auto mb-4 flex items-center justify-center border border-slate-700">
          <Bookmark className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-white">No Saved Study Sessions</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto mt-2">
          Summaries, generated quizzes, and flashcards you save while working in the AI Study Hub will appear here for easy review.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pt-4">
      
      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Bookmark className="w-5 h-5 text-indigo-400" />
            <span>Saved Study History ({savedItems.length})</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Quick access to past summaries, quizzes, and decks</p>
        </div>

        <button
          onClick={onClearAll}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-semibold border border-rose-500/30"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All History</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {savedItems.map((item) => {
          let Icon = FileText;
          let badgeColor = 'bg-blue-500/20 text-blue-300 border-blue-500/30';

          if (item.type === 'quiz') {
            Icon = Target;
            badgeColor = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
          } else if (item.type === 'flashcards') {
            Icon = Layers;
            badgeColor = 'bg-purple-500/20 text-purple-300 border-purple-500/30';
          }

          return (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded border ${badgeColor}`}>
                    {item.type}
                  </span>
                  <div className="flex items-center space-x-1 text-[11px] text-slate-400 font-mono">
                    <Clock className="w-3 h-3" />
                    <span>{item.date}</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white line-clamp-1">{item.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {item.snippet}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                <button
                  onClick={() => onLoadSession(item)}
                  className="flex items-center space-x-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300"
                >
                  <span>Open in Workspace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onDeleteSession(item.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
