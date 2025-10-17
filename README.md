# 🃏 Lorcana TCG Web Application

Eine moderne Full-Stack-Webanwendung für Disney Lorcana Trading Card Game, gebaut mit Next.js 14, TypeScript, PostgreSQL und NextAuth.js.

## 🚀 Features

- ✅ **Benutzer-Authentifizierung**
  - Google OAuth Login
  - E-Mail/Passwort Registrierung
  - Sichere Session-Verwaltung mit NextAuth.js

- 🃏 **Vollständige Karten-Datenbank** ✨ NEU
  - Integration mit Lorcana API (1000+ Karten)
  - Erweiterte Filter (Ink, Type, Rarity, Set)
  - Echtzeit-Suche nach Namen und Text
  - Detaillierte Kartenansicht mit allen Stats
  - Responsive Card-Grid mit Animationen
  - Automatisches Caching für Performance

- � **Deck Import System** ✨ NEU
  - Import von Decks aus Textformat
  - Unterstützt mehrere Formate
  - Live-Vorschau während der Eingabe
  - Automatische Deck-Validierung (60 Karten)
  - Schöne Split-View UI
  
- �📚 **Deck Builder** (in Entwicklung)
  - Erstelle und verwalte deine Lorcana-Decks
  - Teile Decks mit der Community
  
- 🎴 **Sammlungsverwaltung** (in Entwicklung)
  - Tracke deine Kartensammlung
  - Verwalte Raritäten und Zustand
  - Foil/Non-Foil Tracking

- ✨ **Moderne UI mit Animationen**
  - Framer Motion Animationen
  - Smooth Scroll-Effekte
  - Hover-Animationen
  - Responsive Design

## 🛠️ Tech Stack

### Frontend
- **Next.js 14+** - React Framework mit App Router
- **TypeScript** - Type-safe Development
- **Tailwind CSS** - Modernes Utility-First CSS
- **React** - UI Library

### Backend
- **Next.js API Routes** - Serverless API
- **Prisma ORM** - Type-safe Database ORM
- **PostgreSQL** - Relationale Datenbank
- **NextAuth.js** - Authentication Library

### Deployment
- **Vercel** - Empfohlen für Frontend & API
- **Railway/Supabase** - PostgreSQL Hosting

## 📋 Voraussetzungen

- Node.js 18+ 
- npm oder yarn
- PostgreSQL Datenbank

## 🔧 Installation & Setup

### 1. Repository klonen

```bash
git clone <repository-url>
cd Lorcana_webui
```

### 2. Dependencies installieren

```bash
npm install
```

### 3. Umgebungsvariablen konfigurieren

Erstelle eine `.env.local` Datei im Root-Verzeichnis:

```bash
cp .env.example .env.local
```

Fülle die folgenden Werte aus:

```env
# Database
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/lorcana_db?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="dein-secret-hier" # Generiere mit: openssl rand -base64 32

# Google OAuth (Optional für Google Login)
GOOGLE_CLIENT_ID="deine-google-client-id"
GOOGLE_CLIENT_SECRET="dein-google-client-secret"
```

### 4. Google OAuth Setup (Optional)

