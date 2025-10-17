# 🎮 Lorcana TCG Web-App - Feature-Übersicht

## ✅ Vollständig implementierte Features

### 1. 📊 **Lore Tracker** (`/lore-tracker`)
Vollständiges Spiel-Tracking-System für Live-Spiele.

**Features:**
- ⚡ **Live-Lore-Tracking** mit separaten Zählern für Spieler & Gegner
- 🎲 **Spiel-Setup:**
  - Eigener Deck-Name
  - Gegner-Name (optional)
  - Gegner-Deck-Farben (1-2 Farben auswählbar)
  - Wer startet (1. oder 2. Spieler)
  - Notizen zum Spiel
- 📈 **Interaktive Zähler:**
  - +1, +2 Buttons
  - -1 Button für Korrekturen
  - Reset-Funktion
  - Progress-Bars bis 20 Lore
  - Farbcodierung (Grün/Rot)
- 🏆 **Spiel-Ende:**
  - Win/Loss/Draw Tracking
  - Automatische Historie
- 📜 **Spiel-Historie:**
  - Liste aller gespielten Spiele
  - Gegner-Info, Deck-Farben, Ergebnis
  - Zeitstempel und Notizen
- 👥 **Live-Sync (Coming Soon):**
  - Einladungs-Code für Gegner
  - Beide Spieler tracken gemeinsam

**Design:**
- Grüner Gradient für Player
- Roter Gradient für Opponent
- Modal für Spiel-Setup
- Responsive für Mobile/Tablet

---

### 2. 🎲 **Wahrscheinlichkeits-Rechner** (`/probability-calc`)
Mathematisch präziser Kalkulator für Draw-Probabilities.

**Features:**
- 📊 **Hypergeometrische Verteilung:**
  - Exakte Berechnungen
  - Kein Approximation
- ⚙️ **Deck-Einstellungen:**
  - Deck-Größe (Standard 60)
  - Starthand-Größe (Standard 7)
  - Aktuelle Zugnummer
  - Zusätzlich gezogene Karten
  - 1. vs 2. Spieler (beeinflusst Draw)
- 🎯 **Ziel-Karten:**
  - Mehrere Karten gleichzeitig
  - Name + Anzahl im Deck
  - Dynamisch hinzufügen/entfernen
- 📈 **Wahrscheinlichkeiten:**
  - **Mindestens 1x:** Chance mindestens 1 Kopie zu ziehen
  - **Genau Nx:** Für jede mögliche Anzahl
  - **Alle Kopien:** Chance alle Kopien zu ziehen
  - **Detaillierte Verteilung:** Visual Progress-Bars
- 🔥 **Combo-Wahrscheinlichkeit:**
  - Kombinierte Wahrscheinlichkeit ALLE Karten zu haben
  - Wichtig für Combos (z.B. "Karte A + Karte B")
- ℹ️ **Info-Box:**
  - Gesamt gezogene Karten
  - Verbleibende Karten im Deck
  - Erklärung der Methodik

**Berechnung berücksichtigt:**
- ✅ Starthand-Größe
- ✅ Spieler-Position (1. Spieler keine extra Karte in Zug 1)
- ✅ Zugnummer (automatisches Card-Draw)
- ✅ Extra Draws (durch Karten-Effekte)
- ✅ Deck-Größe
- ✅ Anzahl Kopien im Deck

**Design:**
- Purple/Indigo Gradient
- Sidebar für Einstellungen
- Main-Panel für Ergebnisse
- Farbcodierte Wahrscheinlichkeiten

---

### 3. ⚔️ **Deck-Management** (`/decks`)
Vollständiges Deck-Verwaltungssystem.

**Features:**
- 📋 **Deck-Liste:**
  - Name, Ink-Farben, Format
  - Winrate mit Visual Progress-Bar
  - Win/Loss-Statistiken
  - Zuletzt gespielt
  - Notizen
