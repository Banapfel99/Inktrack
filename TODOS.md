# 📝 Lorcana TCG - Development Roadmap

## 🎯 Kurzfristige Ziele (1-2 Wochen)

### Datenbank & Content
- [ ] Kartendatenbank befüllen
  - [ ] Seed-Skript für erste Karten erstellen
  - [ ] Karten-Import API erstellen
  - [ ] Bilder für Karten organisieren (CDN Setup)
  - [ ] Sets definieren (The First Chapter, Rise of the Floodborn, etc.)

### Kartensuche
- [ ] `/cards` Seite implementieren
  - [ ] Kartenliste mit Pagination
  - [ ] Filter nach Ink, Type, Rarity, Set
  - [ ] Suchfunktion (Name, Text)
  - [ ] Sortierung (Name, Cost, Rarity)
  - [ ] Card Detail Modal/Page

### UI Improvements
- [ ] Loading States überall hinzufügen
- [ ] Error Boundaries implementieren
- [ ] Toast Notifications (z.B. react-hot-toast)
- [ ] Skeleton Loaders für Content

## 🚀 Mittelfristige Ziele (2-4 Wochen)

### Deck Builder
- [ ] `/decks` Seite erstellen
  - [ ] Deck-Liste anzeigen
  - [ ] Neues Deck erstellen
  - [ ] Deck bearbeiten
  - [ ] Deck löschen
  - [ ] Deck exportieren (Text/JSON)
  
- [ ] Deck Editor
  - [ ] Drag & Drop Interface
  - [ ] Karten hinzufügen/entfernen
  - [ ] Mengen-Verwaltung
  - [ ] Deck-Statistiken (Cost Curve, Type Distribution)
  - [ ] Ink-Check
  - [ ] Deck-Validation

### Collection Manager
- [ ] `/collection` Seite erstellen
  - [ ] Sammlungs-Übersicht
  - [ ] Karten hinzufügen (mit Condition, Foil)
  - [ ] Wishlist-Feature
  - [ ] Collection Value Tracker
  - [ ] Missing Cards Liste

### User Profile
- [ ] `/profile` Seite
  - [ ] Profilbild hochladen
  - [ ] Bio bearbeiten
  - [ ] Account-Einstellungen
  - [ ] Passwort ändern
  - [ ] Account löschen

## 🎨 Design & UX (fortlaufend)

- [ ] Dark Mode implementieren
- [ ] Animationen hinzufügen (Framer Motion)
- [ ] Accessibility verbessern (ARIA labels, keyboard navigation)
- [ ] Mobile Navigation optimieren
- [ ] PWA Features (Service Worker, Offline Support)

## 🔧 Technische Verbesserungen

### Performance
- [ ] Image Optimization (Next.js Image)
- [ ] Code Splitting optimieren
- [ ] API Response Caching (Redis?)
- [ ] Database Query Optimization
- [ ] CDN für Static Assets

### Testing
- [ ] Unit Tests (Jest + React Testing Library)
- [ ] Integration Tests (Playwright)
- [ ] E2E Tests für kritische User Flows
- [ ] API Tests

### DevOps
- [ ] CI/CD Pipeline (GitHub Actions)
- [ ] Automated Deployments
- [ ] Database Backups
- [ ] Monitoring (Sentry, Analytics)
- [ ] Performance Monitoring (Vercel Analytics)

## 💰 Monetarisierung (Phase 3)

### Premium Features
- [ ] Subscription Model definieren
- [ ] Stripe Integration
  - [ ] Payment Setup
  - [ ] Subscription Management
  - [ ] Webhook Handling
- [ ] Premium Features
  - [ ] Unlimited Decks (Free: 5, Premium: Unlimited)
  - [ ] Advanced Analytics
  - [ ] Deck Import/Export (JSON, Archidekt, etc.)
  - [ ] Ad-free Experience
  - [ ] Priority Support

### Marketplace
- [ ] Marktplatz-Infrastruktur
  - [ ] Listing-System
  - [ ] Messaging zwischen Usern
  - [ ] Bewertungssystem
  - [ ] Transaction History
