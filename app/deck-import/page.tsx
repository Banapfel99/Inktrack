"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function DeckImportPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [deckText, setDeckText] = useState("");
  const [deckName, setDeckName] = useState("");
  const [deckDescription, setDeckDescription] = useState("");
  const [importing, setImporting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [parsedCards, setParsedCards] = useState<Array<{ quantity: number; name: string }>>([]);

  const handleParseDeck = () => {
    try {
      const lines = deckText.split("\n").filter((line) => line.trim());
      const cards: Array<{ quantity: number; name: string }> = [];

      lines.forEach((line) => {
        // Format: "4 Mickey Mouse - Brave Little Tailor" or "4x Mickey Mouse - Brave Little Tailor"
        const match = line.match(/^(\d+)x?\s+(.+)$/);
        if (match) {
          const quantity = parseInt(match[1]);
          const name = match[2].trim();
          cards.push({ quantity, name });
        }
      });

      setParsedCards(cards);
      setError("");
    } catch (err) {
      setError("Fehler beim Parsen der Deck-Liste");
      setParsedCards([]);
    }
  };

  const handleImport = async () => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    if (!deckName.trim()) {
      setError("Bitte gib einen Deck-Namen ein");
      return;
    }

    if (parsedCards.length === 0) {
      setError("Bitte füge Karten hinzu");
      return;
    }

    setImporting(true);
    setError("");

    try {
      // TODO: Implement API call to save deck
      // const response = await fetch('/api/decks/import', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ name: deckName, description: deckDescription, cards: parsedCards })
      // });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } catch (err) {
      setError("Fehler beim Importieren des Decks");
    } finally {
      setImporting(false);
    }
  };

  const totalCards = parsedCards.reduce((sum, card) => sum + card.quantity, 0);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            📥 Deck Importieren
          </h1>
          <p className="text-xl text-slate-300">
            Importiere dein Deck aus Text oder anderen Plattformen
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Deck Info */}
            <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl shadow-lg p-6 border-2 border-slate-700/50">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">Deck Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Deck Name *
                  </label>
                  <input
                    type="text"
                    value={deckName}
                    onChange={(e) => setDeckName(e.target.value)}
                    placeholder="Mein Awesome Deck"
                    className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-lg focus:outline-none focus:border-purple-500 transition text-white placeholder-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Beschreibung (Optional)
                  </label>
                  <textarea
                    value={deckDescription}
                    onChange={(e) => setDeckDescription(e.target.value)}
                    placeholder="Eine kurze Beschreibung deines Decks..."
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-lg focus:outline-none focus:border-purple-500 transition resize-none text-white placeholder-slate-400"
                  />
                </div>
              </div>
            </div>

            {/* Deck List Input */}
            <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl shadow-lg p-6 border-2 border-slate-700/50">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">Deck Liste</h2>
              
              <div className="mb-4 p-4 bg-blue-900/30 border border-blue-700/50 rounded-lg">
                <p className="text-sm text-slate-200 mb-2">
                  <strong>Format:</strong> Eine Karte pro Zeile
                </p>
                <p className="text-sm text-slate-300 font-mono">
                  4 Mickey Mouse - Brave Little Tailor<br />
                  3x Elsa - Snow Queen<br />
                  2 Maleficent - Monstrous Dragon
                </p>
              </div>

              <textarea
                value={deckText}
                onChange={(e) => {
                  setDeckText(e.target.value);
                  handleParseDeck();
                }}
                placeholder="4 Mickey Mouse - Brave Little Tailor&#10;3x Elsa - Snow Queen&#10;2 Maleficent - Monstrous Dragon"
                rows={15}
                className="w-full px-4 py-3 bg-slate-700/50 border-2 border-slate-600 rounded-lg focus:outline-none focus:border-purple-500 transition font-mono text-sm resize-none text-white placeholder-slate-400"
              />

              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-slate-300">
                  {parsedCards.length} Karten-Typen | {totalCards} Karten gesamt
                </span>
                {totalCards === 60 ? (
                  <span className="text-green-600 font-semibold">✓ 60 Karten</span>
                ) : totalCards > 60 ? (
                  <span className="text-red-600 font-semibold">⚠ Zu viele Karten</span>
                ) : totalCards > 0 ? (
                  <span className="text-yellow-600 font-semibold">⚠ {60 - totalCards} fehlen</span>
                ) : null}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Preview */}
            <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl shadow-lg p-6 sticky top-6 border-2 border-slate-700/50">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">Vorschau</h2>

              {parsedCards.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <p className="text-lg mb-2">🃏</p>
                  <p>Füge Karten hinzu, um eine Vorschau zu sehen</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[600px] overflow-y-auto">
                  {parsedCards.map((card, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.02 }}
                      className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg hover:bg-slate-600/50 transition"
                    >
                      <div className="flex items-center gap-3">
                        <span className="bg-purple-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                          {card.quantity}
                        </span>
                        <span className="text-slate-200">{card.name}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Statistics */}
              {parsedCards.length > 0 && (
                <div className="mt-6 pt-6 border-t border-slate-700 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Gesamt Karten:</span>
                    <span className="font-semibold text-white">{totalCards} / 60</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Verschiedene Karten:</span>
                    <span className="font-semibold text-white">{parsedCards.length}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2 mt-3">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        totalCards === 60
                          ? "bg-green-500"
                          : totalCards > 60
                          ? "bg-red-500"
                          : "bg-yellow-500"
                      }`}
                      style={{ width: `${Math.min((totalCards / 60) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Import Button */}
              <button
                onClick={handleImport}
                disabled={importing || parsedCards.length === 0 || !deckName.trim()}
                className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              >
                {importing ? "Importiere..." : "🚀 Deck Importieren"}
              </button>

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm"
                >
                  {error}
                </motion.div>
              )}

              {success && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-600 text-sm"
                >
                  ✓ Deck erfolgreich importiert! Weiterleitung...
                </motion.div>
              )}

              {!session && (
                <p className="mt-4 text-sm text-center text-slate-300">
                  Du musst{" "}
                  <a href="/auth/signin" className="text-purple-400 font-semibold hover:underline">
                    angemeldet
                  </a>{" "}
                  sein, um ein Deck zu importieren
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl shadow-lg p-8"
        >
          <h2 className="text-3xl font-bold mb-4">💡 Hilfe & Tipps</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-bold mb-2">📋 Format</h3>
              <p className="text-sm opacity-90">
                Gib die Anzahl und den Kartennamen ein. Akzeptiert "4 Name" oder "4x Name"
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-2">🎯 Deck-Größe</h3>
              <p className="text-sm opacity-90">
                Ein Lorcana-Deck muss genau 60 Karten enthalten
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-2">✨ Import</h3>
              <p className="text-sm opacity-90">
                Kopiere Decks von anderen Plattformen und füge sie einfach ein
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
