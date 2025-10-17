# 🤝 Contributing to Lorcana TCG

Vielen Dank für dein Interesse, zu diesem Projekt beizutragen!

## 📋 Code of Conduct

- Sei respektvoll und professionell
- Konstruktives Feedback geben
- Inklusive Sprache verwenden
- Probleme sachlich diskutieren

## 🚀 Getting Started

1. **Fork das Repository**
2. **Clone deinen Fork**
   ```bash
   git clone https://github.com/dein-username/lorcana-webui.git
   cd lorcana-webui
   ```
3. **Dependencies installieren**
   ```bash
   npm install
   ```
4. **Environment Setup**
   ```bash
   cp .env.example .env.local
   # Fülle .env.local mit deinen Werten
   ```
5. **Datenbank Setup**
   ```bash
   npm run prisma:migrate
   ```

## 💻 Development Workflow

### Branch Naming
- `feature/feature-name` - Neue Features
- `fix/bug-description` - Bug Fixes
- `docs/description` - Dokumentation
- `refactor/description` - Code Refactoring

### Commit Messages
Wir folgen [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add card search filter
fix: resolve login redirect issue
docs: update README with setup instructions
style: format code with prettier
refactor: optimize database queries
test: add unit tests for deck validator
chore: update dependencies
```

### Code Style

- **TypeScript** - Strikte Typisierung
- **ESLint** - Linting Rules befolgen
- **Prettier** - Code Formatting (automatisch)
- **Tailwind** - Utility-first CSS

```bash
# Code formatieren
npm run lint

# Types checken
npm run type-check
```

### Pull Request Process

1. **Feature Branch erstellen**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Änderungen committen**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

3. **Push to Fork**
   ```bash
   git push origin feature/amazing-feature
   ```

4. **Pull Request erstellen**
   - Beschreibe deine Änderungen
   - Referenziere Related Issues
   - Screenshots/GIFs bei UI Änderungen
   - Tests hinzufügen wenn möglich

5. **Code Review abwarten**
   - Feedback umsetzen
   - CI Tests müssen grün sein

## 🧪 Testing

```bash
# Unit Tests
npm run test

# E2E Tests
npm run test:e2e

# Coverage
npm run test:coverage
```

**Bitte füge Tests hinzu für:**
- Neue Features
- Bug Fixes
- Kritische Funktionalität

## 📝 Dokumentation

Bei Code-Änderungen bitte auch Dokumentation updaten:
- README.md
- Code-Kommentare
- Type Definitions
- API Docs

## 🎨 UI/UX Guidelines

### Design Prinzipien
- **Mobile First** - Responsive Design
- **Accessibility** - WCAG 2.1 AA Standard
- **Performance** - Lighthouse Score > 90
- **Consistency** - Einheitliches Design

### Tailwind Patterns
```tsx
// ✅ Good - Utility-first
<div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow">

// ❌ Avoid - Inline styles
<div style={{ display: 'flex', padding: '16px' }}>
```

### Component Structure
```tsx
// ✅ Good
export default function CardList({ cards }: CardListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map(card => <CardItem key={card.id} card={card} />)}
    </div>
  );
}

// Types
interface CardListProps {
  cards: Card[];
}
```

## 🗄️ Database Changes

### Prisma Schema Updates
1. **Schema ändern** in `prisma/schema.prisma`
2. **Migration erstellen**
   ```bash
   npm run prisma:migrate
   ```
3. **Client generieren**
   ```bash
   npm run prisma:generate
   ```

### Migration Naming
```bash
# Descriptive names
npx prisma migrate dev --name add_card_rarity_field
npx prisma migrate dev --name create_deck_table
```

## 🔐 Security

**Bitte melde Sicherheitslücken privat:**
- Nicht öffentlich in Issues
- Email an: [security email]
- Warte auf Fix bevor du Details veröffentlichst

**Security Checklist:**
- [ ] Keine Secrets in Code committen
- [ ] Input Validation
- [ ] SQL Injection Prevention (Prisma nutzen!)
- [ ] XSS Prevention
- [ ] CSRF Protection

## 📦 Dependencies

### Neue Dependencies hinzufügen
```bash
# Production
npm install package-name

# Development
npm install -D package-name
```

**Vor dem Hinzufügen prüfen:**
- Ist das Package wirklich notwendig?
- Ist es gut maintained?
- Gibt es Sicherheitsprobleme?
- Bundle Size Impact?

## 🐛 Bug Reports

**Gute Bug Reports enthalten:**
- Beschreibung des Problems
- Schritte zum Reproduzieren
- Erwartetes vs. Aktuelles Verhalten
- Screenshots/Videos
- Browser/OS Info
- Console Logs/Errors

**Template:**
```markdown
### Beschreibung
[Klare Beschreibung des Bugs]

### Reproduzieren
1. Gehe zu '...'
2. Klicke auf '...'
3. Scrolle zu '...'
4. Fehler erscheint

### Erwartet
[Was sollte passieren]

### Aktuell
[Was passiert tatsächlich]

### Environment
- Browser: Chrome 118
- OS: macOS 14
- Version: v0.1.0
```

## 💡 Feature Requests

**Feature Request Template:**
```markdown
### Problem
[Welches Problem löst das Feature?]

### Lösung
[Wie sollte das Feature aussehen?]

### Alternativen
[Andere Lösungsansätze?]

### Zusätzlicher Kontext
[Screenshots, Mockups, etc.]
```

## 🎯 Prioritäten

### High Priority
- Bug Fixes (kritisch)
- Security Issues
- Performance Probleme
- Core Features (Deck Builder, Collection)

### Medium Priority
- New Features
- UI Improvements
- Documentation

### Low Priority
- Nice-to-have Features
- Code Refactoring
- Optimization

## 📞 Kommunikation

- **GitHub Issues** - Bug Reports, Feature Requests
- **Pull Requests** - Code Diskussionen
- **Discussions** - Allgemeine Fragen
- **Discord** - Community Chat (link hier)

## 🙏 Danke!

Jeder Beitrag ist wertvoll:
- Code
- Dokumentation
- Bug Reports
- Feature Ideas
- Testing
- Design
- Übersetzungen

**Happy Coding! 🚀**
