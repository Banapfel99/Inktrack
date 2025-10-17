"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-9xl mb-8"
        >
          🃏
        </motion.div>
        
        <h1 className="text-6xl font-bold text-lorcana-primary mb-4">404</h1>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Seite nicht gefunden</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          Diese Karte existiert nicht in deinem Deck. Kehre zur Startseite zurück!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-lorcana-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-lorcana-secondary transition transform hover:scale-105"
          >
            🏠 Zur Startseite
          </Link>
          <Link
            href="/cards"
            className="bg-white text-lorcana-primary border-2 border-lorcana-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition transform hover:scale-105"
          >
            🃏 Karten durchsuchen
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
