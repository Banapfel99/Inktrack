"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface NavItem {
  name: string;
  href: string;
  icon: string;
  authRequired?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
  authRequired?: boolean;
}

export default function Sidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(true);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const navGroups: NavGroup[] = [
    {
      title: "Hauptmenü",
      items: [
        { name: "Home", href: "/", icon: "🏠" },
        { name: "Karten", href: "/cards", icon: "🃏" },
        { name: "Dashboard", href: "/dashboard", icon: "📊", authRequired: true },
      ],
    },
    {
      title: "Tools",
      authRequired: true,
      items: [
        { name: "Lore Tracker", href: "/lore-tracker", icon: "📈", authRequired: true },
        { name: "Wahrscheinlichkeit", href: "/probability-calc", icon: "🎲", authRequired: true },
        { name: "Deck Import", href: "/deck-import", icon: "📥", authRequired: true },
      ],
    },
    {
      title: "Sammlung",
      authRequired: true,
      items: [
        { name: "Meine Karten", href: "/collection", icon: "🗂️", authRequired: true },
        { name: "Meine Decks", href: "/decks", icon: "⚔️", authRequired: true },
      ],
    },
    {
      title: "Community",
      items: [
        { name: "Guides", href: "/guides", icon: "📖" },
        { name: "Meta", href: "/meta", icon: "📊", authRequired: true },
        { name: "FAQ", href: "/faq", icon: "❓" },
      ],
    },
    {
      title: "Admin",
      authRequired: true,
      items: [
        { name: "Admin Panel", href: "/admin", icon: "🛡️", authRequired: true },
      ],
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isExpanded ? 280 : 80 }}
        className="fixed left-0 top-0 h-screen bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 border-r border-blue-700/30 shadow-2xl z-50 flex flex-col"
      >
        {/* Logo & Toggle */}
        <div className="p-4 border-b border-blue-700/30">
          <div className="flex items-center justify-between">
            <AnimatePresence mode="wait">
              {isExpanded ? (
                <motion.div
                  key="expanded"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-2xl">✨</span>
                  <span className="text-xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Lorcana
                  </span>
                </motion.div>
              ) : (
                <motion.span
                  key="collapsed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-2xl"
                >
                  ✨
                </motion.span>
              )}
            </AnimatePresence>
            
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 hover:bg-white/10 rounded-lg transition text-white"
              title={isExpanded ? "Sidebar einklappen" : "Sidebar ausklappen"}
            >
              <svg
                className={`w-5 h-5 transition-transform ${isExpanded ? "" : "rotate-180"}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
          {navGroups.map((group, groupIdx) => {
            // Skip auth-required groups if not logged in
            if (group.authRequired && !session) return null;

            return (
              <div key={groupIdx}>
                {isExpanded && (
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 px-2">
                    {group.title}
                  </h3>
                )}
                <div className="space-y-1">
                  {group.items.map((item, itemIdx) => {
                    // Skip auth-required items if not logged in
                    if (item.authRequired && !session) return null;

                    const active = isActive(item.href);
                    const hovered = hoveredItem === `${groupIdx}-${itemIdx}`;

                    return (
                      <Link
                        key={itemIdx}
                        href={item.href}
                        onMouseEnter={() => setHoveredItem(`${groupIdx}-${itemIdx}`)}
                        onMouseLeave={() => setHoveredItem(null)}
                        className={`
                          flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all relative
                          ${active 
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" 
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                          }
                        `}
                      >
                        <span className="text-xl flex-shrink-0">{item.icon}</span>
                        <AnimatePresence mode="wait">
                          {isExpanded && (
                            <motion.span
                              initial={{ opacity: 0, width: 0 }}
                              animate={{ opacity: 1, width: "auto" }}
                              exit={{ opacity: 0, width: 0 }}
                              className="font-medium whitespace-nowrap overflow-hidden"
                            >
                              {item.name}
                            </motion.span>
                          )}
                        </AnimatePresence>

                        {/* Hover Tooltip for collapsed state */}
                        {!isExpanded && hovered && (
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="absolute left-full ml-2 px-3 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg shadow-xl border border-blue-700/30 whitespace-nowrap z-50"
                          >
                            {item.name}
                          </motion.div>
                        )}

                        {active && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full"
                          />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-blue-700/30">
          {session ? (
            <div className="space-y-2">
              <div className={`flex items-center gap-3 ${!isExpanded && "justify-center"}`}>
                {session.user?.image && (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "User"}
                    className="w-10 h-10 rounded-full border-2 border-blue-400/50 flex-shrink-0"
                  />
                )}
                <AnimatePresence mode="wait">
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 min-w-0"
                    >
                      <p className="text-sm font-medium text-white truncate">
                        {session.user?.name}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {session.user?.email}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button
                onClick={() => signOut()}
                className={`
                  w-full flex items-center gap-2 px-3 py-2 rounded-lg 
                  bg-red-600/20 hover:bg-red-600/30 text-red-400 hover:text-red-300 
                  transition border border-red-500/30
                  ${!isExpanded && "justify-center"}
                `}
                title="Abmelden"
              >
                <span className="text-lg">🚪</span>
                <AnimatePresence mode="wait">
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium"
                    >
                      Abmelden
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          ) : (
            <Link
              href="/auth/signin"
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-lg 
                bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 
                text-white font-semibold transition shadow-lg
                ${!isExpanded && "justify-center"}
              `}
            >
              <span className="text-lg">🔐</span>
              <AnimatePresence mode="wait">
                {isExpanded && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    Anmelden
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          )}
        </div>
      </motion.aside>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="fixed bottom-4 left-4 z-40 lg:hidden bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </>
  );
}
