'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface DeckStats {
  name: string;
  tier: string;
  winRate: number;
  playRate: number;
  avgTurnsToWin: number;
  colors: string[];
  matchups: { vs: string; winRate: number }[];
}

export default function MetaPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  // Mock Meta Data
  const metaDecks: DeckStats[] = [
    {
      name: "Steel/Sapphire Control",
      tier: "S",
      winRate: 58.5,
      playRate: 15.2,
      avgTurnsToWin: 9.3,
      colors: ["Steel", "Sapphire"],
      matchups: [
        { vs: "Ruby Aggro", winRate: 65 },
        { vs: "Amber/Amethyst Midrange", winRate: 55 },
        { vs: "Emerald Ramp", winRate: 48 }
      ]
    },
    {
      name: "Ruby Aggro",
      tier: "S",
      winRate: 56.8,
      playRate: 18.7,
      avgTurnsToWin: 7.2,
      colors: ["Ruby"],
      matchups: [
        { vs: "Emerald Ramp", winRate: 68 },
        { vs: "Steel/Sapphire Control", winRate: 35 },
        { vs: "Amber/Amethyst Midrange", winRate: 52 }
      ]
    },
    {
      name: "Amber/Amethyst Midrange",
      tier: "A",
      winRate: 54.2,
      playRate: 12.5,
      avgTurnsToWin: 8.5,
      colors: ["Amber", "Amethyst"],
      matchups: [
        { vs: "Ruby Aggro", winRate: 48 },
        { vs: "Steel/Sapphire Control", winRate: 45 },
        { vs: "Emerald Ramp", winRate: 60 }
      ]
    },
    {
      name: "Emerald Ramp",
      tier: "A",
      winRate: 52.1,
      playRate: 9.8,
      avgTurnsToWin: 10.2,
      colors: ["Emerald"],
      matchups: [
        { vs: "Ruby Aggro", winRate: 32 },
        { vs: "Steel/Sapphire Control", winRate: 52 },
        { vs: "Amber/Amethyst Midrange", winRate: 40 }
      ]
    },
    {
      name: "Sapphire Bounce",
      tier: "B",
      winRate: 49.3,
      playRate: 6.4,
      avgTurnsToWin: 9.8,
      colors: ["Sapphire"],
      matchups: []
    }
  ];

  useEffect(() => {
    if (status === 'loading') return;
    
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/meta');
    } else {
      setLoading(false);
    }
  }, [status, router]);

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="text-6xl mb-4"
          >
            ⚡
          </motion.div>
          <p className="text-white text-xl">Lade Meta-Daten...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'S': return 'from-yellow-500 to-orange-500';
      case 'A': return 'from-blue-500 to-cyan-500';
      case 'B': return 'from-green-500 to-emerald-500';
      case 'C': return 'from-gray-500 to-slate-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-pink-600 py-20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            📊 Meta-Analyse & Tier-Liste
          </h1>
          <p className="text-xl text-purple-100 max-w-2xl">
            Aktuelle Daten aus über 10.000 Spielen. Entdecke die stärksten Decks und ihre Matchups.
          </p>
          <div className="mt-4 flex items-center gap-4 text-purple-100">
            <span>📅 Letzte Aktualisierung: 17. Oktober 2025</span>
            <span>•</span>
            <span>🎮 10.247 analysierte Spiele</span>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Tier List */}
        <div className="space-y-6">
          {['S', 'A', 'B', 'C'].map((tier, tierIndex) => {
            const tierDecks = metaDecks.filter(d => d.tier === tier);
            if (tierDecks.length === 0) return null;

            return (
              <motion.div
                key={tier}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: tierIndex * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`text-4xl font-bold bg-gradient-to-r ${getTierColor(tier)} bg-clip-text text-transparent`}>
                    Tier {tier}
                  </div>
                  <div className={`h-1 flex-1 bg-gradient-to-r ${getTierColor(tier)} rounded`}></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tierDecks.map((deck, deckIndex) => (
                    <motion.div
                      key={deck.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: tierIndex * 0.1 + deckIndex * 0.05 }}
                      className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-6 border-2 border-slate-700/50 hover:border-purple-500/50 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition">
                            {deck.name}
                          </h3>
                          <div className="flex gap-2 mt-2">
                            {deck.colors.map(color => (
                              <span
                                key={color}
                                className="px-2 py-1 bg-slate-700/50 text-xs font-medium rounded text-slate-300"
                              >
                                {color}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className={`text-2xl font-bold bg-gradient-to-r ${getTierColor(tier)} bg-clip-text text-transparent`}>
                          {tier}
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="bg-slate-700/30 rounded-lg p-3">
                          <div className="text-xs text-slate-400 mb-1">Win Rate</div>
                          <div className="text-lg font-bold text-green-400">{deck.winRate}%</div>
                        </div>
                        <div className="bg-slate-700/30 rounded-lg p-3">
                          <div className="text-xs text-slate-400 mb-1">Play Rate</div>
                          <div className="text-lg font-bold text-blue-400">{deck.playRate}%</div>
                        </div>
                        <div className="bg-slate-700/30 rounded-lg p-3">
                          <div className="text-xs text-slate-400 mb-1">Avg Turn</div>
                          <div className="text-lg font-bold text-purple-400">{deck.avgTurnsToWin}</div>
                        </div>
                      </div>

                      {deck.matchups.length > 0 && (
                        <div className="border-t border-slate-700/50 pt-4">
                          <div className="text-xs font-semibold text-slate-400 mb-2">Key Matchups</div>
                          <div className="space-y-2">
                            {deck.matchups.slice(0, 3).map(matchup => (
                              <div key={matchup.vs} className="flex items-center justify-between text-sm">
                                <span className="text-slate-300">{matchup.vs}</span>
                                <span className={`font-bold ${matchup.winRate >= 50 ? 'text-green-400' : 'text-red-400'}`}>
                                  {matchup.winRate}%
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Meta Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-xl p-8 border-2 border-purple-500/30"
        >
          <h2 className="text-3xl font-bold text-white mb-6">📈 Meta-Insights</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">
                {metaDecks.reduce((sum, d) => sum + d.playRate, 0).toFixed(1)}%
              </div>
              <div className="text-slate-300">Top {metaDecks.length} Decks Spielrate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">
                {(metaDecks.reduce((sum, d) => sum + d.winRate, 0) / metaDecks.length).toFixed(1)}%
              </div>
              <div className="text-slate-300">Durchschnittliche Winrate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">
                {(metaDecks.reduce((sum, d) => sum + d.avgTurnsToWin, 0) / metaDecks.length).toFixed(1)}
              </div>
              <div className="text-slate-300">Durchschnittliche Turndauer</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
