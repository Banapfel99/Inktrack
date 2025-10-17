'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

interface Guide {
  id: string;
  title: string;
  description: string;
  category: 'beginner' | 'advanced' | 'deckbuilding' | 'strategy';
  isPro: boolean;
  author: string;
  readTime: string;
  tags: string[];
}

const guides: Guide[] = [
  {
    id: '1',
    title: 'Lorcana Grundlagen: Dein Einstieg ins Spiel',
    description: 'Lerne die Basis-Mechaniken, Kartentypen und grundlegende Spielstrategien für Lorcana TCG.',
    category: 'beginner',
    isPro: false,
    author: 'Team Lorcana',
    readTime: '10 Min',
    tags: ['Grundlagen', 'Einstieg', 'Regeln'],
  },
  {
    id: '2',
    title: 'Deck-Building 101: Erstelle dein erstes Deck',
    description: 'Eine Schritt-für-Schritt Anleitung zum Bauen eines ausgeglichenen und spielbaren Decks.',
    category: 'deckbuilding',
    isPro: false,
    author: 'Team Lorcana',
    readTime: '15 Min',
    tags: ['Deckbuilding', 'Anfänger', 'Strategie'],
  },
  {
    id: '3',
    title: 'Ink-Management: Die Kunst der Ressourcen',
    description: 'Verstehe, wie du deine Ink-Ressourcen optimal nutzt und wann du welche Karten spielen solltest.',
    category: 'strategy',
    isPro: false,
    author: 'ProPlayer Max',
    readTime: '12 Min',
    tags: ['Strategie', 'Ressourcen', 'Fortgeschritten'],
  },
  {
    id: '4',
    title: 'Meta-Decks Analyse: Steel/Sapphire Control',
    description: 'Tiefgehende Analyse des aktuellen Top-Tier Control Decks mit Sideboard-Guide und Matchup-Tabellen.',
    category: 'advanced',
    isPro: true,
    author: 'ProPlayer Sarah',
    readTime: '25 Min',
    tags: ['Meta', 'Control', 'Competitive', 'Pro'],
  },
  {
    id: '5',
    title: 'Turnier-Vorbereitung: Der Weg zum Sieg',
    description: 'Professionelle Tipps für Turnier-Spieler: Deck-Wahl, Sideboard-Strategie, Mental-Game und mehr.',
    category: 'advanced',
    isPro: true,
    author: 'Champion Alex',
    readTime: '30 Min',
    tags: ['Turnier', 'Competitive', 'Fortgeschritten', 'Pro'],
  },
  {
    id: '6',
    title: 'Quest-Optimierung: Maximiere deine Lore-Punkte',
    description: 'Lerne, wie du effizient Lore sammelst und deine Quests optimal timest.',
    category: 'strategy',
    isPro: false,
    author: 'Team Lorcana',
    readTime: '8 Min',
    tags: ['Questing', 'Lore', 'Strategie'],
  },
  {
    id: '7',
    title: 'Advanced Deckbuilding: Synergie-Ketten',
    description: 'Entdecke versteckte Synergien und baue Decks mit explosiven Kombinations-Potential.',
    category: 'deckbuilding',
    isPro: true,
    author: 'ProBuilder Tom',
    readTime: '20 Min',
    tags: ['Deckbuilding', 'Synergien', 'Fortgeschritten', 'Pro'],
  },
  {
    id: '8',
    title: 'Mulligan-Guide: Die richtige Starthand',
    description: 'Wann solltest du deine Starthand behalten oder neu ziehen? Ein Guide für jede Situation.',
    category: 'strategy',
    isPro: false,
    author: 'Team Lorcana',
    readTime: '10 Min',
    tags: ['Mulligan', 'Strategie', 'Basics'],
  },
];

const categoryNames = {
  beginner: 'Einsteiger',
  advanced: 'Fortgeschritten',
  deckbuilding: 'Deckbuilding',
  strategy: 'Strategie',
};

const categoryColors = {
  beginner: 'from-green-500 to-emerald-500',
  advanced: 'from-purple-500 to-indigo-500',
  deckbuilding: 'from-blue-500 to-cyan-500',
  strategy: 'from-orange-500 to-red-500',
};

export default function GuidesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showProOnly, setShowProOnly] = useState(false);

  const filteredGuides = guides.filter((guide) => {
    if (showProOnly && !guide.isPro) return false;
    if (selectedCategory !== 'all' && guide.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 py-20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            📖 Lorcana Guides & Strategien
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Von Einsteiger-Guides bis zu professionellen Meta-Analysen. Verbessere dein Spiel mit unseren
            umfangreichen Guides.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex flex-wrap gap-4 items-center"
        >
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Alle Guides
          </button>
          {Object.entries(categoryNames).map(([key, name]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {name}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <input
              type="checkbox"
              id="proOnly"
              checked={showProOnly}
              onChange={(e) => setShowProOnly(e.target.checked)}
              className="w-4 h-4 text-yellow-500 rounded"
            />
            <label htmlFor="proOnly" className="text-slate-300 font-medium cursor-pointer">
              ⭐ Nur Pro-Guides
            </label>
          </div>
        </motion.div>

        {/* Pro Info Banner */}
        {showProOnly && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/50 rounded-xl p-6"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">⭐</span>
              <div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">Pro-Guides</h3>
                <p className="text-slate-300 mb-3">
                  Pro-Guides bieten tiefgehende Analysen, exklusive Strategien und werden von Top-Spielern
                  erstellt. Perfekt für ambitionierte Spieler und Turnier-Teilnehmer.
                </p>
                <button className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-2 rounded-lg font-bold hover:shadow-lg transition-all">
                  🔓 Pro-Zugang freischalten
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <Link href={`/guides/${guide.id}`}>
                <div
                  className={`relative bg-slate-800 rounded-xl p-6 border-2 transition-all h-full ${
                    guide.isPro
                      ? 'border-yellow-500/50 hover:border-yellow-400 hover:shadow-xl hover:shadow-yellow-500/20'
                      : 'border-slate-700 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20'
                  }`}
                >
                  {/* Pro Badge */}
                  {guide.isPro && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      ⭐ PRO
                    </div>
                  )}

                  {/* Category Badge */}
                  <div
                    className={`inline-block bg-gradient-to-r ${
                      categoryColors[guide.category]
                    } text-white text-xs font-bold px-3 py-1 rounded-full mb-4`}
                  >
                    {categoryNames[guide.category]}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-slate-400 mb-4 line-clamp-3">{guide.description}</p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <span>👤 {guide.author}</span>
                    <span>⏱️ {guide.readTime}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {guide.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Locked Overlay for Pro Guides */}
                  {guide.isPro && (
                    <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px] rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="text-center">
                        <div className="text-4xl mb-2">🔒</div>
                        <p className="text-white font-bold">Pro-Guide</p>
                        <p className="text-slate-300 text-sm">Zugang freischalten</p>
                      </div>
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredGuides.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-white mb-2">Keine Guides gefunden</h3>
            <p className="text-slate-400">Versuche andere Filter-Einstellungen</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
