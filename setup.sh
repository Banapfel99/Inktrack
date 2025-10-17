#!/bin/bash

echo "🚀 Lorcana TCG - Setup Script"
echo "=============================="
echo ""

# Check if PostgreSQL is running
echo "📊 Checking PostgreSQL..."
if command -v psql &> /dev/null; then
    echo "✅ PostgreSQL is installed"
else
    echo "❌ PostgreSQL is not installed"
    echo "Install with: brew install postgresql@15"
    exit 1
fi

# Check if database exists
echo ""
echo "🗄️  Checking database..."
if psql -lqt | cut -d \| -f 1 | grep -qw lorcana_db; then
    echo "✅ Database 'lorcana_db' exists"
else
    echo "⚠️  Database 'lorcana_db' not found. Creating..."
    createdb lorcana_db
    echo "✅ Database created"
fi

# Run Prisma migrations
echo ""
echo "🔄 Running Prisma migrations..."
npm run prisma:migrate

# Generate Prisma Client
echo ""
echo "⚙️  Generating Prisma Client..."
npm run prisma:generate

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your database credentials if needed"
echo "2. Configure Google OAuth (optional)"
echo "3. Run: npm run dev"
echo ""
echo "📚 Read GETTING_STARTED.md for more information"
