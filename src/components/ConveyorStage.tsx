import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Eye,
  EyeOff,
  Flame,
  Gauge,
  CheckCircle2,
  Sparkles,
  ListChecks,
  Clock,
} from 'lucide-react';
import type { BeltItem, ConveyorBeltConfig, TierNumber } from '../data/belts';
import { ItemIllustration } from './ItemIllustration';
import { ContestantStickman } from './ContestantStickman';
import type { StickmanPose } from './ContestantStickman';
import { soundEngine } from '../utils/sound';

interface ConveyorStageProps {
  belt: ConveyorBeltConfig;
  otherBelt: ConveyorBeltConfig;
  contestantName: string;
  otherContestantName: string;
  showLabelsOnBelt: boolean;
  onToggleLabels: () => void;
  speedMultiplier: number;
  onChangeSpeedMultiplier: (mult: number) => void;
  autoStartTrigger: number;
  onSelectAndStartBelt: (beltId: 'belt-1' | 'belt-2') => void;
  onRevealList: (beltId: 'belt-1' | 'belt-2') => void;
}

const VISIBLE_SPAN = 2.8;

interface StickmanCameo {
  id: string;
  beltCoord: number; // Appears between items on the belt!
  pose: StickmanPose;
  caption: string;
}

const STICKMAN_CAMEOS: StickmanCameo[] = [
  {
    id: 'cameo-1',
    beltCoord: 1.5,
    pose: 'wave',
    caption: 'Easy so far! 👋',
  },
  {
    id: 'cameo-2',
    beltCoord: 5.5,
    pose: 'run',
    caption: 'Picking up the pace! 🏃',
  },
  {
    id: 'cameo-3',
    beltCoord: 10.5,
    pose: 'panic',
    caption: 'Wait—how many was that?! 😱',
  },
  {
    id: 'cameo-4',
    beltCoord: 15.5,
    pose: 'crown',
    caption: '2026 Crown is MINE! 👑',
  },
];

