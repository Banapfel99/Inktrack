"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LorcanaCard {
  Artist?: string;
  Set_Name?: string;
  Classifications?: string;
  Date_Added?: string;
  Set_Num?: number;
  Color?: string;
  Gamemode?: string;
  Franchise?: string;
  Image?: string;
  Cost?: number;
  Inkable?: boolean;
  Name?: string;
  Type?: string;
  Lore?: number;
  Rarity?: string;
  Flavor_Text?: string;
  Unique_ID?: string;
  Card_Num?: number;
  Body_Text?: string;
  Willpower?: number;
  Date_Modified?: string;
  Strength?: number;
  Set_ID?: string;
}

const INK_COLORS = [
  { name: "Amber", gradient: "from-amber-500 to-yellow-600" },
  { name: "Amethyst", gradient: "from-purple-500 to-pink-600" },
  { name: "Emerald", gradient: "from-green-500 to-emerald-600" },
  { name: "Ruby", gradient: "from-red-500 to-rose-600" },
  { name: "Sapphire", gradient: "from-blue-500 to-cyan-600" },
  { name: "Steel", gradient: "from-gray-500 to-slate-600" },
];

const RARITIES = ["Common", "Uncommon", "Rare", "Super Rare", "Legendary", "Enchanted"];

export default function CardsPage() {
  const [cards, setCards] = useState<LorcanaCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedRarities, setSelectedRarities] = useState<string[]>([]);
  const [selectedSets, setSelectedSets] = useState<string[]>([]);
  const [selectedFranchises, setSelectedFranchises] = useState<string[]>([]);
  const [costRange, setCostRange] = useState<[number, number]>([0, 10]);
  const [inkableOnly, setInkableOnly] = useState(false);
  
  // UI States
  const [selectedCard, setSelectedCard] = useState<LorcanaCard | null>(null);
  const [sortBy, setSortBy] = useState("Name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Extract unique values
  const types = useMemo(() => Array.from(new Set(cards.map(c => c.Type).filter(Boolean))).sort(), [cards]);
  const sets = useMemo(() => Array.from(new Set(cards.map(c => c.Set_Name).filter(Boolean))).sort(), [cards]);
  const franchises = useMemo(() => Array.from(new Set(cards.map(c => c.Franchise).filter(Boolean))).sort(), [cards]);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/cards");
      if (!response.ok) throw new Error("Failed to fetch cards");
      const data = await response.json();
      console.log("Loaded cards:", data.length);
      setCards(data);
    } catch (err) {
      setError("Fehler beim Laden der Karten.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCards = useMemo(() => {
    let filtered = [...cards];

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(card =>
        card.Name?.toLowerCase().includes(search) ||
        card.Body_Text?.toLowerCase().includes(search) ||
        card.Flavor_Text?.toLowerCase().includes(search) ||
        card.Artist?.toLowerCase().includes(search) ||
        card.Unique_ID?.toLowerCase().includes(search)
      );
    }

    if (selectedColors.length > 0) {
      filtered = filtered.filter(card => {
        if (!card.Color) return false;
        const cardColors = card.Color.split(',').map(c => c.trim());
        return selectedColors.some(color => cardColors.includes(color));
      });
    }

    if (selectedTypes.length > 0) {
      filtered = filtered.filter(card => card.Type && selectedTypes.includes(card.Type));
    }

    if (selectedRarities.length > 0) {
      filtered = filtered.filter(card => card.Rarity && selectedRarities.includes(card.Rarity));
    }

    if (selectedSets.length > 0) {
      filtered = filtered.filter(card => card.Set_Name && selectedSets.includes(card.Set_Name));
    }

    if (selectedFranchises.length > 0) {
      filtered = filtered.filter(card => card.Franchise && selectedFranchises.includes(card.Franchise));
    }

    if (inkableOnly) {
      filtered = filtered.filter(card => card.Inkable === true);
    }

    filtered = filtered.filter(card => {
      const cost = card.Cost ?? 0;
      return cost >= costRange[0] && cost <= costRange[1];
    });

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "Name":
          return (a.Name || "").localeCompare(b.Name || "");
        case "Cost":
          return (a.Cost || 0) - (b.Cost || 0);
        case "Rarity":
          const rarityOrder = ["Common", "Uncommon", "Rare", "Super Rare", "Legendary", "Enchanted"];
          return (rarityOrder.indexOf(a.Rarity || "") || 0) - (rarityOrder.indexOf(b.Rarity || "") || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [cards, searchTerm, selectedColors, selectedTypes, selectedRarities, selectedSets, selectedFranchises, costRange, inkableOnly, sortBy]);

  const toggleFilter = (setter: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    setter(prev => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedColors([]);
    setSelectedTypes([]);
    setSelectedRarities([]);
    setSelectedSets([]);
    setSelectedFranchises([]);
    setCostRange([0, 10]);
    setInkableOnly(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }} 
            className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" 
          />
          <p className="text-xl font-semibold text-white">Lade Karten...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-red-900/50 backdrop-blur-sm border border-red-500 rounded-xl p-8 max-w-md">
          <p className="text-red-200 text-center mb-4">{error}</p>
          <button onClick={fetchCards} className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition">
            Erneut versuchen
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            🃏 Karten-Datenbank
          </h1>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <p className="text-xl text-slate-300">
              {filteredCards.length} von {cards.length} Karten
            </p>
            {(selectedColors.length + selectedTypes.length + selectedRarities.length + selectedSets.length + selectedFranchises.length > 0 || searchTerm || inkableOnly) && (
              <span className="px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-sm text-blue-300 font-medium">
                {selectedColors.length + selectedTypes.length + selectedRarities.length + selectedSets.length + selectedFranchises.length + (searchTerm ? 1 : 0) + (inkableOnly ? 1 : 0)} Filter aktiv
              </span>
            )}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filter Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            className="lg:col-span-1"
          >
            <div className="bg-slate-800/90 backdrop-blur-md rounded-xl shadow-2xl p-6 border border-slate-700/50 sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto custom-scrollbar">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  🔍 <span>Filter</span>
                </h2>
                <button 
                  onClick={resetFilters} 
                  className="text-sm px-3 py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition border border-red-500/30"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-5">
                {/* Search */}
                <div>
                  <input
                    type="text"
                    placeholder="🔍 Karten suchen..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white placeholder-slate-400"
                  />
                </div>

                {/* Colors */}
                <div>
                  <label className="block text-sm font-bold text-slate-300 mb-3">🎨 Farbe</label>
                  <div className="grid grid-cols-2 gap-2">
                    {INK_COLORS.map(ink => (
                      <button
                        key={ink.name}
                        onClick={() => toggleFilter(setSelectedColors, ink.name)}
                        className={`px-3 py-2 rounded-lg font-semibold text-sm transition-all ${
                          selectedColors.includes(ink.name)
                            ? `bg-gradient-to-r ${ink.gradient} text-white shadow-lg scale-105 ring-2 ring-white/30`
                            : `bg-slate-700/50 text-slate-300 hover:bg-slate-600/50`
                        }`}
                      >
                        {ink.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Types */}
                {types.length > 0 && (
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">🎴 Typ</label>
                    <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                      {types.map(type => (
                        <button
                          key={type}
                          onClick={() => toggleFilter(setSelectedTypes, type as string)}
                          className={`w-full px-3 py-2 rounded-lg text-left text-sm font-medium transition-all ${
                            selectedTypes.includes(type as string)
                              ? `bg-blue-600 text-white shadow-lg ring-2 ring-blue-400/50`
                              : `bg-slate-700/50 text-slate-300 hover:bg-slate-600/50`
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Rarity */}
                <div>
                  <label className="block text-sm font-bold text-slate-300 mb-3">💎 Seltenheit</label>
                  <div className="space-y-2">
                    {RARITIES.map(rarity => (
                      <button
                        key={rarity}
                        onClick={() => toggleFilter(setSelectedRarities, rarity)}
                        className={`w-full px-3 py-2 rounded-lg text-left text-sm font-medium transition-all ${
                          selectedRarities.includes(rarity)
                            ? `bg-purple-600 text-white shadow-lg ring-2 ring-purple-400/50`
                            : `bg-slate-700/50 text-slate-300 hover:bg-slate-600/50`
                        }`}
                      >
                        {rarity}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cost Range */}
                <div>
                  <label className="block text-sm font-bold text-slate-300 mb-2">
                    💰 Kosten: {costRange[0]} - {costRange[1]}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={costRange[0]}
                      onChange={(e) => setCostRange([Number(e.target.value), costRange[1]])}
                      className="w-full px-2 py-1.5 bg-slate-700/50 border border-slate-600 rounded text-white text-sm"
                    />
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={costRange[1]}
                      onChange={(e) => setCostRange([costRange[0], Number(e.target.value)])}
                      className="w-full px-2 py-1.5 bg-slate-700/50 border border-slate-600 rounded text-white text-sm"
                    />
                  </div>
                </div>

                {/* Franchises */}
                {franchises.length > 0 && (
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-3">🎬 Franchise</label>
                    <div className="space-y-2 max-h-32 overflow-y-auto custom-scrollbar">
                      {franchises.map(franchise => (
                        <button
                          key={franchise}
                          onClick={() => toggleFilter(setSelectedFranchises, franchise as string)}
                          className={`w-full px-3 py-2 rounded-lg text-left text-sm font-medium transition-all ${
                            selectedFranchises.includes(franchise as string)
                              ? `bg-green-600 text-white shadow-lg ring-2 ring-green-400/50`
                              : `bg-slate-700/50 text-slate-300 hover:bg-slate-600/50`
                          }`}
                        >
                          {franchise}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Inkable */}
                <div>
                  <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-white transition">
                    <input
                      type="checkbox"
                      checked={inkableOnly}
                      onChange={(e) => setInkableOnly(e.target.checked)}
                      className="w-4 h-4 rounded bg-slate-700 border-slate-600 text-blue-600"
                    />
                    <span className="text-sm font-medium">🖋️ Nur Inkable</span>
                  </label>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="lg:col-span-3">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6 bg-slate-800/90 backdrop-blur-md rounded-xl p-4 border border-slate-700/50">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Name">📝 Nach Name</option>
                <option value="Cost">💰 Nach Kosten</option>
                <option value="Rarity">💎 Nach Seltenheit</option>
              </select>

              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition ${viewMode === "grid" ? "bg-blue-600 text-white shadow-lg" : "bg-slate-700/50 text-slate-300"}`}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 12a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4zM11 4a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V4zM11 12a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Cards */}
            {filteredCards.length === 0 ? (
              <div className="text-center py-20 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
                <p className="text-2xl text-slate-400 mb-4">Keine Karten gefunden 😔</p>
                <button onClick={resetFilters} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition">
                  Filter zurücksetzen
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredCards.map((card, index) => (
                  <motion.div
                    key={card.Unique_ID || index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: Math.min(index * 0.01, 0.3) }}
                    onClick={() => setSelectedCard(card)}
                    className="group bg-slate-800/80 backdrop-blur-sm border-2 border-slate-700/50 rounded-xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-500/50"
                  >
                    <div className="relative aspect-[2.5/3.5] overflow-hidden bg-slate-700">
                      {card.Image ? (
                        <img
                          src={card.Image}
                          alt={card.Name || "Card"}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://via.placeholder.com/300x420/1e3a8a/ffffff?text=${encodeURIComponent(card.Name || "Card")}`;
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-500">
                          No Image
                        </div>
                      )}
                      {card.Inkable && (
                        <div className="absolute top-2 right-2 bg-blue-600/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                          ✓ Inkable
                        </div>
                      )}
                      {card.Cost !== undefined && (
                        <div className="absolute top-2 left-2 bg-slate-900/90 backdrop-blur-sm text-white font-bold text-lg px-3 py-1 rounded-full shadow-lg border border-white/20">
                          {card.Cost}
                        </div>
                      )}
                    </div>
                    <div className="p-3 bg-gradient-to-b from-slate-800/90 to-slate-900/90">
                      <h3 className="font-bold text-sm text-white mb-1 line-clamp-1 group-hover:text-blue-400 transition">
                        {card.Name}
                      </h3>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">{card.Type}</span>
                        <span className="text-slate-400">{card.Rarity}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Detail Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-slate-700/50 rounded-2xl max-w-4xl w-full my-8 shadow-2xl"
            >
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div className="relative aspect-[2.5/3.5] rounded-xl overflow-hidden shadow-2xl border-2 border-slate-700/50">
                  {selectedCard.Image ? (
                    <img
                      src={selectedCard.Image}
                      alt={selectedCard.Name || "Card"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-700 text-slate-400">
                      No Image
                    </div>
                  )}
                </div>

                <div className="text-white space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar pr-2">
                  <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      {selectedCard.Name}
                    </h2>
                    {selectedCard.Unique_ID && (
                      <p className="text-sm text-slate-500 mt-1 font-mono">{selectedCard.Unique_ID}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Type", value: selectedCard.Type, icon: "🎴" },
                      { label: "Color", value: selectedCard.Color, icon: "🎨" },
                      { label: "Rarity", value: selectedCard.Rarity, icon: "💎" },
                      { label: "Cost", value: selectedCard.Cost, icon: "💰" },
                      { label: "Strength", value: selectedCard.Strength, icon: "⚔️" },
                      { label: "Willpower", value: selectedCard.Willpower, icon: "🛡️" },
                      { label: "Lore", value: selectedCard.Lore, icon: "📖" },
                      { label: "Inkable", value: selectedCard.Inkable ? "Ja" : "Nein", icon: "🖋️" },
                    ].filter(item => item.value !== null && item.value !== undefined).map((item, idx) => (
                      <div key={idx} className="bg-slate-700/50 backdrop-blur-sm rounded-lg p-3 border border-slate-600/50">
                        <span className="text-slate-400 text-xs font-semibold flex items-center gap-1">
                          <span>{item.icon}</span> {item.label}
                        </span>
                        <div className="font-bold text-lg mt-1">{item.value}</div>
                      </div>
                    ))}
                  </div>

                  {selectedCard.Body_Text && (
                    <div className="bg-slate-700/30 backdrop-blur-sm rounded-lg p-4 border border-slate-600/50">
                      <h3 className="font-bold text-blue-300 mb-2">📝 Kartentext</h3>
                      <p className="text-slate-300 text-sm whitespace-pre-wrap">{selectedCard.Body_Text}</p>
                    </div>
                  )}

                  {selectedCard.Flavor_Text && (
                    <div className="bg-amber-900/20 backdrop-blur-sm rounded-lg p-4 border border-amber-500/30">
                      <h3 className="font-bold text-amber-300 mb-2">💬 Flavor Text</h3>
                      <p className="text-amber-200/80 italic text-sm">"{selectedCard.Flavor_Text}"</p>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-700/50 space-y-2">
                    <p className="text-sm text-slate-400">
                      <span className="font-semibold">Set:</span> {selectedCard.Set_Name} #{selectedCard.Set_Num}
                    </p>
                    <p className="text-sm text-slate-400">
                      <span className="font-semibold">Artist:</span> {selectedCard.Artist}
                    </p>
                    {selectedCard.Franchise && (
                      <p className="text-sm text-slate-400">
                        <span className="font-semibold">Franchise:</span> {selectedCard.Franchise}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedCard(null)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-bold transition shadow-lg"
                  >
                    Schließen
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
