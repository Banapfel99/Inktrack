# 🃏 Lorcana Karten-Datenbank - Erweiterte Filter Features

## Übersicht
Die Lorcana Karten-Datenbank bietet nun ein professionelles Filtersystem mit umfassenden Optionen zum Durchsuchen und Sortieren aller Kartenattribute.

## Features

### 1. **Textsuche** 🔍
- Durchsucht folgende Felder:
  - Kartenname
  - Version
  - Kartentext (Abilities)
  - Flavor Text
  - Artist Name
- Echtzeit-Filterung während der Eingabe
- Case-insensitive Suche

### 2. **Basis-Filter**

#### Ink Color Filter
- Filtert nach den 6 Ink-Farben:
  - Amber (Gelb)
  - Amethyst (Lila)
  - Emerald (Grün)
  - Ruby (Rot)
  - Sapphire (Blau)
  - Steel (Grau)
- Dynamisch generiert aus verfügbaren Karten

#### Type Filter
- Filtert nach Kartentypen:
  - Action
  - Character
  - Item
  - Location
- Dynamisch generiert aus verfügbaren Karten

#### Rarity Filter
- Filtert nach Seltenheitsstufen:
  - Common
  - Uncommon
  - Rare
  - Super Rare
  - Legendary
  - Enchanted
- Vordefinierte Liste aller möglichen Raritäten

#### Set Filter
- Filtert nach Kartensets
- Dynamisch generiert aus verfügbaren Karten
- Alphabetisch sortiert

#### Classification Filter
- Filtert nach Charakter-Klassifikationen (z.B. Princess, Hero, Villain)
- Dynamisch generiert aus allen Classifications aller Karten
- Alphabetisch sortiert

#### Artist Filter
- Filtert nach Künstler
- Dynamisch generiert aus verfügbaren Karten
- Alphabetisch sortiert
- Limitiert auf erste 50 Artists (Performance)

### 3. **Erweiterte Filter** (Toggle-Panel)

#### Range Filter mit Dual Sliders

**Ink Cost Range**
- Minimaler Cost: 0-20
- Maximaler Cost: 0-20
- Live-Anzeige der aktuellen Werte
- Filtert alle Karten mit Kosten außerhalb des Bereichs

**Strength Range**
- Minimale Stärke: 0-20
- Maximale Stärke: 0-20
- Nur für Character-Karten relevant

**Willpower Range**
- Minimale Willenskraft: 0-20
- Maximale Willenskraft: 0-20
- Nur für Character-Karten relevant

**Lore Range**
- Minimaler Lore-Wert: 0-10
- Maximaler Lore-Wert: 0-10
- Nur für Character-Karten relevant

#### Boolean Filter (Checkboxen)

**Inkwell Filter**
- Zeigt nur Karten an, die als Ink gespielt werden können
- Checkbox: "Nur Inkwell-Karten"

**Abilities Filter**
- Zeigt nur Karten mit Abilities/Fähigkeiten
- Checkbox: "Nur mit Abilities"

### 4. **Sortierung** 📊

Sortieroptionen:
- **Name** (A-Z alphabetisch)
- **Kosten** (aufsteigend nach Ink Cost)
- **Stärke** (absteigend nach Strength)
- **Willenskraft** (absteigend nach Willpower)
- **Lore** (absteigend nach Lore Value)
- **Seltenheit** (nach Rarity-Hierarchie: Common → Enchanted)
- **Set** (alphabetisch nach Set-Name, dann nach Set-Nummer)

### 5. **Kartenanzeige**

#### Grid-Ansicht
- Responsive Grid: 2-5 Spalten je nach Bildschirmgröße
- Kartenvorschau mit:
  - Hochauflösendes Kartenbild (mit Fallback)
  - Kartenname
  - Version (falls vorhanden)
  - Statistiken (Cost, Strength, Willpower, Lore) mit Icons
  - Ink-Farbe (farbcodiert)
  - Seltenheit (Badge)
  - Inkwell-Badge (falls zutreffend)
- Hover-Effekt: Zoom + Shadow
- Farbige Hintergründe nach Ink-Farbe

#### Detail-Modal
Beim Klick auf eine Karte öffnet sich ein Modal mit:
- Großes Kartenbild
- Vollständige Karteninformationen in Grid-Layout:
  - Type
  - Ink (farbcodiert)
  - Rarity (Badge)
  - Cost, Strength, Willpower, Lore (mit Icons)
  - Inkwell Status
- Classifications (Tags)
- Abilities (hervorgehoben mit Name und Text)
- Kartentext
- Flavor Text (kursiv)
- Set-Information mit Nummer
- Artist-Name
- Schließen-Button

