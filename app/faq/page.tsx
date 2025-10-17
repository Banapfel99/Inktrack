"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const FAQ_DATA: FAQItem[] = [
  // Grundlagen
  {
    id: 1,
    category: "Grundlagen",
    question: "Was ist Lorcana?",
    answer: "Disney Lorcana ist ein Trading Card Game (TCG) von Ravensburger und Disney. Spieler sammeln Karten mit Disney-Charakteren und treten in spannenden Duellen gegeneinander an. Das Ziel ist es, als Erster 20 Lore-Punkte zu sammeln."
  },
  {
    id: 2,
    category: "Grundlagen",
    question: "Wie viele Karten hat ein Deck?",
    answer: "Ein Lorcana-Deck besteht aus genau 60 Karten. Du kannst bis zu 4 Kopien jeder einzelnen Karte in deinem Deck haben."
  },
  {
    id: 3,
    category: "Grundlagen",
    question: "Was sind die verschiedenen Kartentypen?",
    answer: "Es gibt vier Haupttypen: Characters (Charaktere), Actions (Aktionen), Items (Gegenstände) und Locations (Orte). Characters können questen und kämpfen, Actions sind Einmal-Effekte, Items bieten dauerhafte Boni und Locations können Orte darstellen."
  },
  {
    id: 4,
    category: "Grundlagen",
    question: "Was bedeutet 'Inkwell'?",
    answer: "Karten mit dem Inkwell-Symbol können als Ink gespielt werden. Du legst sie verdeckt in deine Ink-Zone, um Ressourcen für spätere Züge zu generieren. Nicht alle Karten haben das Inkwell-Symbol."
  },
  // Spielregeln
  {
    id: 5,
    category: "Spielregeln",
    question: "Wie funktioniert der Spielablauf?",
    answer: "Jeder Zug besteht aus: 1) Karte ziehen, 2) Set Phase (Ink spielen, Charaktere ausspielen), 3) Main Phase (Aktionen, Questen, Kämpfen), 4) Zug beenden. Der erste Spieler zieht in Runde 1 keine Karte."
  },
  {
    id: 6,
    category: "Spielregeln",
    question: "Was ist 'Questen'?",
    answer: "Questen ist die Hauptmethode, um Lore zu sammeln. Ein bereiter Character kann questen (exerted werden) und bringt Lore-Punkte entsprechend seinem Lore-Wert. Characters müssen einen Zug warten, bevor sie questen können (außer sie haben Rush)."
  },
  {
    id: 7,
    category: "Spielregeln",
    question: "Wie funktioniert Kampf?",
    answer: "Du kannst einen exerted gegnerischen Character mit einem deiner bereiten Characters herausfordern. Beide Characters fügen sich gegenseitig Schaden in Höhe ihrer Strength zu. Ein Character mit 0 oder weniger Willpower wird verbannt."
  },
  {
    id: 8,
    category: "Spielregeln",
    question: "Was passiert, wenn ein Character verbannt wird?",
    answer: "Verbannung bedeutet, dass ein Character aus dem Spiel entfernt wird und in den Discard Pile (Ablagestapel) kommt. Items und Aktionen gehen nach ihrer Benutzung automatisch in den Discard Pile."
  },
  // Deckbau
  {
    id: 9,
    category: "Deckbau",
    question: "Wie viele Ink-Farben kann ich in einem Deck verwenden?",
    answer: "Du kannst 1-2 verschiedene Ink-Farben in deinem Deck verwenden. Manche Karten benötigen spezifische Ink-Farben, um gespielt zu werden."
  },
  {
    id: 10,
    category: "Deckbau",
    question: "Was ist eine gute Mana-Kurve?",
    answer: "Eine ausgewogene Mana-Kurve bedeutet, dass du Karten für verschiedene Kosten-Bereiche hast. Typischerweise: 8-12 Karten mit 1-2 Cost, 12-16 Karten mit 3-4 Cost, 8-12 Karten mit 5-7 Cost, und 2-4 Karten mit 8+ Cost."
  },
  {
    id: 11,
    category: "Deckbau",
    question: "Wie viele Inkwell-Karten sollte ich haben?",
    answer: "Idealerweise sollten 30-35 Karten in deinem Deck das Inkwell-Symbol haben. Das gibt dir genug Flexibilität, um früh Ink aufzubauen, während du trotzdem spielbare Karten behältst."
  },
  {
    id: 12,
    category: "Deckbau",
    question: "Was sind Meta-Decks?",
    answer: "Meta-Decks sind die aktuell stärksten und beliebtesten Deck-Archetypen im kompetitiven Spiel. Du findest Meta-Analysen in unserer Meta-Sektion mit Tier-Listen und Matchup-Daten."
  },
  // Sammeln
  {
    id: 13,
    category: "Sammeln",
    question: "Welche Seltenheitsstufen gibt es?",
    answer: "Es gibt 6 Seltenheitsstufen: Common (grau), Uncommon (grün), Rare (blau), Super Rare (lila), Legendary (gold) und Enchanted (regenbogen-holographisch). Enchanted Karten sind die seltensten und begehrtesten."
  },
  {
    id: 14,
    category: "Sammeln",
    question: "Was ist der Unterschied zwischen Foil und Non-Foil?",
    answer: "Foil-Karten haben eine glänzende, holographische Oberfläche und sind seltener als normale (Non-Foil) Karten. Viele Sammler bevorzugen Foils für ihre Decks oder Sammlungen."
  },
  {
    id: 15,
    category: "Sammeln",
    question: "Wie kann ich den Wert meiner Sammlung tracken?",
    answer: "Nutze unsere Collection-Manager Seite! Dort kannst du deine Karten eintragen (Normal + Foil) und siehst Statistiken wie Vervollständigungsrate, Anzahl einzigartiger Karten und mehr."
  },
  {
    id: 16,
    category: "Sammeln",
    question: "Wo kann ich Karten kaufen oder tauschen?",
    answer: "Du kannst Karten in lokalen Spieleläden, Online-Shops wie Cardmarket oder TCGPlayer kaufen. Viele Spieler tauschen auch auf Discord-Servern oder lokalen Lorcana-Events."
  },
  // Web-App
  {
    id: 17,
    category: "Web-App",
    question: "Was ist der Lore Tracker?",
    answer: "Der Lore Tracker hilft dir, während eines Spiels beide Lore-Zähler (deiner und deines Gegners) digital zu tracken. Du kannst auch Gegner-Info und Spiel-Historie speichern."
  },
  {
    id: 18,
    category: "Web-App",
    question: "Wie funktioniert der Wahrscheinlichkeits-Rechner?",
    answer: "Der Probability Calculator berechnet mathematisch exakt die Wahrscheinlichkeit, bestimmte Karten in deiner Starthand oder bis zu einem bestimmten Zug zu ziehen. Nutze ihn für Deckbau-Optimierung!"
  },
  {
    id: 19,
    category: "Web-App",
    question: "Kann ich meine Decks importieren?",
    answer: "Ja! Nutze die 'Deck Import' Funktion. Du kannst Decklisten aus verschiedenen Formaten importieren und automatisch in unserer App speichern."
  },
  {
    id: 20,
    category: "Web-App",
    question: "Gibt es eine Pro-Version?",
    answer: "Bald! Wir planen Pro-Features wie erweiterte Meta-Analysen, exklusive Guides, automatisches Spiel-Tracking und mehr. Bleib dran für Updates!"
  },
];

