# Test-Accounts

Für die Entwicklung wurden folgende Test-Accounts erstellt:

## Standard Test-User
- **Email:** `test@lorcana.dev`
- **Passwort:** `Test123!`
- Verwendung: Allgemeine Tests, Deck-Import, Sammlung

## Admin Test-User
- **Email:** `admin@lorcana.dev`
- **Passwort:** `Test123!`
- Verwendung: Admin-Features (wenn implementiert)

## Verwendung

### Login
1. Gehe zu http://localhost:3000/auth/signin
2. Wähle "Mit E-Mail anmelden"
3. Gib eine der oben genannten E-Mail-Adressen ein
4. Gib das Passwort `Test123!` ein
5. Klicke auf "Anmelden"

### Neue Test-User erstellen

Du kannst das Seed-Script jederzeit erneut ausführen:

```bash
npm run prisma:seed
```

Oder manuell über Prisma Studio:

```bash
npm run prisma:studio
```

## Hinweise

- Die Passwörter sind mit bcrypt gehasht
- Die E-Mail-Adressen sind bereits verifiziert (`emailVerified` ist gesetzt)
- Die Test-Accounts werden bei einem `prisma:reset` gelöscht und müssen neu erstellt werden