- ⭐ **Favoriten-System:**
  - Toggle-Star auf jedem Deck
  - Filter "Nur Favoriten"
- 📊 **Statistiken:**
  - Gesamt Decks
  - Favoriten-Anzahl
  - Total Wins/Losses
- 🔍 **Filter & Sort:**
  - **Filter:** Alle / Favoriten
  - **Sort:** Name / Winrate / Zuletzt gespielt
- ⚡ **Quick Actions:**
  - Deck importieren
  - Neues Deck erstellen
- 🎴 **Deck-Cards:**
  - Hover-Effekte
  - Ink-Color-Badges
  - Format-Badge
  - Action-Buttons (Ansehen/Bearbeiten/Löschen)

**Mock-Daten:**
- Steel/Sapphire Control (12-5, Favorit)
- Ruby Aggro (8-6)
- Emerald Ramp (5-3, Favorit)

---

### 4. 🃏 **Karten-Datenbank** (`/cards`)
Professionelle Kartendatenbank mit umfassenden Filtern für ALLE Kartenattribute.

**Features:**
- 🔍 **Erweiterte Suche:**
  - **Volltextsuche:** Name, Version, Text, Flavor-Text, Artist
  - Echtzeit-Filterung
  - Case-insensitive
- 📊 **Basis-Filter:**
  - **Ink-Farbe:** 6 Farben (dynamisch aus API)
  - **Karten-Typ:** Character/Action/Item/Location (dynamisch)
  - **Seltenheit:** Common → Enchanted (alle 6 Stufen)
  - **Set:** Alle verfügbaren Sets (dynamisch, sortiert)
  - **Classification:** Alle Charakter-Typen (Princess, Hero, etc.)
  - **Artist:** Alle Künstler (dynamisch, sortiert, erste 50)
- ⚡ **Erweiterte Filter (Toggle-Panel):**
  - **Range-Filter mit Dual-Sliders:**
    - Ink Cost: 0-20
    - Strength: 0-20
    - Willpower: 0-20
    - Lore: 0-10
    - Live-Anzeige der Min/Max-Werte
  - **Boolean-Filter:**
    - Nur Inkwell-Karten
    - Nur Karten mit Abilities
- 🎯 **Sortierung:**
  - Name (A-Z)
  - Kosten (aufsteigend)
  - Stärke (absteigend)
  - Willenskraft (absteigend)
  - Lore (absteigend)
  - Seltenheit (Hierarchie)
  - Set + Nummer
- 🎴 **Karten-Grid:**
  - Responsive: 2-5 Spalten
  - Hochauflösende Bilder (mit Fallback)
  - Statistiken mit Icons (💎⚔️🛡️📖)
  - Inkwell-Badge
  - Farbcodierter Hintergrund nach Ink
  - Hover: Zoom + Shadow
- 🔎 **Detail-Modal:**
  - Großes Kartenbild
  - Vollständige Stats in Grid-Layout
  - Classifications als Tags
  - Abilities hervorgehoben (gelb)
  - Kartentext + Flavor-Text
  - Set-Info + Artist
- ⚡ **Performance:**
  - useMemo für dynamische Filter-Listen
  - useEffect mit Dependencies
  - Single-Pass Filtering
  - 1-Stunden API-Cache
- 🎨 **UI/UX:**
  - Live-Counter "X von Y Karten"
  - Animation: Gestaffelte Fade-ins
  - "Alle Filter zurücksetzen" Button
  - Empty-State mit Reset-Option
  - Erweiterte Filter ausklappbar

**API-Integration:**
- Lorcana API via `/api/cards`
- Automatisches Caching (1 Stunde)
- Fallback für fehlende Bilder
- Fehlerbehandlung mit Retry

**Dokumentation:**
- Siehe: `/docs/CARDS_DATABASE_FEATURES.md`

---

### 5. 📚 **Sammlungs-Manager** (`/collection`)
Umfangreiches Karten-Sammlungs-Tracking.