### 6. **UI/UX Features**

#### Live-Feedback
- Echtzeit-Anzeige: "X von Y Karten"
- Sofortige Filterung bei jeder Änderung
- Keine Verzögerung oder Ladezeiten

#### Animation
- Smooth Fade-in für Karten (gestaffelt)
- Animated Toggle für erweiterte Filter
- Modal Fade-in/out
- Button Hover-Effekte

#### Filter Reset
- "Alle Filter zurücksetzen" Button
- Setzt alle Filter auf Standardwerte zurück:
  - Suchtext: leer
  - Alle Dropdowns: "all"
  - Alle Ranges: Min-Max
  - Alle Checkboxen: false
  - Sortierung: "name"

#### Empty State
- Freundliche "Keine Karten gefunden" Nachricht
- Reset-Button für schnelle Wiederherstellung

## Technische Implementation

### Performance-Optimierungen
1. **useMemo Hooks** für dynamische Filter-Listen
   - Verhindert unnötige Neuberechnungen
   - Reagiert nur bei Änderungen des Cards-Arrays

2. **useEffect mit Dependencies**
   - Filterfunktion wird nur bei relevanten Änderungen ausgeführt
   - Alle Filter-States als Dependencies

3. **Effiziente Filterlogik**
   - Single-Pass Filtering
   - Frühzeitiger Abbruch bei fehlenden Werten
   - Kombinierte Range-Checks

### State Management
```typescript
// Filter States
const [searchTerm, setSearchTerm] = useState("");
const [selectedInk, setSelectedInk] = useState<string>("all");
const [selectedType, setSelectedType] = useState<string>("all");
const [selectedRarity, setSelectedRarity] = useState<string>("all");
const [selectedSet, setSelectedSet] = useState<string>("all");
const [selectedClassification, setSelectedClassification] = useState<string>("all");
const [selectedArtist, setSelectedArtist] = useState<string>("all");

// Range Filters
const [costMin, setCostMin] = useState<number>(0);
const [costMax, setCostMax] = useState<number>(20);
const [strengthMin, setStrengthMin] = useState<number>(0);
const [strengthMax, setStrengthMax] = useState<number>(20);
const [willpowerMin, setWillpowerMin] = useState<number>(0);
const [willpowerMax, setWillpowerMax] = useState<number>(20);
const [loreMin, setLoreMin] = useState<number>(0);
const [loreMax, setLoreMax] = useState<number>(10);

// Boolean Filters
const [inkwellOnly, setInkwellOnly] = useState<boolean>(false);
const [hasAbilities, setHasAbilities] = useState<boolean>(false);

// UI States
const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false);
const [sortBy, setSortBy] = useState<string>("name");
```

### API Integration
- Lorcana API über `/api/cards` Route
- 1-Stunden Cache für Performance
- Fehlerbehandlung mit Retry-Option
- Fallback für Kartenbilder

## Zukünftige Erweiterungen

### Geplante Features
- [ ] Filter-Presets speichern
- [ ] Advanced Search mit Boolean Operators (AND/OR)
- [ ] Batch-Export von gefilterten Karten
- [ ] Vergleichs-Modus (2 Karten nebeneinander)
- [ ] Preis-Integration (TCGPlayer/Cardmarket)
- [ ] Verfügbarkeits-Status
- [ ] Wishlist-Integration
- [ ] Advanced Statistics Dashboard

### Performance-Verbesserungen
- [ ] Virtualized Scrolling für große Listen
- [ ] Image Lazy Loading
- [ ] Progressive Loading (Pagination)
- [ ] Service Worker für Offline-Support

## Verwendete Technologien
- **React 18** - UI Framework
- **TypeScript** - Type Safety
- **Next.js 14** - Server Components & API Routes
- **Tailwind CSS** - Styling
- **Framer Motion** - Animationen
- **Lorcana API** - Kartendaten

## Browser-Kompatibilität
- ✅ Chrome/Edge (neueste 2 Versionen)
- ✅ Firefox (neueste 2 Versionen)
- ✅ Safari (neueste 2 Versionen)
- ✅ Mobile Browsers (iOS Safari, Chrome Android)

## Bekannte Limitierungen
1. Artist-Filter limitiert auf 50 Artists (Performance)
2. Keine Unterstützung für komplexe Boolean-Queries
3. Keine persistente Filter-Speicherung
4. Bilder-Fallback bei fehlenden API-Daten

## Support & Feedback
Bei Fragen oder Feature-Requests bitte ein GitHub Issue erstellen.

---

**Letzte Aktualisierung:** Januar 2025
**Version:** 2.0
**Status:** ✅ Produktionsbereit
