import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Eye,
  EyeOff,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Trophy,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  Gift,
} from 'lucide-react';
import type { ConveyorBeltConfig, TierNumber } from '../data/belts';
import { ItemIllustration } from './ItemIllustration';
import { soundEngine } from '../utils/sound';

interface RecallScorerProps {
  belt: ConveyorBeltConfig;
  contestantName: string;
  recalledIds: string[];
  bonusIds: string[];
  onToggleRecall: (itemId: string) => void;
  onToggleBonus: (itemId: string) => void;
  onClearScore: () => void;
  onSwitchToOtherBelt: () => void;
  otherContestantName: string;
  onGoToFinale: () => void;
}

export const RecallScorer: React.FC<RecallScorerProps> = ({
  belt,
  contestantName,
  recalledIds,
  bonusIds,
  onToggleRecall,
  onToggleBonus,
  onClearScore,
  onSwitchToOtherBelt,
  otherContestantName,
  onGoToFinale,
}) => {
  const [timeLeft, setTimeLeft] = useState(45);
  const [timerRunning, setTimerRunning] = useState(false);
  const [hideUnrecalledNames, setHideUnrecalledNames] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    if (timeLeft <= 0) {
      setTimerRunning(false);
      soundEngine.playWrongBuzzer();
      return;
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, timeLeft]);

  const totalScore = recalledIds.length + bonusIds.length;

  return (
    <div className="space-y-6">
      {/* Top Recall Dashboard */}
      <div className="rounded-3xl bg-slate-900/95 border-2 border-amber-400/50 p-5 shadow-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
            Memory Recall Round — {belt.title}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            How Many Can {contestantName} Remember?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Click each item below as {contestantName} calls it out! Watch out for exact counts &amp; glove traps.
          </p>
        </div>

        {/* Countdown Clock & Live Score */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Recall Timer */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-950 border border-slate-700">
            <Clock className={`w-5 h-5 ${timeLeft <= 10 ? 'text-rose-400 animate-ping' : 'text-sky-400'}`} />
            <span
              className={`text-2xl font-black tabular-nums ${
                timeLeft <= 10 ? 'text-rose-400' : 'text-white'
              }`}
            >
              {timeLeft}s
            </span>
            <button
              onClick={() => setTimerRunning((r) => !r)}
              className="p-1.5 rounded-lg bg-amber-400 text-slate-950 hover:bg-amber-300 cursor-pointer"
              title={timerRunning ? 'Pause timer' : 'Start 45s recall timer'}
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <button
              onClick={() => {
                setTimerRunning(false);
                setTimeLeft(45);
              }}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
              title="Reset 45s timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Score Pill */}
          <div className="px-5 py-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg">
            <div className="text-[11px] font-bold uppercase tracking-wider opacity-90">
              {contestantName}&apos;s Score
            </div>
            <div className="text-2xl font-black">
              {recalledIds.length} / {belt.items.length}
              {bonusIds.length > 0 && (
                <span className="ml-1.5 text-sm text-amber-200 font-bold">
                  (+{bonusIds.length} bonus = {totalScore})
                </span>
              )}
            </div>
          </div>

          {/* Projector / Audience Mystery Mode Toggle */}
          <button
            onClick={() => setHideUnrecalledNames((h) => !h)}
            className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border cursor-pointer transition ${
              hideUnrecalledNames
                ? 'bg-purple-600/30 border-purple-400 text-purple-200'
                : 'bg-slate-800 border-slate-600 text-slate-200'
            }`}
            title="Hide un-guessed item names if projecting screen to the contestant"
          >
            {hideUnrecalledNames ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{hideUnrecalledNames ? 'Audience Mystery View: ON' : 'Host Full Checklist View'}</span>
          </button>

          <button
            onClick={onClearScore}
            className="px-3 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 cursor-pointer"
          >
            Clear Ticks
          </button>
        </div>
      </div>

      {/* Items Checklist Grouped by Tier */}
      <div className="space-y-5">
        {([1, 2, 3, 4] as TierNumber[]).map((tierNum) => {
          const tierMeta = belt.tiers[tierNum];
          const tierItems = belt.items.filter((i) => i.tier === tierNum);

          return (
            <div
              key={tierNum}
              className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-black text-white bg-gradient-to-r ${tierMeta.badgeColor}`}
                  >
                    {tierMeta.name}
                  </span>
                  <span className="text-xs text-slate-400">{tierMeta.paceLabel}</span>
                </div>
                <span className="text-xs font-bold text-emerald-400">
                  {tierItems.filter((i) => recalledIds.includes(i.id)).length} / {tierItems.length} recalled
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {tierItems.map((item) => {
                  const isRecalled = recalledIds.includes(item.id);
                  const hasBonus = bonusIds.includes(item.id);

                  return (
                    <div
                      key={item.id}
                      onClick={() => onToggleRecall(item.id)}
                      className={`group rounded-2xl p-3.5 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isRecalled
                          ? 'bg-emerald-950/60 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.25)]'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-black text-amber-400">#{item.order}</span>
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              item.category === 'HSE'
                                ? 'bg-sky-500/20 text-sky-300'
                                : 'bg-pink-500/20 text-pink-300'
                            }`}
                          >
                            {item.category === 'HSE' ? (
                              <ShieldAlert className="w-3 h-3" />
                            ) : (
                              <Gift className="w-3 h-3" />
                            )}
                            {item.category}
                          </span>
                          {isRecalled ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-600 group-hover:text-slate-400 shrink-0" />
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="w-16 h-16 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                            {hideUnrecalledNames && !isRecalled ? (
                              <span className="text-2xl font-black text-slate-600">?</span>
                            ) : (
                              <ItemIllustration itemId={item.id} className="w-14 h-14" />
                            )}
                          </div>
                          <div>
                            <div className="font-black text-sm text-white">
                              {hideUnrecalledNames && !isRecalled
                                ? `Mystery Item #${item.order}`
                                : item.name}
                            </div>
                            {(!hideUnrecalledNames || isRecalled) && item.memoryTrap && (
                              <div className="text-[11px] text-amber-300/90 mt-1 flex items-start gap-1">
                                <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" />
                                <span>{item.memoryTrap}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Optional Bonus Point Toggle (e.g., named exact quantity or HSE vs Prize side) */}
                      {isRecalled && (
                        <div className="mt-3 pt-2 border-t border-emerald-800/50 flex items-center justify-between">
                          <span className="text-[11px] text-emerald-300 font-semibold">
                            ✓ Recalled (+1 pt)
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleBonus(item.id);
                            }}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition ${
                              hasBonus
                                ? 'bg-amber-400 text-slate-950'
                                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            {hasBonus ? '★ +1 Bonus Added' : '+1 Exact/HSE Bonus'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Next Step Navigation Footer */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-700 p-5 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onSwitchToOtherBelt}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 cursor-pointer"
        >
          <span>Switch to {otherContestantName}&apos;s Conveyor Belt</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          onClick={onGoToFinale}
          className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:brightness-110 shadow-xl shadow-amber-500/25 cursor-pointer"
        >
          <Trophy className="w-5 h-5" />
          <span>Proceed to &ldquo;Play Your Cards Just RIght&rdquo; &amp; 2026 Crown Finale!</span>
          <Sparkles className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
