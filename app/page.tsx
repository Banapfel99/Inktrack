"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();
  const features = [
    {
      icon: "🃏",
      title: "Vollständige Kartendatenbank",
      description: "Durchsuche alle offiziellen Lorcana-Karten mit erweiterten Filtern und Details",
      color: "from-blue-500 to-purple-500",
    },
    {
      icon: "⚔️",
      title: "Deck Builder",
      description: "Erstelle und optimiere deine Decks mit unserem intuitiven Deck-Builder Tool",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: "📚",
      title: "Sammlungsverwaltung",
      description: "Tracke deine Kartensammlung, verwalte Raritäten und behalte den Überblick",
      color: "from-pink-500 to-red-500",
    },
    {
      icon: "📥",
      title: "Deck Import",
      description: "Importiere Decks aus Text oder anderen Plattformen mit einem Klick",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: "📊",
      title: "Statistiken & Analytics",
      description: "Analysiere deine Decks mit detaillierten Statistiken und Kurven",
      color: "from-orange-500 to-yellow-500",
    },
    {
      icon: "🌟",
      title: "Community Features",
      description: "Teile deine Decks, entdecke Meta-Decks und tausche dich mit anderen aus",
      color: "from-yellow-500 to-green-500",
    },
  ];

  const stats = [
    { value: "1000+", label: "Lorcana Karten", icon: "🎴" },
    { value: "500+", label: "Aktive Spieler", icon: "👥" },
    { value: "2000+", label: "Erstelle Decks", icon: "📦" },
    { value: "24/7", label: "Verfügbar", icon: "⚡" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Gradient Animation */}
      <section className="relative bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 text-white py-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-6xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              🃏 Lorcana TCG Manager
            </motion.h1>
            <motion.p
              className="text-2xl md:text-3xl mb-4 text-gray-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Die ultimative Platform für Disney Lorcana Spieler
            </motion.p>
            <motion.p
              className="text-xl md:text-2xl mb-12 text-gray-200 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Verwalte deine Sammlung • Baue mächtige Decks • Dominiere das Spiel
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link
                href="/auth/signin"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-2xl"
              >
                <span className="flex items-center justify-center gap-2">
                  Kostenlos starten
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </Link>
              <Link
                href="/cards"
                className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-900 transition-all transform hover:scale-105"
              >
                Karten durchsuchen
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 border border-white border-opacity-20"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Alles was du brauchst
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Eine All-in-One Lösung für dein Lorcana-Erlebnis
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="group bg-slate-800/90 backdrop-blur-md border border-slate-700/50 rounded-2xl p-8 shadow-xl hover:shadow-2xl hover:border-blue-500/50 transition-all"
              >
                <motion.div
                  className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform shadow-lg`}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-400 transition">
                  {feature.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Wave */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 via-blue-900/50 to-purple-900/50"></div>
        
        {/* Animated Wave Background */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 80%, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white">Bereit zu starten?</h2>
            <p className="text-2xl mb-8 text-slate-200 max-w-2xl mx-auto">
              Schließe dich tausenden Spielern an und bringe dein Lorcana-Spiel auf das nächste
              Level!
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/auth/signin"
                className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-5 rounded-xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-2xl"
              >
                🚀 Jetzt kostenlos registrieren
              </Link>
            </motion.div>
            <p className="mt-6 text-sm text-slate-300">
              Keine Kreditkarte erforderlich • Sofortiger Zugang • Kostenlos für immer
            </p>
          </motion.div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Warum Lorcana TCG Manager?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "🎯 Einfach zu bedienen",
                text: "Intuitive Benutzeroberfläche, die sowohl Anfänger als auch Profis lieben",
              },
              {
                title: "⚡ Blitzschnell",
                text: "Optimierte Performance für schnelles Durchsuchen und Deck-Building",
              },
              {
                title: "🔒 Sicher & Zuverlässig",
                text: "Deine Daten sind sicher mit modernster Verschlüsselung geschützt",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50"
              >
                <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
                <p className="text-slate-300">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
