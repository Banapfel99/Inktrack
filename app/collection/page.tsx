'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface CollectionCard {
  id: string;
  name: string;
  set: string;
  ink: string;
  rarity: string;
  type: string;
  cost: number;
  owned: number;
  foilOwned: number;
  imageUrl: string;
}

const INK_COLORS = ['Alle', 'Amber', 'Amethyst', 'Emerald', 'Ruby', 'Sapphire', 'Steel'];
const RARITIES = ['Alle', 'Common', 'Uncommon', 'Rare', 'Super Rare', 'Legendary', 'Enchanted'];
const CARD_TYPES = ['Alle', 'Character', 'Action', 'Item', 'Location'];

export default function CollectionPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInk, setSelectedInk] = useState('Alle');
  const [selectedRarity, setSelectedRarity] = useState('Alle');
  const [selectedType, setSelectedType] = useState('Alle');
  const [showOnlyOwned, setShowOnlyOwned] = useState(false);
  const [showOnlyMissing, setShowOnlyMissing] = useState(false);

  // Mock Collection - später aus API
  const [collection, setCollection] = useState<CollectionCard[]>([
    {
      id: '1',
      name: 'Mickey Mouse - Brave Little Tailor',
      set: 'The First Chapter',
      ink: 'Ruby',
      rarity: 'Legendary',
      type: 'Character',
      cost: 8,
      owned: 2,
      foilOwned: 1,
      imageUrl: 'https://via.placeholder.com/300x420?text=Mickey',
    },
    {
      id: '2',
      name: 'Elsa - Snow Queen',
      set: 'The First Chapter',
      ink: 'Sapphire',
      rarity: 'Super Rare',
      type: 'Character',
      cost: 7,
      owned: 4,
      foilOwned: 0,
      imageUrl: 'https://via.placeholder.com/300x420?text=Elsa',
    },
    {
      id: '3',
      name: 'Be Prepared',
      set: 'The First Chapter',
      ink: 'Emerald',
      rarity: 'Rare',
      type: 'Action',
      cost: 3,
      owned: 0,
      foilOwned: 0,
      imageUrl: 'https://via.placeholder.com/300x420?text=Action',
    },
    // Add more mock cards...
  ]);

  useEffect(() => {
    if (status === 'loading') return;
    
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/collection');
    } else {
      setLoading(false);
    }
  }, [status, router]);

  const updateCardCount = (id: string, field: 'owned' | 'foilOwned', change: number) => {
    setCollection(collection.map(card =>
      card.id === id
        ? { ...card, [field]: Math.max(0, card[field] + change) }
        : card
    ));
  };

  // Apply Filters
  let filteredCards = collection.filter(card => {
    if (searchQuery && !card.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedInk !== 'Alle' && card.ink !== selectedInk) return false;
    if (selectedRarity !== 'Alle' && card.rarity !== selectedRarity) return false;
    if (selectedType !== 'Alle' && card.type !== selectedType) return false;
    if (showOnlyOwned && card.owned === 0) return false;
    if (showOnlyMissing && card.owned > 0) return false;
    return true;
  });

  // Stats
  const totalCards = collection.length;
  const ownedCards = collection.filter(c => c.owned > 0).length;
  const totalOwned = collection.reduce((sum, c) => sum + c.owned, 0);
  const totalFoils = collection.reduce((sum, c) => sum + c.foilOwned, 0);
  const completionRate = (ownedCards / totalCards * 100) || 0;

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">⚡</div>
          <p className="text-white text-xl">Lade Sammlung...</p>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-cyan-600 to-blue-600 py-12">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            📚 Meine Sammlung
          </h1>
          <p className="text-cyan-100">
            Verwalte deine Karten-Sammlung und tracke deinen Fortschritt
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800 rounded-xl p-6 border-2 border-cyan-500/50"
          >
            <div className="text-3xl mb-2">🎴</div>
            <div className="text-3xl font-bold text-white mb-1">{ownedCards}/{totalCards}</div>
            <div className="text-slate-400 text-sm">Einzigartige Karten</div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800 rounded-xl p-6 border-2 border-blue-500/50"
          >
            <div className="text-3xl mb-2">🃏</div>
            <div className="text-3xl font-bold text-white mb-1">{totalOwned}</div>
            <div className="text-slate-400 text-sm">Gesamt Karten</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-800 rounded-xl p-6 border-2 border-yellow-500/50"
          >
            <div className="text-3xl mb-2">✨</div>
            <div className="text-3xl font-bold text-yellow-400 mb-1">{totalFoils}</div>
            <div className="text-slate-400 text-sm">Foil Karten</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-slate-800 rounded-xl p-6 border-2 border-green-500/50"
          >
            <div className="text-3xl mb-2">📊</div>
            <div className="text-3xl font-bold text-green-400 mb-1">{completionRate.toFixed(1)}%</div>
            <div className="text-slate-400 text-sm">Vervollständigung</div>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700 mb-8"
        >
          <h2 className="text-xl font-bold text-white mb-4">🔍 Filter</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Karte suchen..."
                className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border-2 border-slate-600 focus:border-cyan-500 outline-none"
              />
            </div>

            {/* Ink Filter */}
            <div>
              <select
                value={selectedInk}
                onChange={(e) => setSelectedInk(e.target.value)}
                className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border-2 border-slate-600 focus:border-cyan-500 outline-none"
              >
                {INK_COLORS.map(ink => (
                  <option key={ink} value={ink}>
                    {ink === 'Alle' ? 'Alle Farben' : ink}
                  </option>
                ))}
              </select>
            </div>

            {/* Rarity Filter */}
            <div>
              <select
                value={selectedRarity}
                onChange={(e) => setSelectedRarity(e.target.value)}
                className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border-2 border-slate-600 focus:border-cyan-500 outline-none"
              >
                {RARITIES.map(rarity => (
                  <option key={rarity} value={rarity}>
                    {rarity === 'Alle' ? 'Alle Seltenheiten' : rarity}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border-2 border-slate-600 focus:border-cyan-500 outline-none"
              >
                {CARD_TYPES.map(type => (
                  <option key={type} value={type}>
                    {type === 'Alle' ? 'Alle Typen' : type}
                  </option>
                ))}
              </select>
            </div>

            {/* Toggles */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="onlyOwned"
                checked={showOnlyOwned}
                onChange={(e) => {
                  setShowOnlyOwned(e.target.checked);
                  if (e.target.checked) setShowOnlyMissing(false);
                }}
                className="w-4 h-4"
              />
              <label htmlFor="onlyOwned" className="text-white text-sm cursor-pointer">
                Nur besitzte
              </label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="onlyMissing"
                checked={showOnlyMissing}
                onChange={(e) => {
                  setShowOnlyMissing(e.target.checked);
                  if (e.target.checked) setShowOnlyOwned(false);
                }}
                className="w-4 h-4"
              />
              <label htmlFor="onlyMissing" className="text-white text-sm cursor-pointer">
                Nur fehlende
              </label>
            </div>

            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedInk('Alle');
                setSelectedRarity('Alle');
                setSelectedType('Alle');
                setShowOnlyOwned(false);
                setShowOnlyMissing(false);
              }}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all"
            >
              Filter zurücksetzen
            </button>
          </div>

          <div className="mt-4 text-slate-400 text-sm">
            {filteredCards.length} {filteredCards.length === 1 ? 'Karte' : 'Karten'} gefunden
          </div>
        </motion.div>

        {/* Cards Grid */}
        {filteredCards.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-slate-800 rounded-xl p-4 border-2 transition-all ${
                  card.owned > 0
                    ? 'border-green-500/50 hover:border-green-400'
                    : 'border-slate-700 hover:border-cyan-500 opacity-60'
                }`}
              >
                {/* Card Image */}
                <div className="relative mb-3">
                  <img
                    src={card.imageUrl}
                    alt={card.name}
                    className="w-full rounded-lg"
                  />
                  {card.owned === 0 && (
                    <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">Fehlt</span>
                    </div>
                  )}
                  {card.foilOwned > 0 && (
                    <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      ✨ {card.foilOwned}
                    </div>
                  )}
                </div>

                {/* Card Info */}
                <h3 className="text-white font-bold text-sm mb-2 line-clamp-2">
                  {card.name}
                </h3>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                    {card.ink}
                  </span>
                  <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                    {card.rarity}
                  </span>
                </div>

                {/* Count Controls */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-xs flex-1">Normal:</span>
                    <button
                      onClick={() => updateCardCount(card.id, 'owned', -1)}
                      className="bg-red-600 hover:bg-red-700 text-white w-7 h-7 rounded text-sm transition-all"
                    >
                      -
                    </button>
                    <span className="text-white font-bold w-8 text-center">{card.owned}</span>
                    <button
                      onClick={() => updateCardCount(card.id, 'owned', 1)}
                      className="bg-green-600 hover:bg-green-700 text-white w-7 h-7 rounded text-sm transition-all"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-xs flex-1">Foil:</span>
                    <button
                      onClick={() => updateCardCount(card.id, 'foilOwned', -1)}
                      className="bg-red-600 hover:bg-red-700 text-white w-7 h-7 rounded text-sm transition-all"
                    >
                      -
                    </button>
                    <span className="text-yellow-400 font-bold w-8 text-center">{card.foilOwned}</span>
                    <button
                      onClick={() => updateCardCount(card.id, 'foilOwned', 1)}
                      className="bg-green-600 hover:bg-green-700 text-white w-7 h-7 rounded text-sm transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">Keine Karten gefunden</h3>
            <p className="text-slate-400">Versuche andere Filter-Einstellungen</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
