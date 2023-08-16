import { hash } from "argon2";
import { prisma } from "@/server/db";

async function main() {
  const hashedPassword = await hash("admin@123");

  await prisma.user.upsert({
    where: { email: "admin@saannepal.com" },
    create: {
      name: "Admin",
      username: "admin@saannepal.com",
      email: "admin@saannepal.com",
      password: hashedPassword,
      emailVerified: new Date(),
      role: "admin",
    },
    update: {},
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