**Features:**
- 🔍 **Erweiterte Filter:**
  - **Textsuche:** Nach Karten-Name
  - **Ink-Farbe:** 6 Farben + "Alle"
  - **Seltenheit:** Common bis Enchanted
  - **Karten-Typ:** Character/Action/Item/Location
  - **Nur besitzte:** Toggle
  - **Nur fehlende:** Toggle
  - **Reset-Button:** Alle Filter zurücksetzen
- 📊 **Statistiken:**
  - Einzigartige Karten (besessen/total)
  - Gesamt Karten
  - Foil-Karten
  - Vervollständigungs-Rate (%)
  - Visual Progress-Bar
- 🃏 **Karten-Cards:**
  - Bild-Vorschau
  - Name, Ink, Rarity
  - "Fehlt"-Overlay bei 0
  - Foil-Badge
  - **Count-Controls:**
    - Normale Karten: +/- Buttons
    - Foil-Karten: +/- Buttons separat
  - Visuelles Feedback (Grüner Border bei owned)
- 📱 **Responsive Grid:**
  - 2 Spalten Mobile
  - 3-5 Spalten Desktop

**Mock-Daten:**
- Mickey Mouse - Legendary (2 normal, 1 foil)
- Elsa - Super Rare (4 normal)
- Be Prepared - Rare (0 - fehlt)

---

### 6. 📖 **Guides-System** (`/guides`)
Guide-Bibliothek mit Free/Pro-Content.

**Features:**
- 8 verschiedene Guides
- Kategorien: Beginner, Advanced, Deckbuilding, Strategy
- Filter nach Kategorie
- "Nur Pro-Guides" Toggle
- Pro-Badge & Lock-Overlay
- Tags & Meta-Info (Autor, Lesezeit)

---

### 7. 📊 **Meta-Analyse** (`/meta`)
Tier-Listen und Deck-Statistiken.

**Features:**
- 🔒 Auth-Protected
- Tier-Liste (S/A/B/C)
- 6 Meta-Decks mit:
  - Winrate
  - Popularität
  - Trend (↗️↘️→)
  - Matchups (gut/schlecht)
- Stats-Overview
- Ink-Farben-Badges

---

### 8. 🎯 **Dashboard** (`/dashboard`)
Erweitert mit umfangreichen Stats.

**Features:**
- 6 Statistik-Cards
- Quick Actions (4 Buttons)
- Turnier-Historie (Mock)
- Account-Card
- Aktivitäts-Feed
- Pro-Upgrade-Banner

---

### 9. 🗄️ **Datenbank & Auth**
Produktionsreife Backend-Infrastruktur.

**Features:**
- PostgreSQL Datenbank `lorcana_db`
- Prisma Schema migriert
- Email-Authentifizierung
- Session-Management
- Test-Accounts
- Protected Routes

---

## 🎨 Design-System

### Farb-Palette
- **Lore Tracker:** Green/Emerald
- **Wahrscheinlichkeit:** Purple/Indigo
- **Decks:** Indigo/Purple
- **Collection:** Cyan/Blue
- **Guides:** Blue/Purple
- **Meta:** Purple/Pink
- **Dashboard:** Mixed

### Komponenten
- Framer Motion Animationen
- Gradient-Backgrounds
- Responsive Grid-Layouts
- Hover-Effekte mit Shadows
- Progress-Bars
- Modal-Dialoge
- Card-basiertes Design

---

## 🚀 Pro-Features (Konzept)

### Geplante Pro-Funktionen:
1. **Meta-Tracking & Analyse:**
   - Automatische Spiel-Analyse
   - Erweiterte Statistiken
   - Matchup-Tracking
   - Trend-Vorhersagen

2. **Erweiterte Deck-Analyse:**
   - Mana-Kurve Optimierung
   - Synergy-Finder
   - Sideboard-Suggestions

3. **Tournament-Tools:**
   - Bracket-Management
   - Pairing-System
   - Live-Scoring

