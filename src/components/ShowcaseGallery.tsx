import React, { useState } from 'react';
import { ShieldAlert, Gift, Sparkles, AlertTriangle, Plus, Trash2 } from 'lucide-react';
import type { BeltItem, ConveyorBeltConfig, ItemCategory, TierNumber } from '../data/belts';
import { ItemIllustration } from './ItemIllustration';

interface ShowcaseGalleryProps {
  belt: ConveyorBeltConfig;
  contestantName: string;
  onAddCustomItem: (beltId: 'belt-1' | 'belt-2', item: Omit<BeltItem, 'order'>) => void;
  onRemoveItem: (beltId: 'belt-1' | 'belt-2', itemId: string) => void;
  onResetBeltDefault: (beltId: 'belt-1' | 'belt-2') => void;
}

export const ShowcaseGallery: React.FC<ShowcaseGalleryProps> = ({
  belt,
  contestantName,
  onAddCustomItem,
  onRemoveItem,
  onResetBeltDefault,
}) => {
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<ItemCategory>('HSE');
  const [newTier, setNewTier] = useState<TierNumber>(4);
  const [newDescription, setNewDescription] = useState('');
  const [newTrap, setNewTrap] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddCustomItem(belt.id, {
      id: newCategory === 'HSE' ? 'first-aid-kit' : 'cuddly-toy',
      name: newName.trim(),
      shortLabel: newName.trim().toUpperCase(),
      category: newCategory,
      tier: newTier,
      description: newDescription.trim() || `Bonus ${newCategory} item added for Monday's showdown.`,
      memoryTrap: newTrap.trim() || 'Bonus round surprise item!',
    });
    setNewName('');
    setNewDescription('');
    setNewTrap('');
  };

  return (
    <div className="space-y-8">
      {/* TV Studio Showcase Header Banner */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/60 bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-950 p-6 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 text-xs font-black uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>TV Game Show Prize Showcase Presentation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {belt.title.toUpperCase()} — {contestantName.toUpperCase()}&apos;S HSE &amp; GENERATION GAME ITEMS
            </h2>
            <p className="text-slate-300 text-sm mt-1">{belt.subtitle}</p>
          </div>

          <button
            onClick={() => onResetBeltDefault(belt.id)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-bold text-slate-200 cursor-pointer"
          >
            Restore Default {belt.title} List
          </button>
        </div>
      </div>

      {/* 4 Progressive Tiers Breakdown */}
      {([1, 2, 3, 4] as TierNumber[]).map((tierNum) => {
        const tierMeta = belt.tiers[tierNum];
        const tierItems = belt.items.filter((i) => i.tier === tierNum);

        return (
          <div
            key={tierNum}
            className="rounded-3xl bg-slate-900/90 border border-slate-700/80 overflow-hidden shadow-xl"
          >
            {/* Tier Header */}
            <div
              className={`bg-gradient-to-r ${tierMeta.badgeColor} px-6 py-3.5 flex flex-wrap items-center justify-between gap-2 text-white`}
            >
              <div>
                <span className="text-xs font-black uppercase tracking-widest opacity-90 block">
                  {tierMeta.paceLabel}
                </span>
                <h3 className="text-lg sm:text-xl font-black">{tierMeta.name}</h3>
              </div>
              <div className="text-xs sm:text-sm font-medium bg-black/25 px-3.5 py-1.5 rounded-xl border border-white/20 max-w-xl">
                <strong className="font-bold">Why Difficulty Rises:</strong> {tierMeta.whyDifficultyRises}
              </div>
            </div>

            {/* Items Grid on Studio Belt Backdrop */}
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {tierItems.map((item) => (
                <div
                  key={`${item.order}-${item.name}`}
                  className="group relative rounded-2xl bg-gradient-to-b from-slate-800/90 to-slate-950 border border-slate-700 hover:border-amber-400/70 p-4 flex flex-col items-center text-center shadow-lg transition-all hover:-translate-y-1"
                >
                  {/* Order & Category Top Bar */}
                  <div className="w-full flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-amber-300 font-black text-xs">
                      #{item.order}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          item.category === 'HSE'
                            ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                            : 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                        }`}
                      >
                        {item.category === 'HSE' ? (
                          <ShieldAlert className="w-3 h-3" />
                        ) : (
                          <Gift className="w-3 h-3" />
                        )}
                        {item.category}
                      </span>
                      {belt.items.length > 4 && (
                        <button
                          onClick={() => onRemoveItem(belt.id, item.name)}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded bg-rose-500/20 text-rose-300 hover:bg-rose-500/40 transition cursor-pointer"
                          title="Remove item from belt"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Illustration */}
                  <div className="my-2 p-3 rounded-2xl bg-slate-900/80 border border-slate-700/60 shadow-inner">
                    <ItemIllustration itemId={item.id} className="w-28 h-28" />
                  </div>

                  {/* Cream Studio Graphic Plaque */}
                  <div className="mt-2 px-3 py-1 rounded bg-amber-50 border-2 border-amber-700 text-slate-950 font-black text-xs tracking-wide uppercase shadow">
                    {item.shortLabel}
                  </div>

                  {/* Description */}
                  <p className="mt-2.5 text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Memory Trap Callout */}
                  {item.memoryTrap && (
                    <div className="mt-auto pt-3 w-full">
                      <div className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 flex items-start gap-1.5 text-left">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{item.memoryTrap}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Add Custom / Bonus Round Item Form */}
      <form
        onSubmit={handleAdd}
        className="rounded-3xl bg-slate-900/90 border border-slate-700 p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-amber-300 font-black text-base">
          <Plus className="w-5 h-5" />
          <span>Add a Custom or Bonus Round Item to {belt.title}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Item name (e.g., Hard Hat, Lava Lamp)"
            className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as ItemCategory)}
            className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm"
          >
            <option value="HSE">HSE Safety Item</option>
            <option value="Prize">Generation Game Prize</option>
          </select>
          <select
            value={newTier}
            onChange={(e) => setNewTier(Number(e.target.value) as TierNumber)}
            className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm"
          >
            <option value={1}>Tier 1 — Warm-Up (Slow)</option>
            <option value={2}>Tier 2 — Pick Up the Pace (Medium)</option>
            <option value={3}>Tier 3 — Fast Lane (Brisk)</option>
            <option value={4}>Tier 4 — Lightning Round (Top Speed)</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 cursor-pointer text-sm"
          >
            + Add to {belt.title}
          </button>
        </div>
      </form>
    </div>
  );
};
