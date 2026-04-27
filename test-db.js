const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function test() {
  const users = await prisma.user.findMany();
  console.log("Users fetched successfully:", users);
}

test().catch(console.error).finally(() => prisma.$disconnect());