4. **Premium-Guides:**
   - Exklusive Pro-Guides
   - Video-Tutorials
   - Deck-Tech-Artikel

---

## 📊 Technische Details

### Wahrscheinlichkeits-Formel

**Hypergeometrische Verteilung:**
```
P(X = k) = (C(K, k) * C(N-K, n-k)) / C(N, n)

Wobei:
N = Deck-Größe
K = Anzahl Ziel-Karten im Deck
n = Anzahl gezogener Karten
k = Anzahl gewünschter Treffer
C(n,k) = Binomialkoeffizient "n über k"
```

**Beispiel:**
- Deck: 60 Karten
- Ziel-Karte: 4x im Deck
- Starthand: 7 Karten
- Zug 3 (2. Spieler): +3 Karten = 10 total

Wahrscheinlichkeit **mindestens 1x** zu ziehen:
```
1 - P(X = 0) = 1 - (C(4,0) * C(56,10)) / C(60,10)
             ≈ 49.45%
```

### Berechnungs-Logik

**Total gezogene Karten:**
```typescript
const totalCardsDrawn = 
  handSize +                           // Starthand
  (isFirstPlayer ? turn - 1 : turn) +  // Zugnummer-Draw
  cardsDrawn;                          // Extra-Draws
```

**1. Spieler:**
- Zug 1: 7 Karten (nur Starthand)
- Zug 2: 8 Karten (7 + 1)
- Zug 3: 9 Karten (7 + 2)

**2. Spieler:**
- Zug 1: 8 Karten (7 + 1 extra)
- Zug 2: 9 Karten (7 + 2)
- Zug 3: 10 Karten (7 + 3)

---

## 📱 Responsive Design

### Breakpoints
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

### Anpassungen
- **Lore Tracker:** Stack auf Mobile
- **Wahrscheinlichkeit:** Sidebar collapsed
- **Decks:** Grid 1→2→3 Spalten
- **Collection:** Grid 2→3→5 Spalten
- **Navigation:** Burger-Menu (future)

---

## 🔐 Sicherheit

### Implementiert:
- ✅ Session-basierte Auth
- ✅ Protected Routes
- ✅ bcrypt Password-Hashing
- ✅ CSRF-Protection (NextAuth)
- ✅ SQL-Injection-Prevention (Prisma)

### Geplant:
- ⏳ Rate-Limiting
- ⏳ 2FA
- ⏳ Email-Verification-Flow
- ⏳ Password-Reset

---

## 📝 Nächste Schritte

### Kurzfristig:
1. **Lore Tracker Backend:**
   - API-Routes für Game-Saves
   - Datenbank-Schema für Games
   - Game-History persistent

2. **Deck-Builder:**
   - Vollständiger Editor
   - Card-Search-Integration
   - Import/Export

3. **Collection-Integration:**
   - Lorcana API Integration
   - Auto-Import von Karten
   - Preis-Tracking

### Mittelfristig:
1. **Live-Sync:**
   - WebSocket-Server
   - Real-time Lore-Tracking
   - Multiplayer-Sessions

2. **Pro-Account-System:**
   - Stripe-Integration
   - Subscription-Management
   - Feature-Flags

3. **Mobile-App:**
   - React Native
   - Shared-Logic mit Web
   - Offline-Modus

---

## 🎉 Status

**Version:** 0.3.0  
**Letzte Aktualisierung:** 17. Oktober 2025  
**Status:** Beta - Voll funktionsfähig mit Mock-Daten

**Test-Credentials:**
- Email: `test@lorcana.dev`
- Passwort: `Test123!`

**Live-URLs:**
- **Karten-Datenbank:** `/cards` ⭐ NEU
- Lore Tracker: `/lore-tracker`
- Wahrscheinlichkeit: `/probability-calc`
- Decks: `/decks`
- Collection: `/collection`
- Guides: `/guides`
- Meta: `/meta`
- Dashboard: `/dashboard`

---

**Entwickelt mit ❤️ für die Lorcana TCG Community**
