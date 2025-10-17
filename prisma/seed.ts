import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Erstelle Testbenutzer
  const hashedPassword = await bcrypt.hash('Test123!', 10);
  
  const testUser = await prisma.user.upsert({
    where: { email: 'test@lorcana.dev' },
    update: {},
    create: {
      email: 'test@lorcana.dev',
      name: 'Test User',
      password: hashedPassword,
      emailVerified: new Date(),
    },
  });

  console.log('✅ Created test user:', testUser.email);
  console.log('   Email: test@lorcana.dev');
  console.log('   Password: Test123!');

  // Erstelle einen weiteren Admin-User (optional)
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@lorcana.dev' },
    update: {},
    create: {
      email: 'admin@lorcana.dev',
      name: 'Admin User',
      password: hashedPassword,
      emailVerified: new Date(),
    },
  });

  console.log('✅ Created admin user:', adminUser.email);
  console.log('   Email: admin@lorcana.dev');
  console.log('   Password: Test123!');

  console.log('\n🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
