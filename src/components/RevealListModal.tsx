import React, { useState } from 'react';
import { X, ShieldAlert, Gift, CheckCircle2, AlertTriangle, Bell, XCircle } from 'lucide-react';
import type { ConveyorBeltConfig, TierNumber } from '../data/belts';
import { ItemIllustration } from './ItemIllustration';
import { soundEngine } from '../utils/sound';

interface RevealListModalProps {
  belt: ConveyorBeltConfig;
  contestantName: string;
  onClose: () => void;
}

export const RevealListModal: React.FC<RevealListModalProps> = ({
  belt,
  contestantName,
  onClose,
}) => {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const exists = prev.includes(id);
      if (!exists) {
        soundEngine.playCorrectDing();
      }
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border-2 border-amber-400/70 rounded-3xl max-w-6xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-black uppercase tracking-widest text-amber-400">
              Official Conveyor Belt Item List — Manual Scoring Reference
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {belt.title}: {contestantName}&apos;s {belt.items.length} Items (In Order)
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {checkedIds.length > 0 && (
              <div className="px-4 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 font-black text-sm">
                Ticked: {checkedIds.length} / {belt.items.length}
              </div>
            )}

            <button
              onClick={() => soundEngine.playCorrectDing()}
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span>Ding!</span>
            </button>

            <button
              onClick={() => soundEngine.playWrongBuzzer()}
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-950 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-xs font-bold cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              <span>Buzz!</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Close List</span>
            </button>
          </div>
        </div>

        {/* Modal Body: All Items Grouped by Tier */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {([1, 2, 3, 4] as TierNumber[]).map((tierNum) => {
            const tierMeta = belt.tiers[tierNum];
            const tierItems = belt.items.filter((i) => i.tier === tierNum);

            return (
              <div
                key={tierNum}
                className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-black text-white bg-gradient-to-r ${tierMeta.badgeColor}`}
                    >
                      {tierMeta.name}
                    </span>
                    <span className="text-xs text-slate-400">{tierMeta.whyDifficultyRises}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {tierItems.map((item) => {
                    const isChecked = checkedIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        className={`rounded-2xl p-3 border-2 flex items-center gap-3 cursor-pointer transition ${
                          isChecked
                            ? 'bg-emerald-950/60 border-emerald-400 shadow-lg'
                            : 'bg-slate-900/90 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className="w-16 h-16 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                          <ItemIllustration itemId={item.id} className="w-14 h-14" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-black text-amber-400">
                              #{item.order}
                            </span>
                            <span
                              className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                item.category === 'HSE'
                                  ? 'bg-sky-500/20 text-sky-300'
                                  : 'bg-pink-500/20 text-pink-300'
                              }`}
                            >
                              {item.category === 'HSE' ? (
                                <ShieldAlert className="w-2.5 h-2.5" />
                              ) : (
                                <Gift className="w-2.5 h-2.5" />
                              )}
                              {item.category}
                            </span>
                            {isChecked && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            )}
                          </div>

                          <div className="text-sm font-black text-white leading-snug mt-0.5">
                            {item.name}
                          </div>

                          {item.quantityTrap && (
                            <div className="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                              <AlertTriangle className="w-3 h-3" />
                              <span>{item.quantityTrap}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
