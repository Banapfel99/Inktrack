# Google OAuth Setup - Quick Checklist

## ✅ Setup Checkliste

- [ ] 1. Google Cloud Console öffnen: https://console.cloud.google.com/
- [ ] 2. Neues Projekt erstellen: "Lorcana TCG Web App"
- [ ] 3. OAuth Consent Screen konfigurieren (External)
  - [ ] App Name: Lorcana TCG Web App
  - [ ] Support Email: (deine Email)
  - [ ] Scopes: email, profile, openid
  - [ ] Test Users: (deine Google Email)
- [ ] 4. OAuth Credentials erstellen (Web application)
  - [ ] Authorized JavaScript origins: `http://localhost:3000`
  - [ ] Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
- [ ] 5. Client ID und Client Secret kopieren
- [ ] 6. In `.env.local` eintragen:
  ```
  GOOGLE_CLIENT_ID="..."
  GOOGLE_CLIENT_SECRET="..."
  ```
- [ ] 7. Dev-Server neu starten: `npm run dev`
- [ ] 8. Login testen: http://localhost:3000/auth/signin

## 📋 Credentials Template

Nach dem Setup, füge diese Werte in `.env.local` ein:

```bash
# Google OAuth - Ersetze mit deinen echten Werten
GOOGLE_CLIENT_ID="123456789-abcdefgh.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-abcdefghijklmnop"
```

## 🔗 Quick Links

- **Google Cloud Console:** https://console.cloud.google.com/
- **Detaillierte Anleitung:** Siehe `GOOGLE_OAUTH_SETUP.md`
- **Test Login:** http://localhost:3000/auth/signin

## ⏱️ Geschätzte Zeit

**Erstmaliges Setup:** ~10-15 Minuten
**Mit Erfahrung:** ~5 Minuten

## 💡 Wichtig

- Die App startet im "Testing" Modus
- Du kannst nur mit Test Users (die du hinzufügst) testen
- Für Produktion muss die App später verifiziert werden