- [ ] Payment Processing
  - [ ] Escrow-System
  - [ ] Gebühren-Struktur
  - [ ] Auszahlungen

## 📱 Mobile Apps (Phase 4)

### React Native Setup
- [ ] Project Setup
  - [ ] React Native CLI oder Expo?
  - [ ] Shared Code Structure
  - [ ] API Client (Axios/Fetch)
  - [ ] State Management (Zustand/Redux)

### Features
- [ ] Authentication
- [ ] Deck Builder (optimiert für Touch)
- [ ] Collection Manager
- [ ] Card Scanner (OCR/Camera)
- [ ] Push Notifications
- [ ] Offline Mode

### Distribution
- [ ] App Store (iOS)
  - [ ] Developer Account
  - [ ] App Review Preparation
  - [ ] Screenshots & Metadata
- [ ] Google Play (Android)
  - [ ] Developer Account
  - [ ] Store Listing
  - [ ] Beta Testing

## 🌐 Community Features

- [ ] Social Features
  - [ ] User Profiles (öffentlich/privat)
  - [ ] Follow System
  - [ ] Activity Feed
  - [ ] Deck Sharing & Likes
  - [ ] Comments auf Decks
  
- [ ] Community
  - [ ] Forums/Discussions
  - [ ] Deck Spotlights
  - [ ] Meta-Reports
  - [ ] Tournament Results

## 📊 Analytics & Admin

### User Analytics
- [ ] Dashboard mit KPIs
- [ ] User Activity Tracking
- [ ] Popular Decks/Cards
- [ ] Retention Metrics

### Admin Panel
- [ ] User Management
- [ ] Content Moderation
- [ ] Card Database Management
- [ ] Support Ticket System
- [ ] Analytics Dashboard

## 🔐 Sicherheit & Compliance

- [ ] DSGVO Compliance
  - [ ] Cookie Banner
  - [ ] Datenschutzerklärung
  - [ ] Data Export Feature
  - [ ] Right to be Forgotten
  
- [ ] Security
  - [ ] Rate Limiting
  - [ ] CSRF Protection
  - [ ] SQL Injection Prevention
  - [ ] XSS Protection
  - [ ] Security Headers

## 📚 Dokumentation

- [ ] API Dokumentation (Swagger/OpenAPI)
- [ ] Component Storybook
- [ ] User Guide/Help Center
- [ ] Developer Documentation
- [ ] Contribution Guidelines

## 🎯 Nice-to-Have Features

- [ ] AI Deck Builder (KI-gestützte Deck-Vorschläge)
- [ ] Deck Simulator (Mulligan, Draw Simulation)
- [ ] Tournament Manager
- [ ] Trade Tracker
- [ ] Price Tracker Integration
- [ ] Deck Comparison Tool
- [ ] Meta Game Analyzer
- [ ] Proxy Generator (für Testzwecke)
- [ ] Multi-Language Support (EN, DE, FR, ES)

## 🐛 Known Issues / Tech Debt

- [ ] TypeScript Errors beheben (strict mode aktivieren)
- [ ] ESLint Warnings beheben
- [ ] NextAuth Type-Safety verbessern
- [ ] Error Handling standardisieren
- [ ] API Response Types definieren
- [ ] Consistent naming conventions

## 📅 Release Timeline (geschätzt)

- **v0.2 (Alpha 2)** - 2 Wochen
  - Kartensuche funktional
  - Erste Karten in DB
  
- **v0.5 (Beta 1)** - 1 Monat
  - Deck Builder funktional
  - Collection Manager basics
  
- **v1.0 (MVP)** - 2-3 Monate
  - Alle Core Features
  - Stable & Tested
  - Ready for Public
  
- **v2.0 (Premium)** - 4-6 Monate
  - Monetarisierung
  - Premium Features
  - Marketplace Beta
  
- **v3.0 (Mobile)** - 6-12 Monate
  - iOS & Android Apps
  - Full Feature Parity

---

**Hinweis:** Diese Roadmap ist ein lebendiges Dokument und wird regelmäßig aktualisiert.

**Zuletzt aktualisiert:** 17. Oktober 2025
