# 🚀 Schnellstart-Anleitung

Diese Anleitung hilft dir, die Lorcana TCG Webanwendung schnell zum Laufen zu bringen.

## ⚡ Quick Start (5 Minuten)

### Option A: Mit Cloud-Datenbank (Empfohlen für Anfänger)

1. **Kostenlose PostgreSQL Datenbank erstellen** bei [Supabase](https://supabase.com/)
   - Registriere dich kostenlos
   - Erstelle ein neues Projekt
   - Kopiere die Connection String (findest du unter Settings → Database)

2. **Environment Setup**
   ```bash
   # .env.local Datei ist bereits erstellt
   # Ersetze DATABASE_URL mit deiner Supabase Connection String
   ```

3. **Datenbank initialisieren**
   ```bash
   npm run prisma:migrate
   ```

4. **Server starten**
   ```bash
   npm run dev
   ```

5. **Öffne** [http://localhost:3000](http://localhost:3000)

### Option B: Mit lokaler PostgreSQL

1. **PostgreSQL installieren**
   ```bash
   # macOS
   brew install postgresql@15
   brew services start postgresql@15
   
   # Datenbank erstellen
   createdb lorcana_db
   ```

2. **Datenbank initialisieren**
   ```bash
   npm run prisma:migrate
   ```

3. **Server starten**
   ```bash
   npm run dev
   ```

## 🎯 Erste Schritte

Nach dem Start:

1. ✅ Öffne [http://localhost:3000](http://localhost:3000)
2. ✅ Klicke auf "Jetzt starten" oder "Anmelden"
3. ✅ Registriere einen neuen Account
4. ✅ Erkunde dein Dashboard

## 🔑 Google Login aktivieren (Optional)

1. Gehe zu [Google Cloud Console](https://console.cloud.google.com/)
2. Erstelle ein Projekt
3. Aktiviere "Google+ API"
4. Erstelle OAuth 2.0 Credentials:
   - Application type: Web application
   - Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
5. Kopiere Client ID und Secret in `.env.local`:
   ```env
   GOOGLE_CLIENT_ID="deine-client-id"
   GOOGLE_CLIENT_SECRET="dein-secret"
   ```
6. Server neu starten: `npm run dev`

## 🐛 Troubleshooting

### Port 3000 bereits belegt
```bash
# In package.json die dev-script ändern zu:
"dev": "next dev -p 3001"
```

### Prisma Verbindungsfehler
```bash
# Überprüfe DATABASE_URL in .env.local
# Stelle sicher, dass PostgreSQL läuft:
brew services list  # macOS
```

### Module nicht gefunden
```bash
# Dependencies neu installieren
rm -rf node_modules package-lock.json
npm install
```

## 📚 Nützliche Befehle

```bash
# Development Server
npm run dev

# Prisma Studio (Database GUI)
npm run prisma:studio

# Build für Production
npm run build

# Production Server starten
npm run start

# Prisma Schema ändern und migrieren
npm run prisma:migrate

# Prisma Client neu generieren
npm run prisma:generate
```

## 🎨 Anpassungen

### Logo ändern
Ersetze Dateien in `/public/` und passe `components/Header.tsx` an

### Farben anpassen
Bearbeite `tailwind.config.ts`

### Datenbank Schema erweitern
1. Bearbeite `prisma/schema.prisma`
2. Führe aus: `npm run prisma:migrate`

## 🚀 Nächste Schritte

- [ ] Registriere deinen ersten Account
- [ ] Erkunde das Dashboard
- [ ] Lese die vollständige README.md
- [ ] Konfiguriere Google OAuth (optional)
- [ ] Deploy auf Vercel (siehe README.md)

## 💡 Tipps

- **Prisma Studio** ist dein bester Freund zum Inspizieren der Datenbank
- Nutze **Vercel** für kostenloses Hosting
- **Supabase** bietet kostenloses PostgreSQL Hosting
- Checke die Console für hilfreiche Logs

## 📞 Hilfe benötigt?

- Checke die Issues im Repository
- Lies die vollständige README.md
- Schau in die Next.js und Prisma Dokumentation

---

**Viel Erfolg beim Aufbau deiner Lorcana TCG Platform! 🃏✨**
