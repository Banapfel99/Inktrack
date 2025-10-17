'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface Card {
  name: string;
  count: number;
}

export default function ProbabilityCalculatorPage() {
  const [deckSize, setDeckSize] = useState(60);
  const [targetCards, setTargetCards] = useState<Card[]>([{ name: 'Karte 1', count: 4 }]);
  const [handSize, setHandSize] = useState(7);
  const [isFirstPlayer, setIsFirstPlayer] = useState(true);
  const [turn, setTurn] = useState(1);
  const [cardsDrawn, setCardsDrawn] = useState(0);

  const addTargetCard = () => {
    setTargetCards([...targetCards, { name: `Karte ${targetCards.length + 1}`, count: 1 }]);
  };

  const updateTargetCard = (index: number, field: 'name' | 'count', value: string | number) => {
    const updated = [...targetCards];
    updated[index] = { ...updated[index], [field]: value };
    setTargetCards(updated);
  };

  const removeTargetCard = (index: number) => {
    setTargetCards(targetCards.filter((_, i) => i !== index));
  };

  // Hypergeometrische Verteilung
  const calculateProbability = (population: number, success: number, sample: number, target: number): number => {
    const combinations = (n: number, k: number): number => {
      if (k > n) return 0;
      if (k === 0 || k === n) return 1;
      let result = 1;
      for (let i = 1; i <= k; i++) {
        result *= (n - i + 1) / i;
      }
      return result;
    };

    const prob = (combinations(success, target) * combinations(population - success, sample - target)) /
                 combinations(population, sample);
    
    return isNaN(prob) ? 0 : prob * 100;
  };

  // Berechne totale gezogene Karten basierend auf Zug
  const totalCardsDrawn = handSize + (isFirstPlayer ? turn - 1 : turn) + cardsDrawn;
  const remainingDeck = deckSize - totalCardsDrawn;

  const results = targetCards.map(card => {
    const probabilities = {
      atLeastOne: 0,
      exactly: [] as { count: number; prob: number }[],
      all: 0,
    };

    // Wahrscheinlichkeit für mindestens 1 Karte
    probabilities.atLeastOne = 100 - calculateProbability(deckSize, card.count, totalCardsDrawn, 0);

    // Wahrscheinlichkeit für genau X Karten
    for (let i = 0; i <= Math.min(card.count, totalCardsDrawn); i++) {
      probabilities.exactly.push({
        count: i,
        prob: calculateProbability(deckSize, card.count, totalCardsDrawn, i),
      });
    }

    // Wahrscheinlichkeit für alle Kopien
    probabilities.all = calculateProbability(deckSize, card.count, totalCardsDrawn, card.count);

    return {
      card,
      probabilities,
    };
  });

  // Combo-Wahrscheinlichkeit (alle Target-Karten mindestens 1x)
  const comboProb = results.reduce((acc, r) => {
    return acc * (r.probabilities.atLeastOne / 100);
  }, 1) * 100;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 to-indigo-600 py-12">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            🎲 Wahrscheinlichkeits-Rechner
          </h1>
          <p className="text-purple-100">
            Berechne die Wahrscheinlichkeit, bestimmte Karten oder Combos zu ziehen
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Input */}
          <div className="lg:col-span-1 space-y-6">
            {/* Deck Settings */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700"
            >
              <h2 className="text-xl font-bold text-white mb-4">⚙️ Deck-Einstellungen</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-slate-300 text-sm mb-2 block">Deck-Größe</label>
                  <input
                    type="number"
                    value={deckSize}
                    onChange={(e) => setDeckSize(Math.max(1, parseInt(e.target.value) || 60))}
                    className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border-2 border-slate-600 focus:border-purple-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-300 text-sm mb-2 block">Starthand-Größe</label>
                  <input
                    type="number"
                    value={handSize}
                    onChange={(e) => setHandSize(Math.max(0, parseInt(e.target.value) || 7))}
                    className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border-2 border-slate-600 focus:border-purple-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-300 text-sm mb-2 block">Aktuelle Zugnummer</label>
                  <input
                    type="number"
                    value={turn}
                    onChange={(e) => setTurn(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border-2 border-slate-600 focus:border-purple-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-300 text-sm mb-2 block">Zusätzlich gezogene Karten</label>
                  <input
                    type="number"
                    value={cardsDrawn}
                    onChange={(e) => setCardsDrawn(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-slate-700 text-white px-4 py-2 rounded-lg border-2 border-slate-600 focus:border-purple-500 outline-none"
                  />
                  <p className="text-slate-400 text-xs mt-1">z.B. durch Karten-Effekte</p>
                </div>

                <div>
                  <label className="text-slate-300 text-sm mb-2 block">Spieler-Position</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setIsFirstPlayer(true)}
                      className={`py-2 rounded-lg font-medium transition-all ${
                        isFirstPlayer
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      1. Spieler
                    </button>
                    <button
                      onClick={() => setIsFirstPlayer(false)}
                      className={`py-2 rounded-lg font-medium transition-all ${
                        !isFirstPlayer
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      2. Spieler
                    </button>
                  </div>
                  <p className="text-slate-400 text-xs mt-1">
                    {isFirstPlayer ? 'Startet ohne zusätzliche Karte' : 'Zieht extra Karte in Zug 1'}
                  </p>
                </div>
              </div>

              {/* Info Box */}
              <div className="mt-4 bg-blue-500/20 border border-blue-500/50 rounded-lg p-3">
                <div className="text-blue-400 text-sm font-medium mb-1">📊 Gesamt</div>
                <div className="text-white text-sm space-y-1">
                  <div>Starthand: {handSize} Karten</div>
                  <div>Gezogen: {isFirstPlayer ? turn - 1 : turn} + {cardsDrawn} Karten</div>
                  <div className="font-bold">Total gesehen: {totalCardsDrawn} Karten</div>
                  <div className="text-slate-400">Verbleibend: {remainingDeck} Karten</div>
                </div>
              </div>
            </motion.div>

            {/* Target Cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800 rounded-xl p-6 border-2 border-slate-700"
            >
              <h2 className="text-xl font-bold text-white mb-4">🎯 Ziel-Karten</h2>
              
              <div className="space-y-3">
                {targetCards.map((card, index) => (
                  <div key={index} className="bg-slate-700 rounded-lg p-3">
                    <input
                      type="text"
                      value={card.name}
                      onChange={(e) => updateTargetCard(index, 'name', e.target.value)}
                      placeholder="Karten-Name"
                      className="w-full bg-slate-600 text-white px-3 py-2 rounded mb-2 border-2 border-slate-500 focus:border-purple-500 outline-none"
                    />
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={card.count}
                        onChange={(e) => updateTargetCard(index, 'count', Math.max(1, parseInt(e.target.value) || 1))}
                        className="flex-1 bg-slate-600 text-white px-3 py-2 rounded border-2 border-slate-500 focus:border-purple-500 outline-none"
                        min="1"
                      />
                      <button
                        onClick={() => removeTargetCard(index)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-all"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addTargetCard}
                className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-medium transition-all"
              >
                + Karte hinzufügen
              </button>
            </motion.div>
          </div>

          {/* Right Panel - Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Individual Card Probabilities */}
            {results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="bg-slate-800 rounded-xl p-6 border-2 border-purple-500/50"
              >
                <h3 className="text-2xl font-bold text-white mb-4">
                  {result.card.name}
                  <span className="text-purple-400 ml-2">({result.card.count}x im Deck)</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-green-500/20 border-2 border-green-500/50 rounded-lg p-4">
                    <div className="text-green-400 text-sm font-medium mb-1">Mindestens 1x</div>
                    <div className="text-3xl font-bold text-white">
                      {result.probabilities.atLeastOne.toFixed(2)}%
                    </div>
                  </div>

                  <div className="bg-yellow-500/20 border-2 border-yellow-500/50 rounded-lg p-4">
                    <div className="text-yellow-400 text-sm font-medium mb-1">Genau 1x</div>
                    <div className="text-3xl font-bold text-white">
                      {result.probabilities.exactly.find(e => e.count === 1)?.prob.toFixed(2) || '0.00'}%
                    </div>
                  </div>

                  <div className="bg-orange-500/20 border-2 border-orange-500/50 rounded-lg p-4">
                    <div className="text-orange-400 text-sm font-medium mb-1">Alle {result.card.count}x</div>
                    <div className="text-3xl font-bold text-white">
                      {result.probabilities.all.toFixed(2)}%
                    </div>
                  </div>
                </div>

                {/* Detailed Breakdown */}
                <div>
                  <h4 className="text-white font-bold mb-3">📊 Detaillierte Verteilung</h4>
                  <div className="space-y-2">
                    {result.probabilities.exactly.map((exact) => (
                      <div key={exact.count} className="bg-slate-700 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-slate-300">Genau {exact.count}x ziehen</span>
                          <span className="text-white font-bold">{exact.prob.toFixed(2)}%</span>
                        </div>
                        <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                            style={{ width: `${Math.min(exact.prob, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Combo Probability */}
            {targetCards.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/50 rounded-xl p-6"
              >
                <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                  🔥 Combo-Wahrscheinlichkeit
                </h3>
                <p className="text-slate-300 mb-4">
                  Wahrscheinlichkeit, ALLE ausgewählten Karten (jeweils mindestens 1x) zu ziehen:
                </p>
                <div className="text-6xl font-bold text-white mb-4">
                  {comboProb.toFixed(2)}%
                </div>
                <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 transition-all"
                    style={{ width: `${Math.min(comboProb, 100)}%` }}
                  ></div>
                </div>
              </motion.div>
            )}

            {/* Explanation Box */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-blue-500/20 border-2 border-blue-500/50 rounded-xl p-6"
            >
              <h4 className="text-blue-400 font-bold mb-2">ℹ️ Berechnungs-Methodik</h4>
              <div className="text-slate-300 text-sm space-y-2">
                <p>
                  Die Wahrscheinlichkeiten basieren auf der <strong>hypergeometrischen Verteilung</strong>,
                  die exakt berechnet, wie wahrscheinlich es ist, eine bestimmte Anzahl von Karten
                  aus einem Deck zu ziehen.
                </p>
                <p>
                  <strong>Berücksichtigt wird:</strong>
                </p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Starthand-Größe ({handSize} Karten)</li>
                  <li>Spieler-Position ({isFirstPlayer ? '1. Spieler zieht keine extra Karte' : '2. Spieler zieht 1 extra Karte'})</li>
                  <li>Aktuelle Zugnummer ({turn})</li>
                  <li>Zusätzlich gezogene Karten ({cardsDrawn})</li>
                  <li>Deck-Größe ({deckSize} Karten)</li>
                  <li>Anzahl der Ziel-Karten im Deck</li>
                </ul>
                <p className="mt-3 text-yellow-400">
                  💡 <strong>Tipp:</strong> Die Combo-Wahrscheinlichkeit sinkt stark mit jeder
                  zusätzlichen Karte, da alle Bedingungen gleichzeitig erfüllt sein müssen!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
