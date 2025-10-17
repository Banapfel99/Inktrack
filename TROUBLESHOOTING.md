# 🐛 Bilder werden nicht angezeigt - Lösung

## Problem
Die Karten auf der `/cards` Seite zeigen keine Bilder an.

## Mögliche Ursachen

### 1. Falscher Feldname
Die Lorcana API könnte verschiedene Feldnamen für Bilder verwenden:
- `image` (lowercase)
- `Image` (uppercase)
- `images` (object mit small/medium/large)
- `imageUrl`
- `card_images` (array)

### 2. CORS-Probleme
Browser blockieren möglicherweise externe Bilder.

### 3. Next.js Image-Konfiguration
Next.js benötigt explizite Erlaubnis für externe Image-Domains.

## Implementierte Lösungen

### ✅ 1. Flexible `getCardImage()` Funktion
```typescript
const getCardImage = (card: LorcanaCard): string => {
  // Versucht mehrere mögliche Feldnamen
  if (card.images?.large) return card.images.large;
  if (card.images?.medium) return card.images.medium;
  if (card.images?.small) return card.images.small;
  if (card.Image) return card.Image;
  if (card.image) return card.image;
  
  // Fallback: Placeholder
  return `https://via.placeholder.com/300x420/1e3a8a/ffffff?text=${card.name}`;
}
```

### ✅ 2. Error Handler auf `<img>` Tags
```tsx
<img
  src={getCardImage(card)}
  alt={card.name}
  onError={(e) => {
    // Fallback bei Fehler
    e.target.src = 'placeholder-url';
  }}
/>
```

### ✅ 3. Next.js Config erweitert
```javascript
// next.config.mjs
images: {
  remotePatterns: [
    { hostname: '**.lorcana-api.com' },
    { hostname: 'images.lorcana-api.com' },
    { hostname: 'via.placeholder.com' },
  ],
}
```

### ✅ 4. Debug-Logging
```javascript
console.log("First card structure:", data[0]);
console.log("Available image fields:", {
  image: data[0].image,
  Image: data[0].Image,
  images: data[0].images,
});
```

## 🔍 Debugging

### Schritt 1: API-Test-Seite öffnen
```
http://localhost:3000/api-test
```

Diese Seite zeigt:
- Die komplette API-Antwort
- Alle verfügbaren Felder
- Speziell die Image-Felder
- Eine Vorschau des ersten Bildes

### Schritt 2: Browser-Konsole öffnen
1. Öffne `/cards`
2. Drücke F12
3. Gehe zu "Console"
4. Suche nach: "First card structure"

### Schritt 3: Netzwerk-Tab prüfen
1. F12 → Network Tab
2. Lade `/cards` neu
3. Suche nach Bild-Requests
4. Prüfe Status-Codes (sollten 200 sein)

## 🔧 Manuelle Fixes

### Wenn Feldname bekannt ist:
Aktualisiere `getCardImage()` in `/app/cards/page.tsx`:

```typescript
const getCardImage = (card: LorcanaCard): string => {
  // Ersetze 'YOUR_FIELD_NAME' mit dem tatsächlichen Feldnamen
  return card.YOUR_FIELD_NAME || 'fallback-url';
}
```

### Wenn CORS das Problem ist:
Nutze unsere API-Route statt direkter API:
```typescript
// Bereits implementiert in app/api/cards/route.ts
fetch('/api/cards') // statt fetch('https://api.lorcana-api.com/cards/all')
```

### Wenn Bilder auf anderem Server sind:
Aktualisiere `next.config.mjs`:
```javascript
remotePatterns: [
  {
    protocol: 'https',
    hostname: 'ACTUAL_IMAGE_HOST.com',
  },
]
```

## ✅ Aktuelle Implementierung

Die aktuelle Implementierung ist sehr robust:
1. ✅ Versucht mehrere Feldnamen automatisch
2. ✅ Zeigt Placeholder bei Fehler
3. ✅ Logged API-Struktur zur Console
4. ✅ Hat Test-Seite für Debugging
5. ✅ Nutzt eigene API-Route mit Caching

## 📝 Nächste Schritte

1. **Öffne** http://localhost:3000/api-test
2. **Schaue** welche Bild-Felder existieren
3. **Prüfe** ob ein Bild-Preview angezeigt wird
4. **Wenn nein:** Schaue in Browser-Konsole nach Fehlern
5. **Berichte** was du siehst

## 💡 Häufige Lösungen

### "Bilder laden nicht"
→ Prüfe CORS in Console (F12)
→ Prüfe Image-URL (sollte https:// starten)

### "Placeholder werden angezeigt"
→ API hat möglicherweise anderen Feldnamen
→ Nutze /api-test um Feldnamen zu finden

### "Nur manche Bilder laden"
→ Manche Karten haben möglicherweise keine Bilder
→ Das ist normal für neue/unreleased Karten

---

**Debug-Seite:** http://localhost:3000/api-test  
**Karten-Seite:** http://localhost:3000/cards
