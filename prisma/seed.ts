import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is required for seeding');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const outletName = process.env.SEED_OUTLET_NAME || 'Outlet Utama';
  const email = process.env.SEED_OWNER_EMAIL || 'owner@fnbpos.local';
  const password = process.env.SEED_OWNER_PASSWORD || 'Password123!';

  const outlet =
    (await prisma.outlet.findFirst({ where: { name: outletName } })) ??
    (await prisma.outlet.create({ data: { name: outletName } }));

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name: 'Owner',
      email,
      passwordHash,
      role: Role.OWNER,
      outletId: outlet.id,
    },
  });

  console.log('Seed complete');
  console.log(`Owner login: ${email} / ${password}`);
  console.log(`Outlet: ${outlet.name} (${outlet.id})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
