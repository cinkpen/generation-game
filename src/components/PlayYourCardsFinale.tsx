import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Crown,
  Flame,
  RotateCcw,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Award,
} from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface PlayYourCardsFinaleProps {
  contestant1Name: string;
  contestant1Score: number;
  contestant1TotalItems: number;
  contestant2Name: string;
  contestant2Score: number;
  contestant2TotalItems: number;
}

interface PlayingCard {
  rank: number; // 2..14 (14 = Ace high!)
  label: string;
  suit: '♠' | '♥' | '♦' | '♣';
  revealed: boolean;
}

const SUITS: ('♠' | '♥' | '♦' | '♣')[] = ['♠', '♥', '♦', '♣'];
const RANK_LABELS: Record<number, string> = {
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: '10',
  11: 'J',
  12: 'Q',
  13: 'K',
  14: 'A',
};

function dealRow(count = 5): PlayingCard[] {
  const deck: PlayingCard[] = [];
  for (let r = 2; r <= 14; r++) {
    for (const s of SUITS) {
      deck.push({ rank: r, label: RANK_LABELS[r], suit: s, revealed: false });
    }
  }
  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  const row = deck.slice(0, count);
  row[0].revealed = true;
  return row;
}

export const PlayYourCardsFinale: React.FC<PlayYourCardsFinaleProps> = ({
  contestant1Name,
  contestant1Score,
  contestant1TotalItems,
  contestant2Name,
  contestant2Score,
  contestant2TotalItems,
}) => {
  const [cards, setCards] = useState<PlayingCard[]>(() => dealRow(5));
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [cardStatus, setCardStatus] = useState<'playing' | 'won' | 'lost'>('playing');
  const [message, setMessage] = useState<string>(
    'Higher or Lower than the face-up card? ("You get nothing for a pair in this game!")'
  );
  const [crownedWinner, setCrownedWinner] = useState<string | null>(null);

  const leaderName =
    contestant1Score > contestant2Score
      ? contestant1Name
      : contestant2Score > contestant1Score
      ? contestant2Name
      : 'Tied Contestants';

  const triggerConfetti = () => {
    confetti({
      particleCount: 110,
      spread: 80,
      origin: { y: 0.6 },
    });
  };

  const handleCrownChampion = (name: string) => {
    setCrownedWinner(name);
    soundEngine.playVictoryFanfare();
    triggerConfetti();
  };

  const handleGuess = (guess: 'higher' | 'lower') => {
    if (cardStatus !== 'playing' || activeCardIdx >= cards.length - 1) return;

    const currentCard = cards[activeCardIdx];
    const nextIdx = activeCardIdx + 1;
    const nextCard = cards[nextIdx];

    const updated = cards.map((c, idx) => (idx === nextIdx ? { ...c, revealed: true } : c));
    setCards(updated);

    const isCorrect =
      (guess === 'higher' && nextCard.rank > currentCard.rank) ||
      (guess === 'lower' && nextCard.rank < currentCard.rank);

    if (isCorrect) {
      soundEngine.playCorrectDing();
      if (nextIdx === cards.length - 1) {
        setCardStatus('won');
        setMessage('🎉 CLEARED THE BOARD! PLAY YOUR CARDS JUST RIGHT CHAMPION! 🎉');
        triggerConfetti();
      } else {
        setActiveCardIdx(nextIdx);
        setMessage(`Spot on! ${nextCard.label}${nextCard.suit} was ${guess.toUpperCase()}! Next card...`);
      }
    } else {
      soundEngine.playWrongBuzzer();
      setCardStatus('lost');
      if (nextCard.rank === currentCard.rank) {
        setMessage(
          `Oof — a PAIR of ${nextCard.label}s! "You get nothing for a pair in this game!" Deal a fresh row or pass control!`
        );
      } else {
        setMessage(
          `Oh no! It was ${nextCard.label}${nextCard.suit}! Pass control to the other manager or deal a new row!`
        );
      }
    }
  };

  const handleSwapBaseCard = () => {
    const newRow = dealRow(5);
    setCards(newRow);
    setActiveCardIdx(0);
    setCardStatus('playing');
    setMessage('Base card swapped! Call HIGHER or LOWER!');
  };

  return (
    <div className="space-y-8">
      {/* Head-to-Head Conveyor Belt Scoreboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Contestant 1 Card */}
        <div
          className={`rounded-3xl p-6 border-2 transition-all ${
            crownedWinner === contestant1Name
              ? 'bg-gradient-to-br from-amber-500/25 via-yellow-500/15 to-slate-900 border-amber-400 shadow-[0_0_35px_rgba(251,191,36,0.4)]'
              : 'bg-slate-900/90 border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-400">
                Conveyor Belt 1
              </span>
              <h3 className="text-2xl font-black text-white flex items-center gap-2 mt-0.5">
                <span>{contestant1Name}</span>
                {crownedWinner === contestant1Name && (
                  <Crown className="w-7 h-7 text-amber-400 fill-amber-400 animate-bounce" />
                )}
              </h3>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black text-emerald-400">
                {contestant1Score}
                <span className="text-lg text-slate-400 font-bold">/{contestant1TotalItems}</span>
              </div>
              <span className="text-xs text-slate-400 font-semibold">Conveyor Points</span>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              onClick={() => handleCrownChampion(contestant1Name)}
              className="w-full py-2.5 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 hover:brightness-110 shadow cursor-pointer flex items-center justify-center gap-2"
            >
              <Crown className="w-4 h-4" />
              <span>Crown {contestant1Name} Best R&amp;D Manager 2026!</span>
            </button>
          </div>
        </div>

        {/* Contestant 2 Card */}
        <div
          className={`rounded-3xl p-6 border-2 transition-all ${
            crownedWinner === contestant2Name
              ? 'bg-gradient-to-br from-amber-500/25 via-yellow-500/15 to-slate-900 border-amber-400 shadow-[0_0_35px_rgba(251,191,36,0.4)]'
              : 'bg-slate-900/90 border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-pink-400">
                Conveyor Belt 2
              </span>
              <h3 className="text-2xl font-black text-white flex items-center gap-2 mt-0.5">
                <span>{contestant2Name}</span>
                {crownedWinner === contestant2Name && (
                  <Crown className="w-7 h-7 text-amber-400 fill-amber-400 animate-bounce" />
                )}
              </h3>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black text-emerald-400">
                {contestant2Score}
                <span className="text-lg text-slate-400 font-bold">/{contestant2TotalItems}</span>
              </div>
              <span className="text-xs text-slate-400 font-semibold">Conveyor Points</span>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              onClick={() => handleCrownChampion(contestant2Name)}
              className="w-full py-2.5 px-4 rounded-xl font-black text-sm bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 hover:brightness-110 shadow cursor-pointer flex items-center justify-center gap-2"
            >
              <Crown className="w-4 h-4" />
              <span>Crown {contestant2Name} Best R&amp;D Manager 2026!</span>
            </button>
          </div>
        </div>
      </div>

      {/* Crowned Winner Celebration Banner */}
      {crownedWinner && (
        <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 p-6 text-slate-950 shadow-[0_0_50px_rgba(251,191,36,0.5)] text-center relative overflow-hidden">
          <div className="flex items-center justify-center gap-3 mb-1">
            <Crown className="w-10 h-10 fill-slate-950" />
            <span className="text-xs sm:text-sm font-black uppercase tracking-[0.25em]">
              Official Coronation Ceremony
            </span>
            <Crown className="w-10 h-10 fill-slate-950" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            {crownedWinner.toUpperCase()} — BEST R&amp;D MANAGER OF 2026!
          </h2>
          <p className="mt-2 font-bold text-slate-900">
            &ldquo;Didn&apos;t they do well!&rdquo; Place the physical crown on {crownedWinner}&apos;s head!
          </p>
        </div>
      )}

      {/* PLAY YOUR CARDS JUST RIGHT STAGE */}
      <div className="rounded-3xl bg-gradient-to-b from-rose-950/90 via-slate-950 to-slate-900 border-2 border-rose-500/50 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-300 text-xs font-black uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Finale Round — Use Your Physical Cards or Play Live On Screen!</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-pink-300">
              PLAY YOUR CARDS JUST RIGHT!
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Conveyor Belt Leader:{' '}
              <strong className="text-amber-300 font-black">{leaderName}</strong> gets first
              control of the cards!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => soundEngine.playLetsGetReadyToRumble()}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black text-xs uppercase tracking-wider shadow-lg cursor-pointer"
            >
              <Flame className="w-4 h-4" />
              <span>Let&apos;s Get Ready To Rumble!</span>
            </button>
            <button
              onClick={handleSwapBaseCard}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold text-xs cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Deal New 5-Card Row</span>
            </button>
          </div>
        </div>

        {/* 5 Playing Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-2">
          {cards.map((card, idx) => {
            const isRed = card.suit === '♥' || card.suit === '♦';
            const isCurrent = idx === activeCardIdx && cardStatus === 'playing';

            return (
              <div
                key={idx}
                className={`aspect-[2.5/3.5] rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 shadow-xl ${
                  card.revealed
                    ? 'bg-white text-slate-950 border-4 ' +
                      (isCurrent ? 'border-amber-400 scale-105 shadow-amber-400/30' : 'border-slate-200')
                    : 'bg-gradient-to-br from-rose-700 via-red-800 to-indigo-950 border-4 border-amber-400/70 text-amber-300 items-center justify-center'
                }`}
              >
                {card.revealed ? (
                  <>
                    <div
                      className={`text-2xl sm:text-3xl font-black leading-none ${
                        isRed ? 'text-rose-600' : 'text-slate-900'
                      }`}
                    >
                      <div>{card.label}</div>
                      <div className="text-xl">{card.suit}</div>
                    </div>
                    <div
                      className={`text-5xl sm:text-6xl text-center select-none ${
                        isRed ? 'text-rose-600' : 'text-slate-900'
                      }`}
                    >
                      {card.suit}
                    </div>
                    <div
                      className={`text-2xl sm:text-3xl font-black leading-none text-right rotate-180 ${
                        isRed ? 'text-rose-600' : 'text-slate-900'
                      }`}
                    >
                      <div>{card.label}</div>
                      <div className="text-xl">{card.suit}</div>
                    </div>
                  </>
                ) : (
                  <div className="text-center space-y-2">
                    <Award className="w-10 h-10 mx-auto text-amber-300 opacity-90" />
                    <div className="text-xs font-black uppercase tracking-widest text-amber-200">
                      PLAY YOUR CARDS
                    </div>
                    <div className="text-sm font-black uppercase text-white bg-rose-950/80 px-2 py-0.5 rounded">
                      JUST RIGHT
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Higher / Lower Controls & Status Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
          <div className="text-sm sm:text-base font-bold text-amber-200">{message}</div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleGuess('higher')}
              disabled={cardStatus !== 'playing'}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-black text-white bg-gradient-to-r from-emerald-600 to-teal-500 hover:brightness-110 disabled:opacity-40 cursor-pointer shadow-lg"
            >
              <ArrowUp className="w-5 h-5" />
              <span>HIGHER!</span>
            </button>
            <button
              onClick={() => handleGuess('lower')}
              disabled={cardStatus !== 'playing'}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-black text-white bg-gradient-to-r from-rose-600 to-pink-600 hover:brightness-110 disabled:opacity-40 cursor-pointer shadow-lg"
            >
              <ArrowDown className="w-5 h-5" />
              <span>LOWER!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
