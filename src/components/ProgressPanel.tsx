import React from 'react';
import { Book, DiaryEntry } from '../types/reading';
import { calculateStats, getNextBook } from '../utils/progress';
import { ChevronRight, Award, Compass, Star } from 'lucide-react';

interface ProgressPanelProps {
  entries: Record<number, DiaryEntry>;
  booksList: Book[];
  onOpenBook: (book: Book) => void;
}

export default function ProgressPanel({ entries, booksList, onOpenBook }: ProgressPanelProps) {
  const stats = calculateStats(entries);
  const nextBook = getNextBook(booksList, entries);
  const totalBooks = booksList.length || 28;
  const currentCompleted = stats.completedCount;

  // Let's define milestones
  const milestones = [
    { target: 5, label: '5 книг', active: currentCompleted >= 5 },
    { target: 10, label: '10 книг', active: currentCompleted >= 10 },
    { target: 20, label: '20 книг', active: currentCompleted >= 20 },
    { target: 28, label: '28 книг', active: currentCompleted >= 28 },
  ];

  return (
    <div className="bg-white border-2 border-slate-700/5 rounded-[32px] p-6 shadow-sm mb-6 no-print">
      {/* Top title and ratio */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <span className="text-slate-800 font-extrabold font-display text-lg sm:text-xl flex items-center gap-2">
            🚂 Твоя Книжная Железная Дорога:
            <span className="text-emerald-500 font-black">
              {currentCompleted} из {totalBooks} станций
            </span>
          </span>
          <p className="text-xs text-slate-400 font-sans mt-0.5">Каждая прочитанная книга двигает твой сказочный экспресс вперёд!</p>
        </div>
        {nextBook && (
          <span className="text-xs sm:text-sm text-slate-500 font-semibold font-display bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-100">
            Рекомендуем: <span className="text-emerald-500 font-bold">«{nextBook.title}»</span>
          </span>
        )}
      </div>

      {/* 🚂 Playful Railroad Progress Track */}
      <div className="relative pt-6 pb-2.5 px-4 bg-slate-50/50 rounded-2xl border border-slate-100 mb-6">
        
        {/* The Railway Track Layout */}
        <div className="relative h-7 bg-amber-900/10 rounded-lg border-y-2 border-amber-900/30 flex items-center mb-1 overflow-visible">
          
          {/* Iron Rails (top and bottom steel lines) */}
          <div className="absolute top-1.5 left-0 right-0 h-[2px] bg-slate-400" />
          <div className="absolute bottom-1.5 left-0 right-0 h-[2px] bg-slate-400" />

          {/* 28 Wooden Sleepers (Шпалы) - representing each book */}
          <div className="absolute inset-0 flex justify-between px-2 pointer-events-none items-center">
            {Array.from({ length: totalBooks }).map((_, i) => {
              const isCompleted = i < currentCompleted;
              return (
                <div 
                  key={i} 
                  title={`Станция ${i + 1}`}
                  className={`w-[4px] h-[22px] transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-emerald-500 shadow-[0_0_5px_#10b981]' 
                      : 'bg-amber-800/40'
                  }`} 
                />
              );
            })}
          </div>

          {/* Colored railroad fill up to the current progress level */}
          <div 
            className="absolute top-[6px] bottom-[6px] left-2 bg-emerald-500/30 rounded-xs transition-all duration-500 ease-out pointer-events-none"
            style={{ width: `calc(${(currentCompleted / totalBooks) * 100}% - 8px)` }}
          />

          {/* Little Sliding Steam Train Emoji 🚂 representing current position */}
          <div 
            className="absolute transition-all duration-500 ease-out pointer-events-none flex items-center justify-center -top-3.5"
            style={{ 
              left: `calc(${(currentCompleted / totalBooks) * 100}% - 14px)`,
              marginLeft: currentCompleted === 0 ? '14px' : '0px'
            }}
          >
            <span className="text-2xl animate-bounce-slow drop-shadow-md select-none">
              {currentCompleted === totalBooks ? '🎉🏆' : '🚂'}
            </span>
          </div>

          {/* End Station Icon */}
          <div className="absolute -right-3 -top-2 w-9 h-9 bg-amber-400 text-slate-900 rounded-full border-2 border-white flex items-center justify-center shadow-sm" title="Финальная Станция!">
            <Star className={`w-4 h-4 fill-amber-500 ${currentCompleted === totalBooks ? 'animate-spin' : ''}`} />
          </div>
        </div>

        {/* Milestone Indicator Flags along the track */}
        <div className="relative h-5 text-[9px] font-bold font-display text-slate-400/80 uppercase tracking-wider select-none px-2">
          {milestones.map((ms) => {
            const posPercent = (ms.target / totalBooks) * 100;
            return (
              <div 
                key={ms.target} 
                className="absolute transform -translate-x-1/2 flex flex-col items-center"
                style={{ left: `${posPercent}%` }}
              >
                <span className={`transition-all ${ms.active ? 'text-amber-500 font-extrabold scale-110' : ''}`}>
                  📍 {ms.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mini Achievements Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {milestones.map((ms) => (
          <div
            key={ms.target}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border transition-all ${
              ms.active
                ? 'bg-amber-50 border-amber-200 text-amber-800 shadow-xs scale-102'
                : 'bg-slate-50/50 border-slate-100 text-slate-400'
            }`}
          >
            <span className={`text-lg transition-all ${ms.active ? 'scale-110 animate-bounce' : 'opacity-40 grayscale'}`}>
              🏅
            </span>
            <span className="text-xs font-black font-display">{ms.label}</span>
            {ms.active && <span className="text-[10px] ml-auto text-amber-500">✨</span>}
          </div>
        ))}
      </div>

      {/* Next Station block */}
      <div className="bg-emerald-50/40 border border-emerald-100/50 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="block text-[11px] uppercase tracking-wider font-extrabold text-emerald-700 font-display mb-1">
            Следующая станция
          </span>
          {nextBook ? (
            <>
              <h3 className="text-lg font-black font-display text-slate-800 mb-0.5">
                {nextBook.title}
              </h3>
              <p className="text-xs text-slate-500 font-semibold font-sans">
                {nextBook.author} • {nextBook.zone}
              </p>
            </>
          ) : (
            <>
              <h3 className="text-lg font-black font-display text-slate-800 mb-0.5">
                Путешествие завершено! 🎉
              </h3>
              <p className="text-xs text-slate-500 font-semibold font-sans">
                Ты прочитал все книги! Загляни в родительский раздел, чтобы распечатать свой дневник и диплом!
              </p>
            </>
          )}
        </div>

        {nextBook && (
          <button
            type="button"
            id="open-next-book-btn"
            onClick={() => onOpenBook(nextBook)}
            className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold font-display px-8 py-3 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5 cursor-pointer text-sm"
          >
            Открыть
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
