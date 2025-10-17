# Google OAuth Einrichtung

Diese Anleitung führt dich durch die komplette Einrichtung von Google OAuth für deine Lorcana Web-App.

## Schritt 1: Google Cloud Console aufrufen

1. Öffne die [Google Cloud Console](https://console.cloud.google.com/)
2. Melde dich mit deinem Google Account an

## Schritt 2: Neues Projekt erstellen

1. Klicke oben links auf das Projekt-Dropdown
2. Klicke auf "Neues Projekt"
3. **Projektname:** `Lorcana TCG Web App` (oder ein anderer Name)
4. Klicke auf "Erstellen"
5. Warte, bis das Projekt erstellt wurde (kann 1-2 Minuten dauern)

## Schritt 3: OAuth Consent Screen konfigurieren

1. Wähle dein neues Projekt aus (oben links)
2. Gehe zu **APIs & Services** → **OAuth consent screen**
3. Wähle **External** (für Entwicklung und Tests)
4. Klicke auf "CREATE"

### Consent Screen Einstellungen:

**OAuth consent screen:**
- **App name:** `Lorcana TCG Web App`
- **User support email:** (deine E-Mail-Adresse)
- **App logo:** (optional - kannst du später hinzufügen)
- **Application home page:** `http://localhost:3000`
- **Application privacy policy:** `http://localhost:3000/privacy` (optional)
- **Application terms of service:** `http://localhost:3000/terms` (optional)
- **Authorized domains:** Leer lassen für Entwicklung
- **Developer contact information:** (deine E-Mail-Adresse)

5. Klicke auf "SAVE AND CONTINUE"

**Scopes:**
6. Klicke auf "ADD OR REMOVE SCOPES"
7. Wähle folgende Scopes:
   - `.../auth/userinfo.email`
   - `.../auth/userinfo.profile`
   - `openid`
8. Klicke auf "UPDATE" und dann "SAVE AND CONTINUE"

**Test users:**
9. Klicke auf "ADD USERS"
10. Füge deine Google E-Mail-Adresse hinzu
11. Klicke auf "ADD" und dann "SAVE AND CONTINUE"

**Summary:**
12. Überprüfe die Einstellungen
13. Klicke auf "BACK TO DASHBOARD"

## Schritt 4: OAuth Credentials erstellen

1. Gehe zu **APIs & Services** → **Credentials**
2. Klicke auf **+ CREATE CREDENTIALS** → **OAuth client ID**
3. **Application type:** Wähle **Web application**
4. **Name:** `Lorcana Web Client`

### Authorized JavaScript origins:
5. Klicke auf "ADD URI"
6. Füge hinzu: `http://localhost:3000`

### Authorized redirect URIs:
7. Klicke auf "ADD URI"
8. Füge hinzu: `http://localhost:3000/api/auth/callback/google`

9. Klicke auf "CREATE"

## Schritt 5: Credentials kopieren

Nach dem Erstellen erscheint ein Popup mit deinen Credentials:

- **Client ID:** Eine lange Zeichenkette die mit `.apps.googleusercontent.com` endet
- **Client Secret:** Eine kürzere Zeichenkette

⚠️ **WICHTIG:** Kopiere beide Werte sofort! Du brauchst sie im nächsten Schritt.

## Schritt 6: Credentials in .env.local eintragen

1. Öffne die Datei `.env.local` im Projekt-Root
2. Ersetze die leeren Werte bei Google OAuth:

```bash
# Google OAuth
GOOGLE_CLIENT_ID="deine-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="dein-client-secret"
```

3. Speichere die Datei

## Schritt 7: Development Server neu starten

Da wir die Umgebungsvariablen geändert haben, muss der Dev-Server neu gestartet werden:

```bash
# Stoppe den aktuellen Server (Ctrl+C im Terminal)
# Starte ihn neu:
npm run dev
```

## Schritt 8: Google OAuth testen

1. Öffne http://localhost:3000/auth/signin
2. Klicke auf "Mit Google anmelden"
3. Wähle deinen Google Account
4. Bestätige die Berechtigungen
5. Du solltest zum Dashboard weitergeleitet werden

## Fehlerbehebung

### Fehler: "redirect_uri_mismatch"
- Überprüfe, dass die Redirect URI exakt `http://localhost:3000/api/auth/callback/google` ist
- Keine Leerzeichen, kein Slash am Ende
- Warte 5 Minuten nach Änderungen in der Google Console

### Fehler: "client_id is required"
- Stelle sicher, dass du die `.env.local` gespeichert hast
- Starte den Dev-Server neu
- Überprüfe, dass keine Tippfehler in den Variablennamen sind

### Fehler: "Access blocked: This app's request is invalid"
- Füge deine E-Mail zu den Test Users im OAuth Consent Screen hinzu
- Die App ist im "Testing" Modus und nur für Test Users verfügbar

### Fehler beim Login
- Überprüfe die Browser-Konsole (F12) auf Fehler
- Überprüfe die Terminal-Ausgabe des Dev-Servers
- Stelle sicher, dass die Datenbank läuft (`brew services list`)

## Produktions-Deployment

Für die Produktion (z.B. Vercel):

1. **Authorized JavaScript origins** hinzufügen:
   - `https://deine-domain.com`

2. **Authorized redirect URIs** hinzufügen:
   - `https://deine-domain.com/api/auth/callback/google`

3. **.env.local Variablen** in Vercel eintragen:
   - Gehe zu Vercel Dashboard → Settings → Environment Variables
   - Füge `GOOGLE_CLIENT_ID` und `GOOGLE_CLIENT_SECRET` hinzu
   - Aktualisiere `NEXTAUTH_URL` auf deine Produktions-URL

4. **OAuth Consent Screen** von "Testing" auf "In production" umstellen:
   - Gehe zu OAuth consent screen
   - Klicke auf "PUBLISH APP"
   - Warte auf Google's Überprüfung (kann mehrere Tage dauern)

## Nützliche Links

- [Google Cloud Console](https://console.cloud.google.com/)
- [NextAuth.js Google Provider Docs](https://next-auth.js.org/providers/google)
- [Google OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)

## Sicherheitshinweise

⚠️ **NIEMALS** deine Credentials in Git committen!
- Die `.env.local` ist bereits in `.gitignore` enthalten
- Verwende für Produktion separate Credentials
- Rotiere regelmäßig deine Secrets
