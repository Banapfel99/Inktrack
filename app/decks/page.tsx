'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Deck {
  id: string;
  name: string;
  inkColors: string[];
  cardCount: number;
  format: string;
  wins: number;
  losses: number;
  lastPlayed?: Date;
  isFavorite: boolean;
  notes: string;
}

const INK_COLOR_EMOJIS: { [key: string]: string } = {
  Amber: '🟡',
  Amethyst: '🟣',
  Emerald: '🟢',
  Ruby: '🔴',
  Sapphire: '🔵',
  Steel: '⚪',
};

export default function DecksPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'favorite'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'winrate' | 'recent'>('recent');

  // Mock Decks - später aus API
  const [decks, setDecks] = useState<Deck[]>([
    {
      id: '1',
      name: 'Steel/Sapphire Control',
      inkColors: ['Steel', 'Sapphire'],
      cardCount: 60,
      format: 'Standard',
      wins: 12,
      losses: 5,
      lastPlayed: new Date('2025-10-15'),
      isFavorite: true,
      notes: 'Sehr stark gegen Aggro. Mulligan für early game defense.',
    },
    {
      id: '2',
      name: 'Ruby Aggro',
      inkColors: ['Ruby', 'Amber'],
      cardCount: 60,
      format: 'Standard',
      wins: 8,
      losses: 6,
      lastPlayed: new Date('2025-10-14'),
      isFavorite: false,
      notes: 'Schnelle Wins möglich. Deck läuft gut gegen Control.',
    },
    {
      id: '3',
      name: 'Emerald Ramp',
      inkColors: ['Emerald', 'Steel'],
      cardCount: 60,
      format: 'Standard',
      wins: 5,
      losses: 3,
      lastPlayed: new Date('2025-10-10'),
      isFavorite: true,
      notes: 'Experimentelles Deck. Muss noch optimiert werden.',
    },
  ]);

  useEffect(() => {
    if (status === 'loading') return;
    
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/decks');
    } else {
      setLoading(false);
    }
  }, [status, router]);

  const toggleFavorite = (id: string) => {
    setDecks(decks.map(deck => 
      deck.id === id ? { ...deck, isFavorite: !deck.isFavorite } : deck
    ));
  };

  const deleteDeck = (id: string) => {
    if (confirm('Deck wirklich löschen?')) {
      setDecks(decks.filter(deck => deck.id !== id));
    }
  };

  let filteredDecks = [...decks];
  if (filter === 'favorite') {
    filteredDecks = filteredDecks.filter(d => d.isFavorite);
  }

  // Sort
  filteredDecks.sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'winrate':
        const aWinrate = a.wins / (a.wins + a.losses);
        const bWinrate = b.wins / (b.wins + b.losses);
        return bWinrate - aWinrate;
      case 'recent':
        return (b.lastPlayed?.getTime() || 0) - (a.lastPlayed?.getTime() || 0);
      default:
        return 0;
    }
  });

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">⚡</div>
          <p className="text-white text-xl">Lade Decks...</p>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 py-12">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            ⚔️ Meine Decks
          </h1>
          <p className="text-indigo-100">
            Verwalte deine Decks und tracke deine Performance
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Actions Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/deck-import"
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:shadow-xl hover:shadow-green-500/50 transition-all"
          >
            + Deck importieren
          </Link>

          <Link
            href="/decks/new"
            className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg font-bold hover:shadow-xl hover:shadow-blue-500/50 transition-all"
          >
            + Neues Deck erstellen
          </Link>

          <div className="ml-auto flex gap-3">
            {/* Filter */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="bg-slate-800 text-white px-4 py-2 rounded-lg border-2 border-slate-700 focus:border-indigo-500 outline-none"
            >
              <option value="all">Alle Decks</option>
              <option value="favorite">⭐ Favoriten</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-800 text-white px-4 py-2 rounded-lg border-2 border-slate-700 focus:border-indigo-500 outline-none"
            >
              <option value="recent">Zuletzt gespielt</option>
              <option value="name">Name (A-Z)</option>
              <option value="winrate">Winrate</option>
            </select>
          </div>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800 rounded-xl p-6 border-2 border-indigo-500/50"
          >
            <div className="text-3xl mb-2">🎴</div>
            <div className="text-3xl font-bold text-white mb-1">{decks.length}</div>
            <div className="text-slate-400 text-sm">Gesamt Decks</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800 rounded-xl p-6 border-2 border-yellow-500/50"
          >
            <div className="text-3xl mb-2">⭐</div>
            <div className="text-3xl font-bold text-white mb-1">
              {decks.filter(d => d.isFavorite).length}
            </div>
            <div className="text-slate-400 text-sm">Favoriten</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800 rounded-xl p-6 border-2 border-green-500/50"
          >
            <div className="text-3xl mb-2">✅</div>
            <div className="text-3xl font-bold text-green-400 mb-1">
              {decks.reduce((sum, d) => sum + d.wins, 0)}
            </div>
            <div className="text-slate-400 text-sm">Siege</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-800 rounded-xl p-6 border-2 border-red-500/50"
          >
            <div className="text-3xl mb-2">❌</div>
            <div className="text-3xl font-bold text-red-400 mb-1">
              {decks.reduce((sum, d) => sum + d.losses, 0)}
            </div>
            <div className="text-slate-400 text-sm">Niederlagen</div>
          </motion.div>
        </div>

        {/* Decks Grid */}
        {filteredDecks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDecks.map((deck, index) => {
              const winrate = deck.wins / (deck.wins + deck.losses) * 100;
              
              return (
                <motion.div
                  key={deck.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700 hover:border-indigo-500 transition-all group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                        {deck.name}
                      </h3>
                      <div className="flex gap-2">
                        {deck.inkColors.map(color => (
                          <span key={color} className="text-sm bg-slate-700 text-slate-300 px-2 py-1 rounded">
                            {INK_COLOR_EMOJIS[color]} {color}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      onClick={() => toggleFavorite(deck.id)}
                      className="text-2xl transition-transform hover:scale-110"
                    >
                      {deck.isFavorite ? '⭐' : '☆'}
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-slate-700/50 rounded-lg p-3">
                      <div className="text-slate-400 text-xs mb-1">Karten</div>
                      <div className="text-white font-bold">{deck.cardCount}</div>
                    </div>
                    <div className="bg-slate-700/50 rounded-lg p-3">
                      <div className="text-slate-400 text-xs mb-1">Format</div>
                      <div className="text-white font-bold">{deck.format}</div>
                    </div>
                  </div>

                  {/* Winrate */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-400 text-sm">Winrate</span>
                      <span className="text-white font-bold">
                        {isNaN(winrate) ? '0' : winrate.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all"
                        style={{ width: `${isNaN(winrate) ? 0 : winrate}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="text-green-400">{deck.wins}W</span>
                      <span className="text-red-400">{deck.losses}L</span>
                    </div>
                  </div>

                  {/* Notes */}
                  {deck.notes && (
                    <div className="mb-4 text-sm text-slate-400 line-clamp-2">
                      💭 {deck.notes}
                    </div>
                  )}

                  {/* Last Played */}
                  {deck.lastPlayed && (
                    <div className="text-xs text-slate-500 mb-4">
                      Zuletzt gespielt: {deck.lastPlayed.toLocaleDateString('de-DE')}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="grid grid-cols-3 gap-2 border-t border-slate-700 pt-4">
                    <Link
                      href={`/decks/${deck.id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-center text-sm font-medium transition-all"
                    >
                      Ansehen
                    </Link>
                    <Link
                      href={`/decks/${deck.id}/edit`}
                      className="bg-slate-700 hover:bg-slate-600 text-white py-2 rounded text-center text-sm font-medium transition-all"
                    >
                      Bearbeiten
                    </Link>
                    <button
                      onClick={() => deleteDeck(deck.id)}
                      className="bg-red-600/50 hover:bg-red-600 text-white py-2 rounded text-sm font-medium transition-all"
                    >
                      Löschen
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🎴</div>
            <h3 className="text-2xl font-bold text-white mb-2">Keine Decks gefunden</h3>
            <p className="text-slate-400 mb-6">Erstelle dein erstes Deck oder importiere eines!</p>
            <Link
              href="/deck-import"
              className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:shadow-xl transition-all"
            >
              + Deck importieren
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
