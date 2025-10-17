"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  const toggleDropdown = (menu: string) => {
    setDropdownOpen(dropdownOpen === menu ? null : menu);
  };

  return (
    <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white shadow-2xl border-b border-blue-700/30 backdrop-blur-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent hover:scale-105 transition-transform">
            ✨ Lorcana TCG
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Main Links */}
            <Link href="/cards" className="px-4 py-2 rounded-lg hover:bg-white/10 transition font-medium">
              🃏 Karten
            </Link>
            
            {session && (
              <>
                {/* Tools Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown("tools")}
                    className="px-4 py-2 rounded-lg hover:bg-white/10 transition font-medium flex items-center gap-1"
                  >
                    🛠️ Tools
                    <svg className={`w-4 h-4 transition-transform ${dropdownOpen === "tools" ? "rotate-180" : ""}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  {dropdownOpen === "tools" && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/50 py-2 z-50">
                      <Link href="/lore-tracker" className="block px-4 py-2.5 hover:bg-white/10 transition">
                        📈 Lore Tracker
                      </Link>
                      <Link href="/probability-calc" className="block px-4 py-2.5 hover:bg-white/10 transition">
                        � Wahrscheinlichkeit
                      </Link>
                      <Link href="/deck-import" className="block px-4 py-2.5 hover:bg-white/10 transition">
                        📥 Deck Import
                      </Link>
                    </div>
                  )}
                </div>

                {/* Collection Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown("collection")}
                    className="px-4 py-2 rounded-lg hover:bg-white/10 transition font-medium flex items-center gap-1"
                  >
                    � Sammlung
                    <svg className={`w-4 h-4 transition-transform ${dropdownOpen === "collection" ? "rotate-180" : ""}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  {dropdownOpen === "collection" && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/50 py-2 z-50">
                      <Link href="/collection" className="block px-4 py-2.5 hover:bg-white/10 transition">
                        �️ Meine Karten
                      </Link>
                      <Link href="/decks" className="block px-4 py-2.5 hover:bg-white/10 transition">
                        ⚔️ Meine Decks
                      </Link>
                    </div>
                  )}
                </div>

                {/* Community Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => toggleDropdown("community")}
                    className="px-4 py-2 rounded-lg hover:bg-white/10 transition font-medium flex items-center gap-1"
                  >
                    👥 Community
                    <svg className={`w-4 h-4 transition-transform ${dropdownOpen === "community" ? "rotate-180" : ""}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                  {dropdownOpen === "community" && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/50 py-2 z-50">
                      <Link href="/guides" className="block px-4 py-2.5 hover:bg-white/10 transition">
                        � Guides
                      </Link>
                      <Link href="/meta" className="block px-4 py-2.5 hover:bg-white/10 transition">
                        📊 Meta
                      </Link>
                      <Link href="/faq" className="block px-4 py-2.5 hover:bg-white/10 transition">
                        ❓ FAQ
                      </Link>
                    </div>
                  )}
                </div>
              </>
            )}

            {!session && (
              <>
                <Link href="/guides" className="px-4 py-2 rounded-lg hover:bg-white/10 transition font-medium">
                  � Guides
                </Link>
                <Link href="/faq" className="px-4 py-2 rounded-lg hover:bg-white/10 transition font-medium">
                  ❓ FAQ
                </Link>
              </>
            )}

            {/* User Section */}
            {session ? (
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-white/20">
                <Link href="/dashboard" className="px-4 py-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 transition font-medium border border-blue-500/30">
                  Dashboard
                </Link>
                <div className="flex items-center gap-2">
                  {session.user?.image && (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-9 h-9 rounded-full border-2 border-blue-400/50"
                    />
                  )}
                  <span className="text-sm font-medium">{session.user?.name}</span>
                </div>
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 transition font-medium border border-red-500/30"
                >
                  Abmelden
                </button>
              </div>
            ) : (
              <Link
                href="/auth/signin"
                className="ml-4 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 font-semibold transition shadow-lg"
              >
                Anmelden
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-white/20 space-y-2">
            <Link href="/cards" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
              🃏 Karten
            </Link>
            {session && (
              <>
                <Link href="/dashboard" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  Dashboard
                </Link>
                <Link href="/guides" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  📖 Guides
                </Link>
                <Link href="/meta" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  📊 Meta
                </Link>
                <Link href="/lore-tracker" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  � Lore Tracker
                </Link>
                <Link href="/probability-calc" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  🎲 Wahrscheinlichkeit
                </Link>
                <Link href="/deck-import" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  📥 Deck Import
                </Link>
                <Link href="/decks" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  ⚔️ Decks
                </Link>
                <Link href="/collection" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  📚 Sammlung
                </Link>
                <Link href="/faq" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  ❓ FAQ
                </Link>
                <button
                  onClick={() => signOut()}
                  className="w-full text-left px-4 py-2 rounded-lg bg-red-600/20 hover:bg-red-600/30 transition"
                >
                  Abmelden
                </button>
              </>
            )}
            {!session && (
              <>
                <Link href="/guides" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  📖 Guides
                </Link>
                <Link href="/faq" className="block px-4 py-2 rounded-lg hover:bg-white/10 transition">
                  ❓ FAQ
                </Link>
                <Link
                  href="/auth/signin"
                  className="block px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-center font-semibold"
                >
                  Anmelden
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
