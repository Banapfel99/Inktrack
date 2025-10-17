'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SystemStats {
  totalUsers: number;
  activeUsers24h: number;
  totalDecks: number;
  totalCards: number;
  totalGuides: number;
  totalCollections: number;
}

interface PerformanceMetrics {
  averageLoadTime: number;
  totalPageViews: number;
  bounceRate: number;
  avgSessionDuration: string;
}

interface PopularPages {
  path: string;
  views: number;
  avgTime: string;
}

interface RecentActivity {
  user: string;
  action: string;
  timestamp: string;
  details: string;
}

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h');

  // Mock Admin Data
  const systemStats: SystemStats = {
    totalUsers: 1247,
    activeUsers24h: 342,
    totalDecks: 5621,
    totalCards: 12847,
    totalGuides: 28,
    totalCollections: 1089,
  };

  const performanceMetrics: PerformanceMetrics = {
    averageLoadTime: 1.24,
    totalPageViews: 45623,
    bounceRate: 34.5,
    avgSessionDuration: '4m 32s',
  };

  const popularPages: PopularPages[] = [
    { path: '/cards', views: 12456, avgTime: '3m 15s' },
    { path: '/', views: 8932, avgTime: '1m 42s' },
    { path: '/guides', views: 5234, avgTime: '5m 28s' },
    { path: '/meta', views: 4123, avgTime: '4m 11s' },
    { path: '/dashboard', views: 3876, avgTime: '2m 55s' },
  ];

  const recentActivity: RecentActivity[] = [
    { user: 'user@example.com', action: 'Deck erstellt', timestamp: 'vor 2 Min', details: 'Steel/Sapphire Control' },
    { user: 'player@test.com', action: 'Registriert', timestamp: 'vor 5 Min', details: 'Neuer Account' },
    { user: 'admin@lorcana.com', action: 'Guide bearbeitet', timestamp: 'vor 12 Min', details: 'Beginner Guide' },
    { user: 'pro@gamer.com', action: 'Sammlung aktualisiert', timestamp: 'vor 18 Min', details: '+15 Karten' },
    { user: 'test@user.de', action: 'Deck importiert', timestamp: 'vor 23 Min', details: 'Ruby Aggro' },
  ];

  const serverHealth = {
    cpu: 45.2,
    memory: 62.8,
    disk: 38.5,
    uptime: '15d 7h 32m',
  };

  useEffect(() => {
    if (status === 'loading') return;
    
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/admin');
    } else {
      // In production: Check if user is admin
      // if (!session?.user?.isAdmin) router.push('/dashboard');
      setLoading(false);
    }
  }, [status, router]);

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="text-6xl mb-4"
          >
            ⚡
          </motion.div>
          <p className="text-white text-xl">Lade Admin Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-red-600 to-orange-600 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-bold text-white mb-2">
                🛡️ Admin Dashboard
              </h1>
              <p className="text-xl text-red-100">
                System-Überwachung & Statistiken
              </p>
            </div>
            <div className="flex gap-2">
              {(['24h', '7d', '30d'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    timeRange === range
                      ? 'bg-white text-red-600'
                      : 'bg-red-700/50 text-white hover:bg-red-700'
                  }`}
                >
                  {range === '24h' ? '24 Stunden' : range === '7d' ? '7 Tage' : '30 Tage'}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: 'Gesamt Nutzer', value: systemStats.totalUsers, icon: '👥', color: 'from-blue-500 to-cyan-500' },
            { label: 'Aktive (24h)', value: systemStats.activeUsers24h, icon: '🟢', color: 'from-green-500 to-emerald-500' },
            { label: 'Decks', value: systemStats.totalDecks, icon: '🎴', color: 'from-purple-500 to-pink-500' },
            { label: 'Karten', value: systemStats.totalCards, icon: '🃏', color: 'from-orange-500 to-red-500' },
            { label: 'Guides', value: systemStats.totalGuides, icon: '📖', color: 'from-yellow-500 to-orange-500' },
            { label: 'Sammlungen', value: systemStats.totalCollections, icon: '🗂️', color: 'from-indigo-500 to-purple-500' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-6 border-2 border-slate-700/50"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                {stat.value.toLocaleString()}
              </div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Performance Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-6 border-2 border-slate-700/50"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                ⚡ Performance Metriken
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400">Ø Ladezeit</span>
                    <span className="text-2xl font-bold text-green-400">{performanceMetrics.averageLoadTime}s</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400">Bounce Rate</span>
                    <span className="text-2xl font-bold text-yellow-400">{performanceMetrics.bounceRate}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400">Page Views</span>
                    <span className="text-2xl font-bold text-blue-400">{performanceMetrics.totalPageViews.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400">Ø Session</span>
                    <span className="text-2xl font-bold text-purple-400">{performanceMetrics.avgSessionDuration}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Popular Pages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-6 border-2 border-slate-700/50"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                📊 Beliebteste Seiten
              </h2>
              <div className="space-y-3">
                {popularPages.map((page, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <span className="text-2xl font-bold text-slate-500">#{index + 1}</span>
                      <div>
                        <div className="text-white font-medium">{page.path}</div>
                        <div className="text-sm text-slate-400">Ø {page.avgTime}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-400">
                        {page.views.toLocaleString()}
                      </div>
                      <div className="text-xs text-slate-400">Views</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-6 border-2 border-slate-700/50"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                🔔 Letzte Aktivitäten
              </h2>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    className="flex items-start gap-4 p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                      {activity.user.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white font-medium">{activity.action}</span>
                        <span className="text-xs text-slate-400">{activity.timestamp}</span>
                      </div>
                      <div className="text-sm text-slate-400">{activity.user}</div>
                      <div className="text-sm text-slate-500">{activity.details}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Server Health */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-6 border-2 border-slate-700/50"
            >
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                💻 Server Status
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-300">CPU</span>
                    <span className="text-lg font-bold text-green-400">{serverHealth.cpu}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all"
                      style={{ width: `${serverHealth.cpu}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-300">Memory</span>
                    <span className="text-lg font-bold text-yellow-400">{serverHealth.memory}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 h-3 rounded-full transition-all"
                      style={{ width: `${serverHealth.memory}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-300">Disk</span>
                    <span className="text-lg font-bold text-blue-400">{serverHealth.disk}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all"
                      style={{ width: `${serverHealth.disk}%` }}
                    ></div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-700">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Uptime</span>
                    <span className="text-white font-medium">{serverHealth.uptime}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-slate-400">Status</span>
                    <span className="flex items-center gap-2 text-green-400 font-medium">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      Online
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-800/90 backdrop-blur-sm rounded-xl p-6 border-2 border-slate-700/50"
            >
              <h2 className="text-2xl font-bold text-white mb-6">⚡ Schnellaktionen</h2>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white p-4 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  📊 Export Statistiken
                </button>
                <button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 text-white p-4 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  🔄 Cache leeren
                </button>
                <button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-500 hover:to-orange-600 text-white p-4 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  📧 Benachrichtigungen
                </button>
                <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white p-4 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  🔐 Sicherheitslog
                </button>
              </div>
            </motion.div>

            {/* System Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-xl p-6 border-2 border-purple-500/30"
            >
              <h2 className="text-xl font-bold text-white mb-4">ℹ️ System Info</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-300">Version</span>
                  <span className="text-white font-medium">v1.0.2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Next.js</span>
                  <span className="text-white font-medium">14.2.33</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Database</span>
                  <span className="text-white font-medium">PostgreSQL 15</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Node.js</span>
                  <span className="text-white font-medium">v20.x</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
