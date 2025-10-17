'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Game {
  id: string;
  playerLore: number;
  opponentLore: number;
  opponentName: string;
  opponentDeckColors: string[];
  notes: string;
  startedAt: Date;
  isFirstPlayer: boolean;
  myDeck: string;
}

const INK_COLORS = ['Amber', 'Amethyst', 'Emerald', 'Ruby', 'Sapphire', 'Steel'];
const INK_COLOR_EMOJIS: { [key: string]: string } = {
  Amber: '🟡',
  Amethyst: '🟣',
  Emerald: '🟢',
  Ruby: '🔴',
  Sapphire: '🔵',
  Steel: '⚪',
};

export default function LoreTrackerPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [showNewGame, setShowNewGame] = useState(false);
  const [activeGame, setActiveGame] = useState<Game | null>(null);

  // New Game Form State
  const [opponentName, setOpponentName] = useState('');
  const [opponentDeckColors, setOpponentDeckColors] = useState<string[]>([]);
  const [myDeck, setMyDeck] = useState('');
  const [isFirstPlayer, setIsFirstPlayer] = useState(true);
  const [notes, setNotes] = useState('');
  const [inviteCode, setInviteCode] = useState('');

  // Game History
  const [gameHistory, setGameHistory] = useState<Game[]>([]);

  useEffect(() => {
    if (status === 'loading') return;
    
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/lore-tracker');
    } else {
      setLoading(false);
    }
  }, [status, router]);

  const toggleDeckColor = (color: string) => {
    if (opponentDeckColors.includes(color)) {
      setOpponentDeckColors(opponentDeckColors.filter(c => c !== color));
    } else if (opponentDeckColors.length < 2) {
      setOpponentDeckColors([...opponentDeckColors, color]);
    }
  };

  const startNewGame = () => {
    const newGame: Game = {
      id: Date.now().toString(),
      playerLore: 0,
      opponentLore: 0,
      opponentName: opponentName || 'Gegner',
      opponentDeckColors,
      notes,
      startedAt: new Date(),
      isFirstPlayer,
      myDeck: myDeck || 'Mein Deck',
    };
    setActiveGame(newGame);
    setShowNewGame(false);
    // Reset form
    setOpponentName('');
    setOpponentDeckColors([]);
    setNotes('');
    setMyDeck('');
  };

  const updateLore = (player: 'player' | 'opponent', change: number) => {
    if (!activeGame) return;
    
    const updated = {
      ...activeGame,
      [player === 'player' ? 'playerLore' : 'opponentLore']: 
        Math.max(0, Math.min(20, activeGame[player === 'player' ? 'playerLore' : 'opponentLore'] + change))
    };
    setActiveGame(updated);
  };

  const endGame = (winner: 'player' | 'opponent' | 'draw') => {
    if (!activeGame) return;
    
    // Nur zum lokalen Verlauf hinzufügen (nicht gespeichert)
    setGameHistory([activeGame, ...gameHistory]);
    setActiveGame(null);
    
    // Hinweis: Permanentes Speichern ist ein Pro-Feature
    // In Pro-Version: API call um Spiel in Datenbank zu speichern
  };

  const saveGamePro = async () => {
    if (!activeGame) return;
    
    // TODO: API call für Pro-Nutzer
    alert('💎 Das Speichern von Spielen ist ein Pro-Feature!\n\nUpgrade auf Pro um:\n• Spiele permanent zu speichern\n• Statistiken zu analysieren\n• Match-History einzusehen');
  };

  const generateInviteCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setInviteCode(code);
    // Später: WebSocket oder Real-time DB für Live-Sync
  };

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">⚡</div>
          <p className="text-white text-xl">Lade Lore Tracker...</p>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 py-12">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            📊 Lore Tracker
          </h1>
          <p className="text-green-100">
            Verfolge deine Spiele in Echtzeit und analysiere deine Performance
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {!activeGame ? (
          <>
            {/* Start New Game Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <button
                onClick={() => setShowNewGame(true)}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl text-xl font-bold hover:shadow-2xl hover:shadow-green-500/50 transition-all w-full md:w-auto"
              >
                ▶️ Neues Spiel starten
              </button>
            </motion.div>

            {/* Game History */}
            {gameHistory.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold text-white mb-4">📜 Spiel-Historie</h2>
                <div className="grid gap-4">
                  {gameHistory.map((game, index) => (
                    <motion.div
                      key={game.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white">
                            vs. {game.opponentName}
                          </h3>
                          <div className="flex gap-2 mt-2">
                            {game.opponentDeckColors.map(color => (
                              <span key={color} className="text-sm bg-slate-700 text-slate-300 px-2 py-1 rounded">
                                {INK_COLOR_EMOJIS[color]} {color}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold">
                            <span className={game.playerLore >= 20 ? 'text-green-400' : 'text-white'}>
                              {game.playerLore}
                            </span>
                            <span className="text-slate-500 mx-2">-</span>
                            <span className={game.opponentLore >= 20 ? 'text-red-400' : 'text-white'}>
                              {game.opponentLore}
                            </span>
                          </div>
                          <div className="text-slate-400 text-sm">
                            {new Date(game.startedAt).toLocaleString('de-DE')}
                          </div>
                        </div>
                      </div>
                      {game.notes && (
                        <div className="text-slate-400 text-sm border-t border-slate-700 pt-3">
                          💭 {game.notes}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        ) : (
          /* Active Game View */
          <div className="max-w-4xl mx-auto">
            {/* Game Info Bar */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800 rounded-xl p-4 mb-6 border-2 border-slate-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-bold">{activeGame.myDeck}</div>
                  <div className="text-slate-400 text-sm">
                    vs. {activeGame.opponentName}
                    {activeGame.opponentDeckColors.length > 0 && (
                      <span className="ml-2">
                        {activeGame.opponentDeckColors.map(c => INK_COLOR_EMOJIS[c]).join(' ')}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400 text-sm">
                    {activeGame.isFirstPlayer ? '🎲 Du startest' : '🎲 Gegner startet'}
                  </div>
                  <div className="text-slate-500 text-xs">
                    {new Date(activeGame.startedAt).toLocaleTimeString('de-DE')}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Lore Tracker */}
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Player Side */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 text-white"
              >
                <div className="text-center mb-6">
                  <div className="text-sm font-medium mb-2">DU</div>
                  <div className="text-7xl font-bold mb-4">{activeGame.playerLore}</div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-300"
                      style={{ width: `${(activeGame.playerLore / 20) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => updateLore('player', 1)}
                    className="bg-white/20 hover:bg-white/30 py-4 rounded-xl text-2xl font-bold transition-all"
                  >
                    +1
                  </button>
                  <button
                    onClick={() => updateLore('player', 2)}
                    className="bg-white/20 hover:bg-white/30 py-4 rounded-xl text-2xl font-bold transition-all"
                  >
                    +2
                  </button>
                  <button
                    onClick={() => updateLore('player', -1)}
                    className="bg-red-500/50 hover:bg-red-500/70 py-4 rounded-xl text-2xl font-bold transition-all"
                  >
                    -1
                  </button>
                  <button
                    onClick={() => setActiveGame({ ...activeGame, playerLore: 0 })}
                    className="bg-red-500/50 hover:bg-red-500/70 py-3 rounded-xl text-sm font-bold transition-all"
                  >
                    Reset
                  </button>
                </div>
              </motion.div>

              {/* Opponent Side */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl p-8 text-white"
              >
                <div className="text-center mb-6">
                  <div className="text-sm font-medium mb-2">GEGNER</div>
                  <div className="text-7xl font-bold mb-4">{activeGame.opponentLore}</div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white transition-all duration-300"
                      style={{ width: `${(activeGame.opponentLore / 20) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => updateLore('opponent', 1)}
                    className="bg-white/20 hover:bg-white/30 py-4 rounded-xl text-2xl font-bold transition-all"
                  >
                    +1
                  </button>
                  <button
                    onClick={() => updateLore('opponent', 2)}
                    className="bg-white/20 hover:bg-white/30 py-4 rounded-xl text-2xl font-bold transition-all"
                  >
                    +2
                  </button>
                  <button
                    onClick={() => updateLore('opponent', -1)}
                    className="bg-red-900/50 hover:bg-red-900/70 py-4 rounded-xl text-2xl font-bold transition-all"
                  >
                    -1
                  </button>
                  <button
                    onClick={() => setActiveGame({ ...activeGame, opponentLore: 0 })}
                    className="bg-red-900/50 hover:bg-red-900/70 py-3 rounded-xl text-sm font-bold transition-all"
                  >
                    Reset
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Pro Save Feature */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-4"
            >
              <button
                onClick={saveGamePro}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:shadow-xl hover:shadow-yellow-500/50 text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
              >
                <span>💎</span>
                <span>Spiel speichern (Pro)</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-xs">Premium</span>
              </button>
              <p className="text-center text-slate-400 text-sm mt-2">
                Upgrade auf Pro um Spiele permanent zu speichern und Statistiken zu analysieren
              </p>
            </motion.div>

            {/* Game Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <button
                onClick={() => endGame('player')}
                disabled={activeGame.playerLore < 20}
                className={`py-4 rounded-xl font-bold transition-all ${
                  activeGame.playerLore >= 20
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                ✅ Ich gewinne
              </button>
              <button
                onClick={() => endGame('opponent')}
                disabled={activeGame.opponentLore < 20}
                className={`py-4 rounded-xl font-bold transition-all ${
                  activeGame.opponentLore >= 20
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                ❌ Gegner gewinnt
              </button>
              <button
                onClick={() => {
                  if (confirm('Spiel wirklich abbrechen?')) {
                    setActiveGame(null);
                  }
                }}
                className="bg-slate-700 hover:bg-slate-600 text-white py-4 rounded-xl font-bold transition-all"
              >
                🚫 Abbrechen
              </button>
            </motion.div>
          </div>
        )}
      </div>

      {/* New Game Modal */}
      <AnimatePresence>
        {showNewGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setShowNewGame(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-800 rounded-2xl p-8 max-w-2xl w-full border-2 border-slate-700 max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-3xl font-bold text-white mb-6">🎮 Neues Spiel</h2>

              <div className="space-y-6">
                {/* My Deck */}
                <div>
                  <label className="text-white font-medium mb-2 block">Mein Deck</label>
                  <input
                    type="text"
                    value={myDeck}
                    onChange={(e) => setMyDeck(e.target.value)}
                    placeholder="z.B. Steel/Sapphire Control"
                    className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border-2 border-slate-600 focus:border-green-500 outline-none"
                  />
                </div>

                {/* Opponent Name */}
                <div>
                  <label className="text-white font-medium mb-2 block">Gegner Name (optional)</label>
                  <input
                    type="text"
                    value={opponentName}
                    onChange={(e) => setOpponentName(e.target.value)}
                    placeholder="Gegner-Name oder leer lassen"
                    className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border-2 border-slate-600 focus:border-green-500 outline-none"
                  />
                </div>

                {/* Opponent Deck Colors */}
                <div>
                  <label className="text-white font-medium mb-2 block">
                    Gegner-Deck Farben (max. 2)
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {INK_COLORS.map(color => (
                      <button
                        key={color}
                        onClick={() => toggleDeckColor(color)}
                        className={`py-3 rounded-lg font-medium transition-all ${
                          opponentDeckColors.includes(color)
                            ? 'bg-green-600 text-white border-2 border-green-400'
                            : 'bg-slate-700 text-slate-300 border-2 border-slate-600 hover:bg-slate-600'
                        }`}
                      >
                        {INK_COLOR_EMOJIS[color]} {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* First Player */}
                <div>
                  <label className="text-white font-medium mb-2 block">Wer startet?</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setIsFirstPlayer(true)}
                      className={`py-3 rounded-lg font-medium transition-all ${
                        isFirstPlayer
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      🎲 Ich starte
                    </button>
                    <button
                      onClick={() => setIsFirstPlayer(false)}
                      className={`py-3 rounded-lg font-medium transition-all ${
                        !isFirstPlayer
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      🎲 Gegner startet
                    </button>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-white font-medium mb-2 block">Notizen (optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="z.B. Turnier-Runde 3, wichtige Spielzüge..."
                    rows={3}
                    className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border-2 border-slate-600 focus:border-green-500 outline-none resize-none"
                  />
                </div>

                {/* Invite Code (Future Feature) */}
                <div className="bg-blue-500/20 border-2 border-blue-500/50 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">👥</span>
                    <div className="flex-1">
                      <h4 className="text-blue-400 font-bold mb-1">Live-Tracking (Coming Soon)</h4>
                      <p className="text-slate-300 text-sm mb-3">
                        Lade deinen Gegner ein, damit ihr beide das Spiel gleichzeitig tracken könnt!
                      </p>
                      <button
                        onClick={generateInviteCode}
                        disabled
                        className="bg-blue-600/50 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-not-allowed opacity-50"
                      >
                        📨 Einladungs-Code generieren
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <button
                    onClick={() => setShowNewGame(false)}
                    className="bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-bold transition-all"
                  >
                    Abbrechen
                  </button>
                  <button
                    onClick={startNewGame}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:shadow-xl hover:shadow-green-500/50 text-white py-3 rounded-lg font-bold transition-all"
                  >
                    ▶️ Spiel starten
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