const CATEGORIES = ["Alle", "Grundlagen", "Spielregeln", "Deckbau", "Sammeln", "Web-App"];

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Alle");
  const [openItems, setOpenItems] = useState<number[]>([]);

  const filteredFAQs = FAQ_DATA.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Alle" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setOpenItems(filteredFAQs.map(faq => faq.id));
  };

  const collapseAll = () => {
    setOpenItems([]);
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            ❓ FAQ
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Häufig gestellte Fragen zu Lorcana
          </p>
          <p className="text-slate-400">
            {filteredFAQs.length} {filteredFAQs.length === 1 ? "Frage" : "Fragen"} gefunden
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-4xl mx-auto mb-8"
        >
          <div className="bg-slate-800/90 backdrop-blur-md rounded-xl p-6 border border-slate-700/50 shadow-2xl">
            {/* Search */}
            <div className="mb-6">
              <input
                type="text"
                placeholder="🔍 Fragen durchsuchen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white placeholder-slate-400 text-lg"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-4">
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white shadow-lg scale-105"
                      : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Expand/Collapse All */}
            <div className="flex gap-3">
              <button
                onClick={expandAll}
                className="flex-1 px-4 py-2 bg-green-600/20 border border-green-600/50 text-green-400 rounded-lg hover:bg-green-600/30 transition font-semibold text-sm"
              >
                Alle öffnen
              </button>
              <button
                onClick={collapseAll}
                className="flex-1 px-4 py-2 bg-red-600/20 border border-red-600/50 text-red-400 rounded-lg hover:bg-red-600/30 transition font-semibold text-sm"
              >
                Alle schließen
              </button>
            </div>
          </div>
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFAQs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50"
            >
              <p className="text-2xl text-slate-400 mb-4">Keine Fragen gefunden 😔</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("Alle");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Filter zurücksetzen
              </button>
            </motion.div>
          ) : (
            filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="bg-slate-800/90 backdrop-blur-md rounded-xl border border-slate-700/50 overflow-hidden shadow-lg hover:shadow-xl hover:border-blue-500/50 transition-all duration-300"
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-700/30 transition"
                >
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-blue-600/20 border border-blue-600/50 text-blue-400 rounded-full text-xs font-bold mb-2">
                      {faq.category}
                    </span>
                    <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                  </div>
                  <motion.div
                    animate={{ rotate: openItems.includes(faq.id) ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-4 text-blue-400"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openItems.includes(faq.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-4 bg-slate-900/50 border-t border-slate-700/50">
                        <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto mt-12"
        >
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 backdrop-blur-md rounded-xl p-8 border border-blue-500/30 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Deine Frage wurde nicht beantwortet?</h2>
            <p className="text-slate-300 mb-6">
              Tritt unserem Discord-Server bei oder schicke uns eine Email!
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="https://discord.gg/lorcana"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition shadow-lg"
              >
                Discord Server
              </a>
              <a
                href="mailto:support@lorcana-app.com"
                className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-lg font-semibold transition shadow-lg"
              >
                Email senden
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
