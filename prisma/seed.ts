import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const restaurant = await prisma.restaurant.upsert({
    where: { slug: 'restaurante-demo' },
    update: {},
    create: {
      name: 'Restaurante Demo',
      slug: 'restaurante-demo',
      email: 'demo@restaurante.com',
      phone: '85999999999',
    },
  });

  const passwordHash = await bcrypt.hash('admin123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@restaurante.com' },
    update: {},
    create: {
      name: 'Administrador Demo',
      email: 'admin@restaurante.com',
      passwordHash,
      role: UserRole.TENANT_ADMIN,
      restaurantId: restaurant.id,
    },
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