export const ConveyorStage: React.FC<ConveyorStageProps> = ({
  belt,
  otherBelt,
  contestantName,
  otherContestantName,
  showLabelsOnBelt,
  onToggleLabels,
  speedMultiplier,
  onChangeSpeedMultiplier,
  autoStartTrigger,
  onSelectAndStartBelt,
  onRevealList,
}) => {
  const [isRunning, setIsRunning] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [beltProgress, setBeltProgress] = useState(-0.35);
  const [activeTier, setActiveTier] = useState<TierNumber>(1);
  const [tierBanner, setTierBanner] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const lastFrameRef = useRef<number | null>(null);
  const currentTierRef = useRef<TierNumber>(1);
  const totalProgressNeeded = belt.items.length - 1 + VISIBLE_SPAN + 0.3;

  const baseUrl = import.meta.env.BASE_URL;
  const avatarSrc = `${baseUrl}${
    belt.id === 'belt-1' ? 'contestant1-avatar.png?v=2' : 'contestant2-avatar.png?v=2'
  }`;

  // Reset when belt changes
  useEffect(() => {
    soundEngine.stopConveyorLoop();
    setIsRunning(false);
    setCountdown(null);
    setBeltProgress(-0.35);
    setActiveTier(1);
    currentTierRef.current = 1;
    setTierBanner(null);
    setIsFinished(false);
    setElapsedSeconds(0);
  }, [belt.id]);

  // Trigger countdown when user clicks the big "START CONTESTANT 1 / 2" button
  useEffect(() => {
    if (autoStartTrigger > 0) {
      soundEngine.stopConveyorLoop();
      setIsRunning(false);
      setBeltProgress(-0.35);
      setActiveTier(1);
      currentTierRef.current = 1;
      setTierBanner(null);
      setIsFinished(false);
      setElapsedSeconds(0);
      setCountdown(3);
    }
  }, [autoStartTrigger]);

  // 3-2-1 Countdown handler
  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) {
      soundEngine.playCorrectDing();
      const timer = window.setTimeout(() => setCountdown(countdown - 1), 850);
      return () => window.clearTimeout(timer);
    } else {
      setCountdown(null);
      setIsRunning(true);
      soundEngine.startConveyorLoop(currentTierRef.current);
    }
  }, [countdown]);

  // Main animation loop (~60s total duration across the 4 progressive tiers)
  useEffect(() => {
    if (!isRunning) {
      lastFrameRef.current = null;
      soundEngine.stopConveyorLoop();
      return;
    }

    let animId: number;

    const step = (timestamp: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      }
      const dtSeconds = Math.min((timestamp - lastFrameRef.current) / 1000, 0.1);
      lastFrameRef.current = timestamp;

      setElapsedSeconds((prev) => prev + dtSeconds);

      setBeltProgress((prev) => {
        const leadItemIndex = Math.min(
          belt.items.length - 1,
          Math.max(0, Math.floor(prev - 0.25))
        );
        const currentItem = belt.items[leadItemIndex];
        const tier = currentItem ? currentItem.tier : 4;

        if (tier !== currentTierRef.current) {
          currentTierRef.current = tier;
          setActiveTier(tier);
          soundEngine.setConveyorTier(tier);
          const tierInfo = belt.tiers[tier];
          setTierBanner(`${tierInfo.name.toUpperCase()} — ${tierInfo.paceLabel.toUpperCase()}!`);
          window.setTimeout(() => setTierBanner(null), 2400);
        }

        const secondsPerItem = belt.tiers[tier].secondsPerItem;
        const itemsPerSecond = (1 / secondsPerItem) * speedMultiplier;
        const nextProgress = prev + itemsPerSecond * dtSeconds;

        if (nextProgress >= totalProgressNeeded) {
          setIsRunning(false);
          setIsFinished(true);
          soundEngine.stopConveyorLoop();
          soundEngine.playVictoryFanfare();
          return totalProgressNeeded;
        }

        return nextProgress;
      });

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, belt, speedMultiplier, totalProgressNeeded]);

  const handleStartOrResume = () => {
    if (isFinished || beltProgress <= -0.3) {
      setBeltProgress(-0.35);
      setIsFinished(false);
      setActiveTier(1);
      currentTierRef.current = 1;
      setElapsedSeconds(0);
      setCountdown(3);
    } else {
      setIsRunning(true);
      soundEngine.startConveyorLoop(currentTierRef.current);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
    soundEngine.stopConveyorLoop();
  };

  const handleRestart = () => {
    soundEngine.stopConveyorLoop();
    setIsRunning(false);
    setCountdown(null);
    setBeltProgress(-0.35);
    setActiveTier(1);
    currentTierRef.current = 1;
    setIsFinished(false);
    setElapsedSeconds(0);
  };

  const currentTierMeta = belt.tiers[activeTier];

  // Items currently visible on the belt
  const visibleItems: { item: BeltItem; normalizedX: number }[] = belt.items
    .map((item, idx) => {
      const age = beltProgress - idx;
      const normalizedX = age / VISIBLE_SPAN;
      return { item, normalizedX };
    })
    .filter(({ normalizedX }) => normalizedX >= -0.08 && normalizedX <= 1.08);

  // Stickman cameos currently visible on the belt (riding between items every so often!)
  const visibleCameos = STICKMAN_CAMEOS.map((cameo) => {
    const age = beltProgress - cameo.beltCoord;
    const normalizedX = age / VISIBLE_SPAN;
    return { cameo, normalizedX };
  }).filter(({ normalizedX }) => normalizedX >= -0.08 && normalizedX <= 1.08);

  const passedCount = Math.min(
    belt.items.length,
    Math.max(0, Math.floor(beltProgress + 0.3))
  );

  const beltTreadOffsetPx = (beltProgress * 360) % 48;

  const formatTime = (secs: number) => {
    const s = Math.floor(secs);
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 gap-2.5">
      {/* FULL-SCREEN TV STUDIO STAGE & CONVEYOR BELT */}
      <div className="relative flex-1 rounded-3xl overflow-hidden border-2 border-amber-400/60 bg-gradient-to-b from-indigo-950 via-slate-950 to-slate-900 shadow-2xl flex flex-col justify-between select-none min-h-[520px]">
        {/* Top Stage Overlay Bar: Active Belt with Contestant Portrait, Tier Badge, Timer & Transport Controls */}
        <div className="relative z-20 pt-4 px-5 flex flex-wrap items-center justify-between gap-3">
          {/* Active Contestant Portrait & Tier Status */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="px-3.5 py-1.5 rounded-2xl bg-slate-950/90 border-2 border-amber-400/70 shadow-[0_0_25px_rgba(251,191,36,0.3)] flex items-center gap-3">
              <img
                src={avatarSrc}
                alt={contestantName}
                className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 bg-white shrink-0"
              />
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                  {belt.title} ({belt.items.length} Items • ~60s Run)
                </div>
                <div className="text-lg sm:text-xl font-black text-white leading-tight">
                  {contestantName}
                </div>
              </div>
            </div>

            {/* Current Tier Pill */}
            <div
              className={`px-4 py-2 rounded-2xl bg-gradient-to-r ${currentTierMeta.badgeColor} text-white shadow-lg flex items-center gap-2.5`}
            >
              <Gauge className="w-5 h-5 shrink-0" />
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-90">
                  {currentTierMeta.paceLabel} ({(currentTierMeta.secondsPerItem / speedMultiplier).toFixed(1)}s / item)
                </div>
                <div className="text-sm sm:text-base font-black leading-tight">
                  {currentTierMeta.name}
                </div>
              </div>
            </div>

            {/* Live Elapsed Timer & Item Counter */}
            <div className="px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-700 flex items-center gap-3 text-xs sm:text-sm font-bold text-slate-200">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-sky-400" />
                <span className="tabular-nums font-black text-white">{formatTime(elapsedSeconds)}</span>
                <span className="text-slate-400">/ ~1:00</span>
              </div>
              <span className="text-slate-600">|</span>
              <div>
                Item:{' '}
                <span className="text-amber-400 font-black">
                  {passedCount} / {belt.items.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right Stage Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {!isRunning ? (
              <button
                onClick={handleStartOrResume}
                disabled={countdown !== null}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:brightness-110 shadow-lg shadow-amber-500/30 cursor-pointer disabled:opacity-50 text-sm sm:text-base"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>
                  {isFinished
                    ? `Replay ${contestantName}'s Belt`
                    : beltProgress > -0.3
                    ? 'Resume Belt'
                    : `Start ${contestantName}'s Belt`}
                </span>
              </button>
            ) : (
              <button
                onClick={handlePause}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-white bg-amber-600 hover:bg-amber-500 shadow-lg cursor-pointer text-sm sm:text-base"
              >
                <Pause className="w-5 h-5" />
                <span>Pause</span>
              </button>
            )}

            <button
              onClick={handleRestart}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl font-bold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 cursor-pointer text-xs sm:text-sm"
              title="Reset belt to beginning"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>

            <button
              onClick={() => onRevealList(belt.id)}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-black text-emerald-200 bg-emerald-950/90 hover:bg-emerald-900 border border-emerald-500/50 cursor-pointer text-xs sm:text-sm shadow"
            >
              <ListChecks className="w-4 h-4 text-emerald-400" />
              <span>Reveal {belt.title} List</span>
            </button>

            <button
              onClick={onToggleLabels}
              className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl font-bold border cursor-pointer text-xs sm:text-sm transition ${
                showLabelsOnBelt
                  ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                  : 'bg-slate-900/90 border-slate-700 text-slate-300'
              }`}
              title="Show or hide text labels on the moving belt"
            >
              {showLabelsOnBelt ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span>{showLabelsOnBelt ? 'Labels: ON' : 'Labels: OFF'}</span>
            </button>

            {/* Speed Selector (Default 0.9x = 10% slower, ~65s total) */}
            <div className="flex items-center bg-slate-950/90 border border-slate-700 rounded-xl p-1">
              {[
                { mult: 0.8, label: '0.8x' },
                { mult: 0.9, label: '0.9x (-10%)' },
                { mult: 1.0, label: '1.0x' },
                { mult: 1.2, label: '1.2x' },
              ].map(({ mult, label }) => (
                <button
                  key={mult}
                  onClick={() => onChangeSpeedMultiplier(mult)}
                  className={`px-2 py-1 rounded-lg text-xs font-bold cursor-pointer transition ${
                    speedMultiplier === mult
                      ? 'bg-pink-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Studio Spotlights Cones */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-24 left-1/4 w-96 h-[500px] opacity-20 blur-3xl"
            style={{
              background:
                'conic-gradient(from 165deg at 50% 0%, transparent, #38bdf8, transparent)',
            }}
          />
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[450px] h-[520px] opacity-25 blur-3xl"
            style={{
              background:
                'conic-gradient(from 165deg at 50% 0%, transparent, #fbbf24, transparent)',
            }}
          />
          <div
            className="absolute -top-24 right-1/4 w-96 h-[500px] opacity-20 blur-3xl"
            style={{
              background:
                'conic-gradient(from 165deg at 50% 0%, transparent, #ec4899, transparent)',
            }}
          />
        </div>

        {/* Tier Change Flash Banner */}
        {tierBanner && (
          <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30 px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-600 to-fuchsia-600 text-white font-black text-base sm:text-xl tracking-wider uppercase shadow-[0_0_40px_rgba(244,63,94,0.85)] animate-bounce border-2 border-white">
            ⚡ {tierBanner} ⚡
          </div>
        )}

        {/* 3-2-1 Countdown Overlay with Contestant Portrait */}
        {countdown !== null && (
          <div className="absolute inset-0 z-40 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center">
            <img
              src={avatarSrc}
              alt={contestantName}
              className="w-28 h-28 rounded-full object-cover border-4 border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.6)] mb-4 bg-white"
            />
            <div className="text-sm sm:text-base uppercase tracking-[0.25em] text-amber-300 font-black mb-3">
              Eyes on the Conveyor Belt, {contestantName}!
            </div>
            <div className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 via-amber-400 to-orange-600 drop-shadow-[0_0_35px_rgba(251,191,36,0.75)] animate-ping">
              {countdown === 0 ? 'GO!' : countdown}
            </div>
          </div>
        )}

        {/* Belt Finished Overlay — Manual Scoring & Reveal List */}
        {isFinished && (
          <div className="absolute inset-0 z-30 bg-slate-950/88 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
            <div className="relative mb-3">
              <img
                src={avatarSrc}
                alt={contestantName}
                className="w-28 h-28 rounded-full object-cover border-4 border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.5)] bg-white"
              />
              <CheckCircle2 className="w-10 h-10 text-emerald-400 fill-slate-950 absolute -bottom-1 -right-1" />
            </div>
            <h3 className="text-3xl sm:text-5xl font-black text-white mb-2">
              {contestantName}&apos;s Conveyor Belt Complete!
            </h3>
            <p className="text-slate-300 text-base sm:text-lg max-w-xl mb-7">
              All <span className="text-amber-300 font-black">{belt.items.length} items</span> have
              rolled past in <span className="text-white font-bold">{formatTime(elapsedSeconds)}</span>!
              Count how many items {contestantName} can recall, then click below to reveal the full item list.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onRevealList(belt.id)}
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl font-black text-slate-950 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 hover:brightness-110 shadow-xl shadow-emerald-500/30 text-lg sm:text-xl cursor-pointer"
              >
                <ListChecks className="w-6 h-6" />
                <span>Reveal {belt.title} Item List ({belt.items.length} Items)</span>
              </button>

              <button
                onClick={() => onSelectAndStartBelt(otherBelt.id)}
                className="flex items-center gap-2 px-7 py-4 rounded-2xl font-black text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:brightness-110 shadow-xl shadow-amber-500/30 text-lg cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Start {otherContestantName}&apos;s Belt ({otherBelt.title})</span>
              </button>

              <button
                onClick={handleRestart}
                className="px-5 py-4 rounded-2xl font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-600 cursor-pointer text-base"
              >
                Replay {contestantName}&apos;s Belt
              </button>
            </div>
          </div>
        )}

        {/* READY SCREEN OVERLAY WITH PROMINENT CONTESTANT 1 & CONTESTANT 2 PORTRAITS & START BUTTONS */}
        {visibleItems.length === 0 && !isFinished && countdown === null && (
          <div className="absolute inset-x-0 top-20 bottom-20 z-30 flex flex-col items-center justify-center px-6 pointer-events-none">
            <div className="pointer-events-auto max-w-4xl w-full rounded-3xl bg-slate-950/90 border-2 border-amber-400/50 backdrop-blur-md p-6 text-center shadow-2xl space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-widest mb-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Best R&amp;D Manager of 2026 — ~60 Second Progressive Conveyor Run</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  Select Contestant &amp; Roll the Conveyor Belt!
                </h2>
              </div>

              {/* TWO PROMINENT CONTESTANT LAUNCH CARDS WITH ENHANCED PORTRAITS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Contestant 1 Card */}
                <div
                  className={`rounded-2xl p-5 border-2 text-left flex flex-col justify-between transition ${
                    belt.id === 'belt-1'
                      ? 'bg-gradient-to-br from-amber-500/20 to-slate-900 border-amber-400 shadow-lg shadow-amber-500/20'
                      : 'bg-slate-900/90 border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={`${baseUrl}contestant1-avatar.png?v=2`}
                      alt="Contestant 1"
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-amber-400 shadow-xl bg-white shrink-0"
                    />
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest text-amber-400">
                        CONVEYOR BELT 1 • 17 ITEMS (~60s)
                      </div>
                      <div className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                        {belt.id === 'belt-1' ? contestantName : otherContestantName}
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        4 Progressive Tiers: Warm-Up → Pick Up the Pace → Fast Lane → Lightning Round
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={() => onSelectAndStartBelt('belt-1')}
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-black text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:brightness-110 shadow-lg text-base cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current" />
                      <span>
                        START {(belt.id === 'belt-1' ? contestantName : otherContestantName).toUpperCase()}
                      </span>
                    </button>
                    <button
                      onClick={() => onRevealList('belt-1')}
                      className="px-3.5 py-3.5 rounded-xl font-bold text-emerald-300 bg-emerald-950/90 hover:bg-emerald-900 border border-emerald-500/40 text-xs cursor-pointer flex items-center gap-1.5"
                      title="Reveal Conveyor Belt 1 Item List for manual scoring"
                    >
                      <ListChecks className="w-4 h-4" />
                      <span>Reveal List</span>
                    </button>
                  </div>
                </div>

                {/* Contestant 2 Card */}
                <div
                  className={`rounded-2xl p-5 border-2 text-left flex flex-col justify-between transition ${
                    belt.id === 'belt-2'
                      ? 'bg-gradient-to-br from-pink-500/20 to-slate-900 border-pink-400 shadow-lg shadow-pink-500/20'
                      : 'bg-slate-900/90 border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={`${baseUrl}contestant2-avatar.png?v=2`}
                      alt="Contestant 2"
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-pink-400 shadow-xl bg-white shrink-0"
                    />
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest text-pink-400">
                        CONVEYOR BELT 2 • 18 ITEMS (~60s)
                      </div>
                      <div className="text-2xl sm:text-3xl font-black text-white mt-0.5">
                        {belt.id === 'belt-2' ? contestantName : otherContestantName}
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        4 Progressive Tiers: Warm-Up → Pick Up the Pace → Fast Lane → Lightning Round
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      onClick={() => onSelectAndStartBelt('belt-2')}
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-black text-white bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:brightness-110 shadow-lg text-base cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current" />
                      <span>
                        START {(belt.id === 'belt-2' ? contestantName : otherContestantName).toUpperCase()}
                      </span>
                    </button>
                    <button
                      onClick={() => onRevealList('belt-2')}
                      className="px-3.5 py-3.5 rounded-xl font-bold text-emerald-300 bg-emerald-950/90 hover:bg-emerald-900 border border-emerald-500/40 text-xs cursor-pointer flex items-center gap-1.5"
                      title="Reveal Conveyor Belt 2 Item List for manual scoring"
                    >
                      <ListChecks className="w-4 h-4" />
                      <span>Reveal List</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => soundEngine.playLetsGetReadyToRumble()}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-600 via-orange-500 to-amber-500 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:scale-105 transition cursor-pointer"
                >
                  <Flame className="w-4 h-4 fill-current" />
                  <span>Play &ldquo;Let&apos;s Get Ready To Rumble!&rdquo; Voice Intro</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LARGE CENTER STAGE CONVEYOR TRACK AREA */}
        <div className="relative h-[370px] sm:h-[430px] w-full mt-auto flex items-end pb-20 overflow-hidden">
          {/* Left Entry Studio Portal */}
          <div className="absolute left-0 bottom-14 z-20 w-12 sm:w-16 h-72 bg-gradient-to-r from-slate-950 via-slate-900 to-transparent border-r-4 border-amber-400/80 rounded-r-3xl shadow-[12px_0_30px_rgba(0,0,0,0.85)] flex items-center justify-center">
            <div className="w-2.5 h-52 rounded-full bg-amber-400/90 animate-pulse" />
          </div>

          {/* Right Exit Studio Portal */}
          <div className="absolute right-0 bottom-14 z-20 w-12 sm:w-16 h-72 bg-gradient-to-l from-slate-950 via-slate-900 to-transparent border-l-4 border-pink-500/80 rounded-l-3xl shadow-[-12px_0_30px_rgba(0,0,0,0.85)] flex items-center justify-center">
            <div className="w-2.5 h-52 rounded-full bg-pink-500/90 animate-pulse" />
          </div>

          {/* Moving Items AND Stickman Cameos on the Belt */}
          <div className="relative w-full h-80 z-10">
            {/* Stickman Cameos riding past every few items! */}
            {visibleCameos.map(({ cameo, normalizedX }) => {
              const leftPercent = 6 + normalizedX * 88;
              return (
                <div
                  key={cameo.id}
                  style={{
                    left: `${leftPercent}%`,
                    transform: 'translateX(-50%)',
                  }}
                  className="absolute bottom-2 z-20 flex flex-col items-center"
                >
                  <ContestantStickman
                    beltId={belt.id}
                    contestantName={contestantName}
                    pose={cameo.pose}
                    caption={cameo.caption}
                  />
                </div>
              );
            })}

            {/* Conveyor Belt Items */}
            {visibleItems.map(({ item, normalizedX }) => {
              const leftPercent = 6 + normalizedX * 88;
              const isCenter = Math.abs(normalizedX - 0.5) < 0.18;

              return (
                <div
                  key={item.id}
                  style={{
                    left: `${leftPercent}%`,
                    transform: `translateX(-50%) scale(${isCenter ? 1.08 : 0.96})`,
                  }}
                  className="absolute bottom-3 flex flex-col items-center transition-transform duration-150"
                >
                  {/* Item Order & Category Pill */}
                  <div className="mb-1.5 flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-slate-900/95 border border-slate-600 text-xs font-black shadow-md">
                    <span className="text-amber-300">#{item.order}</span>
                    {showLabelsOnBelt && (
                      <span
                        className={
                          item.category === 'HSE' ? 'text-sky-300' : 'text-pink-300'
                        }
                      >
                        • {item.category}
                      </span>
                    )}
                  </div>

                  {/* Large Item Artwork Pedestal */}
                  <div
                    className={`relative p-3.5 rounded-3xl backdrop-blur-xs transition-shadow ${
                      isCenter
                        ? 'bg-white/15 ring-4 ring-amber-300/90 shadow-[0_0_45px_rgba(251,191,36,0.5)]'
                        : 'bg-white/10 ring-2 ring-white/20'
                    }`}
                  >
                    <ItemIllustration
                      itemId={item.id}
                      className="w-40 h-40 sm:w-48 sm:h-48 lg:w-52 lg:h-52 drop-shadow-2xl"
                    />
                  </div>

                  {/* Classic TV Game Show Cream/Gold Graphic Plaque */}
                  {showLabelsOnBelt ? (
                    <div className="mt-2.5 px-4 py-1.5 rounded-lg bg-amber-50 border-2 border-amber-700 shadow-lg text-slate-950 font-black text-sm sm:text-base tracking-wide uppercase whitespace-nowrap">
                      {item.shortLabel}
                    </div>
                  ) : (
                    <div className="mt-2.5 px-4 py-1.5 rounded-lg bg-slate-800/95 border border-slate-600 text-slate-300 font-black text-xs sm:text-sm tracking-widest uppercase">
                      ITEM #{item.order}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Physical 3D Rubber Conveyor Belt Surface & Spinning Rollers */}
          <div className="absolute inset-x-0 bottom-0 h-20 z-0 flex flex-col">
            <div
              className="h-9 w-full belt-surface border-y-2 border-slate-400 shadow-inner"
              style={{
                backgroundPosition: `${beltTreadOffsetPx}px 0`,
              }}
            />
            <div className="h-11 w-full bg-gradient-to-b from-slate-800 to-slate-950 border-b-2 border-amber-500/50 flex items-center justify-around px-8">
              {Array.from({ length: 14 }).map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    transform: `rotate(${(beltProgress * 360) % 360}deg)`,
                  }}
                  className="w-6 h-6 rounded-full bg-slate-700 border-2 border-amber-400/80 flex items-center justify-center shadow"
                >
                  <div className="w-full h-0.5 bg-amber-300/90" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Slim Progress & 4-Tier Bar */}
        <div className="relative z-10 studio-grid-floor bg-slate-950/95 border-t border-slate-800 px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {([1, 2, 3, 4] as TierNumber[]).map((t) => {
              const meta = belt.tiers[t];
              const isCurrent = activeTier === t;
              return (
                <div
                  key={t}
                  className={`px-3 py-1 rounded-lg text-xs font-bold border transition ${
                    isCurrent
                      ? 'bg-amber-400 text-slate-950 border-amber-300 font-black shadow'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  {meta.name} ({(meta.secondsPerItem / speedMultiplier).toFixed(1)}s)
                </div>
              );
            })}
          </div>

          <div className="w-full sm:w-64 bg-slate-800 h-3 rounded-full overflow-hidden border border-slate-700">
            <div
              className="bg-gradient-to-r from-emerald-400 via-amber-400 to-pink-500 h-full transition-all duration-100"
              style={{
                width: `${Math.min(100, Math.max(0, (beltProgress / totalProgressNeeded) * 100))}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
