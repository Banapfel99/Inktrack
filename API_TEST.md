# Test der Lorcana API

Führe diesen Befehl aus, um zu sehen, welche Felder die API zurückgibt:

```bash
curl -s "https://api.lorcana-api.com/cards/all" | jq '.[0]' | head -50
```

Oder direkt in der Browser-Konsole:

```javascript
fetch('https://api.lorcana-api.com/cards/all')
  .then(r => r.json())
  .then(data => {
    console.log('First card:', data[0]);
    console.log('Image fields:', Object.keys(data[0]).filter(k => k.toLowerCase().includes('image')));
  });
```

## Mögliche Bildfelder:
- `image` (string)
- `Image` (string) 
- `images` (object mit small/medium/large)
- `card_images` (array)
- `imageUrl`

Die `getCardImage` Funktion versucht alle diese Felder automatisch.
