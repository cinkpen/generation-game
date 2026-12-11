import React, { useState } from 'react';
import {
  Crown,
  Flame,
  Volume2,
  VolumeX,
  Play,
  ListChecks,
  Upload,
  Bell,
  XCircle,
  LayoutGrid,
  Tv,
} from 'lucide-react';
import { CONVEYOR_BELTS } from './data/belts';
import type { BeltItem, ConveyorBeltConfig } from './data/belts';
import { ConveyorStage } from './components/ConveyorStage';
import { ShowcaseGallery } from './components/ShowcaseGallery';
import { RevealListModal } from './components/RevealListModal';
import { soundEngine } from './utils/sound';

export function App() {
  const [belts, setBelts] = useState<ConveyorBeltConfig[]>(() =>
    JSON.parse(JSON.stringify(CONVEYOR_BELTS))
  );
  const [activeBeltId, setActiveBeltId] = useState<'belt-1' | 'belt-2'>('belt-1');
  const [viewMode, setViewMode] = useState<'conveyor' | 'showcase'>('conveyor');
  const [revealModalBeltId, setRevealModalBeltId] = useState<'belt-1' | 'belt-2' | null>(null);
  const [autoStartTrigger, setAutoStartTrigger] = useState<number>(0);

  // Generic names by default, editable inline
  const [contestantNames, setContestantNames] = useState<Record<'belt-1' | 'belt-2', string>>({
    'belt-1': 'Contestant 1',
    'belt-2': 'Contestant 2',
  });

  // 0.9x = 10% slower by default (~60-65 seconds full belt run)
  const [showLabelsOnBelt, setShowLabelsOnBelt] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(0.9);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [customAudioName, setCustomAudioName] = useState<string | null>(null);

  const activeBelt = belts.find((b) => b.id === activeBeltId) || belts[0];
  const otherBelt = belts.find((b) => b.id !== activeBeltId) || belts[1];

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundEngine.setMuted(next);
  };

  const handleCustomAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    soundEngine.setCustomRumbleUrl(url);
    setCustomAudioName(file.name);
  };

  const handleSelectAndStartBelt = (beltId: 'belt-1' | 'belt-2') => {
    soundEngine.stopConveyorLoop();
    setActiveBeltId(beltId);
    setViewMode('conveyor');
    setAutoStartTrigger((prev) => prev + 1);
  };

  const handleAddCustomItem = (beltId: 'belt-1' | 'belt-2', item: Omit<BeltItem, 'order'>) => {
    setBelts((prev) =>
      prev.map((b) => {
        if (b.id !== beltId) return b;
        const nextOrder = b.items.length + 1;
        return {
          ...b,
          items: [
            ...b.items,
            {
              ...item,
              id: `${item.id}-${Date.now()}`,
              order: nextOrder,
            },
          ],
        };
      })
    );
  };

  const handleRemoveItem = (beltId: 'belt-1' | 'belt-2', itemName: string) => {
    setBelts((prev) =>
      prev.map((b) => {
        if (b.id !== beltId) return b;
        const filtered = b.items
          .filter((i) => i.name !== itemName)
          .map((item, idx) => ({ ...item, order: idx + 1 }));
        return { ...b, items: filtered };
      })
    );
  };

  const handleResetBeltDefault = (beltId: 'belt-1' | 'belt-2') => {
    const original = CONVEYOR_BELTS.find((b) => b.id === beltId);
    if (!original) return;
    setBelts((prev) =>
      prev.map((b) => (b.id === beltId ? JSON.parse(JSON.stringify(original)) : b))
    );
  };

  const modalBelt = revealModalBeltId
    ? belts.find((b) => b.id === revealModalBeltId) || null
    : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Compact Top Broadcast Header with Prominent Contestant 1 & Contestant 2 Start + Reveal Controls */}
      <header className="border-b border-amber-500/30 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 px-4 py-2.5 shadow-xl">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Brand Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-600 flex items-center justify-center shadow-lg text-slate-950 shrink-0">
              <Crown className="w-6 h-6 fill-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                  HSE × Generation Game
                </span>
                <span className="hidden sm:inline-block px-2 py-0.2 rounded-full text-[10px] font-black bg-pink-500/20 text-pink-300 border border-pink-500/40">
                  PLAY YOUR CARDS JUST RIGHT
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white leading-tight">
                Best R&amp;D Manager of 2026
              </h1>
            </div>
          </div>

          {/* PROMINENT CONTESTANT 1 & CONTESTANT 2 START + REVEAL CARDS */}
          <div className="flex flex-wrap items-center gap-3">
            {belts.map((b) => {
              const isSelected = b.id === activeBeltId;
              const isBelt1 = b.id === 'belt-1';
              const avatarUrl = `${import.meta.env.BASE_URL}${isBelt1 ? 'contestant1-avatar.png?v=2' : 'contestant2-avatar.png?v=2'}`;

              return (
                <div
                  key={b.id}
                  onClick={() => {
                    soundEngine.stopConveyorLoop();
                    setActiveBeltId(b.id);
                  }}
                  className={`flex items-center gap-2.5 px-3 py-1.5 rounded-2xl border-2 transition cursor-pointer ${
                    isSelected
                      ? isBelt1
                        ? 'bg-gradient-to-r from-amber-500/25 to-slate-900 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.25)]'
                        : 'bg-gradient-to-r from-pink-500/25 to-slate-900 border-pink-400 shadow-[0_0_20px_rgba(236,72,153,0.25)]'
                      : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <img
                    src={avatarUrl}
                    alt={contestantNames[b.id]}
                    className={`w-11 h-11 rounded-full object-cover border-2 bg-white shrink-0 ${
                      isBelt1 ? 'border-amber-400' : 'border-pink-400'
                    }`}
                  />
                  <div>
                    <div
                      className={`text-[10px] font-black uppercase tracking-widest ${
                        isBelt1 ? 'text-amber-400' : 'text-pink-400'
                      }`}
                    >
                      {b.title} ({b.items.length} Items)
                    </div>
                    <input
                      type="text"
                      value={contestantNames[b.id]}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) =>
                        setContestantNames((prev) => ({
                          ...prev,
                          [b.id]: e.target.value,
                        }))
                      }
                      className="bg-slate-950/90 border border-slate-700 focus:border-amber-400 rounded-lg px-2.5 py-0.5 text-sm sm:text-base font-black text-white w-36 sm:w-40 focus:outline-none mt-0.5"
                      aria-label={`${b.title} contestant name`}
                    />
                  </div>

                  {/* Prominent START button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectAndStartBelt(b.id);
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm shadow-md cursor-pointer transition hover:scale-105 ${
                      isBelt1
                        ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950'
                        : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>START</span>
                  </button>

                  {/* Prominent REVEAL ITEM LIST button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setRevealModalBeltId(b.id);
                    }}
                    className="flex items-center gap-1 px-3 py-2.5 rounded-xl font-bold text-xs bg-emerald-950 hover:bg-emerald-900 border border-emerald-500/50 text-emerald-300 cursor-pointer"
                    title={`Reveal all ${b.items.length} items on ${b.title} for manual scoring`}
                  >
                    <ListChecks className="w-4 h-4 text-emerald-400" />
                    <span>Reveal List</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Soundboard & View Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => soundEngine.playLetsGetReadyToRumble()}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-black text-xs uppercase tracking-wider text-white bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 hover:brightness-110 shadow-lg cursor-pointer"
            >
              <Flame className="w-4 h-4 fill-current" />
              <span>Let&apos;s Get Ready To Rumble!</span>
            </button>

            <label
              className="flex items-center gap-1 px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 cursor-pointer"
              title="Optional: Upload your own MP3/WAV 'Let's Get Ready to Rumble' audio clip"
            >
              <Upload className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden 2xl:inline">
                {customAudioName ? customAudioName.slice(0, 10) : 'Audio'}
              </span>
              <input
                type="file"
                accept="audio/*"
                onChange={handleCustomAudioUpload}
                className="hidden"
              />
            </label>

            <button
              onClick={() => soundEngine.playCorrectDing()}
              className="p-2 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 cursor-pointer"
              title="Play Correct Ding"
            >
              <Bell className="w-4 h-4" />
            </button>

            <button
              onClick={() => soundEngine.playWrongBuzzer()}
              className="p-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 border border-rose-500/40 text-rose-300 cursor-pointer"
              title="Play Wrong Buzzer"
            >
              <XCircle className="w-4 h-4" />
            </button>

            <button
              onClick={handleToggleMute}
              className={`p-2 rounded-xl border cursor-pointer ${
                isMuted
                  ? 'bg-rose-600/20 border-rose-500 text-rose-300'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
              }`}
              title={isMuted ? 'Unmute studio audio' : 'Mute studio audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() =>
                setViewMode((m) => (m === 'conveyor' ? 'showcase' : 'conveyor'))
              }
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
            >
              {viewMode === 'conveyor' ? (
                <>
                  <LayoutGrid className="w-4 h-4 text-amber-400" />
                  <span className="hidden xl:inline">Edit / Pictures</span>
                </>
              ) : (
                <>
                  <Tv className="w-4 h-4 text-amber-400" />
                  <span>Back to Belt</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Stage */}
      <main className="flex-1 flex flex-col max-w-[1600px] w-full mx-auto px-3 sm:px-5 py-3">
        {viewMode === 'conveyor' ? (
          <ConveyorStage
            belt={activeBelt}
            otherBelt={otherBelt}
            contestantName={contestantNames[activeBeltId]}
            otherContestantName={contestantNames[otherBelt.id]}
            showLabelsOnBelt={showLabelsOnBelt}
            onToggleLabels={() => setShowLabelsOnBelt((s) => !s)}
            speedMultiplier={speedMultiplier}
            onChangeSpeedMultiplier={setSpeedMultiplier}
            autoStartTrigger={autoStartTrigger}
            onSelectAndStartBelt={handleSelectAndStartBelt}
            onRevealList={(beltId) => setRevealModalBeltId(beltId)}
          />
        ) : (
          <ShowcaseGallery
            belt={activeBelt}
            contestantName={contestantNames[activeBeltId]}
            onAddCustomItem={handleAddCustomItem}
            onRemoveItem={handleRemoveItem}
            onResetBeltDefault={handleResetBeltDefault}
          />
        )}
      </main>

      {/* Reveal Item List Modal for Manual Scoring */}
      {modalBelt && revealModalBeltId && (
        <RevealListModal
          belt={modalBelt}
          contestantName={contestantNames[revealModalBeltId]}
          onClose={() => setRevealModalBeltId(null)}
        />
      )}
    </div>
  );
}

export default App;