1. Gehe zu [Google Cloud Console](https://console.cloud.google.com/)
2. Erstelle ein neues Projekt
3. Aktiviere die Google+ API
4. Erstelle OAuth 2.0 Credentials
5. Füge Authorized redirect URIs hinzu:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://deine-domain.com/api/auth/callback/google` (für Production)
6. Kopiere Client ID und Secret in `.env.local`

### 5. Datenbank Setup

#### Lokale PostgreSQL

```bash
# PostgreSQL installieren (macOS)
brew install postgresql@15
brew services start postgresql@15

# Datenbank erstellen
createdb lorcana_db
```

#### Oder verwende einen Cloud-Service

- [Supabase](https://supabase.com/) - Kostenloser Tier verfügbar
- [Railway](https://railway.app/) - Einfaches PostgreSQL Hosting
- [Neon](https://neon.tech/) - Serverless PostgreSQL

### 6. Prisma Migrations ausführen

```bash
# Prisma Client generieren
npm run prisma:generate

# Datenbank-Schema erstellen
npm run prisma:migrate

# Prisma Studio öffnen (optional)
npm run prisma:studio
```

### 7. Development Server starten

```bash
npm run dev
```

Die Anwendung läuft nun auf [http://localhost:3000](http://localhost:3000)

## 📁 Projekt-Struktur

```
Lorcana_webui/
├── app/                      # Next.js App Router
│   ├── api/                  # API Routes
│   │   └── auth/            # Authentication Endpoints
│   ├── auth/                # Auth Pages (Login/Register)
│   ├── dashboard/           # User Dashboard
│   ├── layout.tsx           # Root Layout
│   ├── page.tsx             # Homepage
│   ├── providers.tsx        # Context Providers
│   └── globals.css          # Global Styles
├── components/              # React Components
│   ├── Header.tsx           # Navigation Header
│   └── Footer.tsx           # Footer Component
├── lib/                     # Utility Libraries
│   ├── auth.ts              # NextAuth Configuration
│   └── prisma.ts            # Prisma Client
├── prisma/                  # Prisma ORM
│   └── schema.prisma        # Database Schema
├── public/                  # Static Assets
├── .env.example             # Environment Template
├── .gitignore              # Git Ignore Rules
├── next.config.mjs         # Next.js Configuration
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind Configuration
└── tsconfig.json           # TypeScript Configuration
```

## 🗄️ Datenbank-Schema

### Hauptmodelle

- **User** - Benutzerkonten
- **Account** - OAuth Provider Accounts
- **Session** - User Sessions
- **Card** - Lorcana Karten
- **Deck** - Benutzer-Decks
- **Collection** - Benutzer-Sammlungen

Siehe `prisma/schema.prisma` für Details.

## 🚀 Deployment

### Vercel (Empfohlen)

1. Pushe Code zu GitHub
2. Importiere Projekt in [Vercel](https://vercel.com)
3. Füge Umgebungsvariablen hinzu
4. Deploy!

```bash
# Oder mit Vercel CLI
npm i -g vercel
vercel
```

### Environment Variables für Production

Stelle sicher, dass du diese Variables in Vercel setzt:
- `DATABASE_URL`
- `NEXTAUTH_URL` (z.B. `https://deine-domain.vercel.app`)
- `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

## 🔐 Sicherheit

- Passwörter werden mit bcrypt gehasht
- CSRF-Schutz durch NextAuth.js
- Sichere Session-Verwaltung
- Environment Variables für sensible Daten

## 🎨 Customization

### Farben anpassen

Bearbeite `tailwind.config.ts`:

```typescript
colors: {
  lorcana: {
    primary: "#1e3a8a",    // Hauptfarbe
    secondary: "#3b82f6",  // Sekundärfarbe
    accent: "#fbbf24",     // Akzentfarbe
    dark: "#1f2937",       // Dunkler Ton
  },
}
```

## 📱 Zukünftige Features

- [ ] Mobile Apps (React Native)
- [ ] Erweiterte Deck-Analytics
- [ ] Trading/Marketplace
- [ ] Tournament Management
- [ ] Premium Features
- [ ] Push Notifications
- [ ] Offline-Support

## 🤝 Contributing

Contributions sind willkommen! Bitte erstelle einen Pull Request.

## 📄 Lizenz

Dieses Projekt ist privat. Alle Rechte vorbehalten.

**Hinweis:** Disney Lorcana ist ein Warenzeichen von Disney. Diese Anwendung ist nicht offiziell von Disney lizenziert oder endorsed.

## 🆘 Support

Bei Fragen oder Problemen, erstelle ein Issue im Repository.

## 🙏 Credits

Entwickelt mit ❤️ für die Lorcana Community

---

**Status:** 🟢 In aktiver Entwicklung

**Version:** 0.1.0 (Alpha)
