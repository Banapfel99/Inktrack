'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Tournament {
  id: string;
  name: string;
  date: string;
  placement: number;
  participants: number;
  deckName: string;
  format: string;
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  // Mock data - später aus Datenbank holen
  const tournaments: Tournament[] = [
    {
      id: '1',
      name: 'Local Game Store Championship',
      date: '2025-10-15',
      placement: 2,
      participants: 24,
      deckName: 'Steel/Sapphire Control',
      format: 'Standard',
    },
    {
      id: '2',
      name: 'Friday Night Magic',
      date: '2025-10-10',
      placement: 5,
      participants: 16,
      deckName: 'Ruby Aggro',
      format: 'Standard',
    },
  ];

  const stats = {
    totalDecks: 5,
    totalCards: 342,
    favoriteInk: 'Sapphire',
    tournamentsPlayed: 12,
    bestPlacement: 2,
    winRate: 58.5,
  };

  useEffect(() => {
    if (status === 'loading') return;
    
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/dashboard');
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
          <p className="text-white text-xl">Lade Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const memberSince = 'Oktober 2025'; // Später aus Datenbank holen

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Willkommen zurück, {session.user?.name || 'Spieler'}! 👋
          </h1>
          <p className="text-slate-400">Mitglied seit {memberSince}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Account & Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-slate-800 rounded-xl p-6 border-2 border-blue-500/50"
              >
                <div className="text-3xl mb-2">🎴</div>
                <div className="text-3xl font-bold text-white mb-1">{stats.totalDecks}</div>
                <div className="text-slate-400 text-sm">Decks</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-slate-800 rounded-xl p-6 border-2 border-purple-500/50"
              >
                <div className="text-3xl mb-2">🃏</div>
                <div className="text-3xl font-bold text-white mb-1">{stats.totalCards}</div>
                <div className="text-slate-400 text-sm">Karten</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-slate-800 rounded-xl p-6 border-2 border-cyan-500/50"
              >
                <div className="text-3xl mb-2">🔵</div>
                <div className="text-2xl font-bold text-white mb-1">{stats.favoriteInk}</div>
                <div className="text-slate-400 text-sm">Lieblings-Ink</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-slate-800 rounded-xl p-6 border-2 border-yellow-500/50"
              >
                <div className="text-3xl mb-2">🏆</div>
                <div className="text-3xl font-bold text-white mb-1">{stats.tournamentsPlayed}</div>
                <div className="text-slate-400 text-sm">Turniere</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-slate-800 rounded-xl p-6 border-2 border-green-500/50"
              >
                <div className="text-3xl mb-2">📊</div>
                <div className="text-3xl font-bold text-green-400 mb-1">{stats.winRate}%</div>
                <div className="text-slate-400 text-sm">Winrate</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-slate-800 rounded-xl p-6 border-2 border-orange-500/50"
              >
                <div className="text-3xl mb-2">🥈</div>
                <div className="text-3xl font-bold text-white mb-1">#{stats.bestPlacement}</div>
                <div className="text-slate-400 text-sm">Beste Platzierung</div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700"
            >
              <h2 className="text-2xl font-bold text-white mb-4">⚡ Schnellzugriff</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link
                  href="/cards"
                  className="bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white p-4 rounded-lg text-center transition-all"
                >
                  <div className="text-3xl mb-2">🃏</div>
                  <div className="font-medium">Karten</div>
                </Link>
                <Link
                  href="/deck-import"
                  className="bg-gradient-to-br from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white p-4 rounded-lg text-center transition-all"
                >
                  <div className="text-3xl mb-2">📥</div>
                  <div className="font-medium">Deck Import</div>
                </Link>
                <Link
                  href="/guides"
                  className="bg-gradient-to-br from-orange-600 to-orange-700 hover:from-orange-500 hover:to-orange-600 text-white p-4 rounded-lg text-center transition-all"
                >
                  <div className="text-3xl mb-2">📖</div>
                  <div className="font-medium">Guides</div>
                </Link>
                <Link
                  href="/meta"
                  className="bg-gradient-to-br from-pink-600 to-pink-700 hover:from-pink-500 hover:to-pink-600 text-white p-4 rounded-lg text-center transition-all"
                >
                  <div className="text-3xl mb-2">📊</div>
                  <div className="font-medium">Meta</div>
                </Link>
              </div>
            </motion.div>

            {/* Tournament History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">🏆 Turnier-Historie</h2>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
                  + Turnier hinzufügen
                </button>
              </div>

              <div className="space-y-3">
                {tournaments.map((tournament, index) => (
                  <motion.div
                    key={tournament.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700 transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-white font-bold">{tournament.name}</h3>
                        <p className="text-slate-400 text-sm">
                          {new Date(tournament.date).toLocaleDateString('de-DE')} • {tournament.format}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-yellow-400">
                          #{tournament.placement}
                        </div>
                        <div className="text-slate-400 text-xs">
                          von {tournament.participants}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                        {tournament.deckName}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Account Info */}
          <div className="space-y-6">
            {/* Account Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700"
            >
              <h2 className="text-xl font-bold text-white mb-4">👤 Account</h2>
              
              <div className="space-y-4">
                {session.user?.image && (
                  <div className="flex justify-center">
                    <img
                      src={session.user.image}
                      alt={session.user.name || 'User'}
                      className="w-24 h-24 rounded-full border-4 border-blue-500"
                    />
                  </div>
                )}

                <div>
                  <label className="text-slate-400 text-sm">Name</label>
                  <div className="text-white font-medium">{session.user?.name || 'Nicht gesetzt'}</div>
                </div>

                <div>
                  <label className="text-slate-400 text-sm">E-Mail</label>
                  <div className="text-white font-medium break-all">{session.user?.email}</div>
                </div>

                <div>
                  <label className="text-slate-400 text-sm">Account-Status</label>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                      ✓ Verifiziert
                    </span>
                  </div>
                </div>

                <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg transition-all">
                  Profil bearbeiten
                </button>
              </div>
            </motion.div>

            {/* Activity Feed */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700"
            >
              <h2 className="text-xl font-bold text-white mb-4">📢 Aktivität</h2>
              
              <div className="space-y-3">
                <div className="text-sm">
                  <div className="text-slate-400 mb-1">Heute</div>
                  <div className="text-white">🎴 Neues Deck erstellt: "Steel Control"</div>
                </div>
                
                <div className="text-sm">
                  <div className="text-slate-400 mb-1">Gestern</div>
                  <div className="text-white">🃏 15 Karten zur Sammlung hinzugefügt</div>
                </div>

                <div className="text-sm">
                  <div className="text-slate-400 mb-1">Vor 2 Tagen</div>
                  <div className="text-white">🏆 2. Platz beim Local Championship</div>
                </div>
              </div>
            </motion.div>

            {/* Pro Upgrade Banner */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl p-6 border-2 border-yellow-500/50"
            >
              <div className="text-center">
                <div className="text-4xl mb-3">⭐</div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">Pro Upgrade</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Erhalte Zugriff auf exklusive Pro-Guides, erweiterte Statistiken und Premium-Features.
                </p>
                <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 rounded-lg font-bold hover:shadow-lg transition-all w-full">
                  Jetzt upgraden
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
