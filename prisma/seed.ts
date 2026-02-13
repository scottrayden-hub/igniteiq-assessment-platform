import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding IgniteIQ database...\n");

  // ── Create Admin User ──────────────────────
  const adminPassword = await bcrypt.hash("igniteiq2026", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@igniteiq.com" },
    update: {},
    create: {
      name: "Scott Rayden",
      email: "admin@igniteiq.com",
      password: adminPassword,
      company: "IgniteIQ",
      role: "ADMIN",
    },
  });
  console.log(`✅ Admin user: ${admin.email} (password: igniteiq2026)`);

  // ── Create Demo Client Users + Assessments ──
  const demoClients = [
    {
      name: "Mike Johnson",
      email: "mike@comfortair.com",
      company: "Comfort Air HVAC",
      scores: { overall: 38, people: 42, data: 28, ai: 44 },
      level: "Foundation Needed",
    },
    {
      name: "Sarah Chen",
      email: "sarah@rapidflow.com",
      company: "RapidFlow Plumbing",
      scores: { overall: 55, people: 62, data: 48, ai: 56 },
      level: "Emerging",
    },
    {
      name: "Tom Rivera",
      email: "tom@peakelectric.com",
      company: "Peak Electric Co",
      scores: { overall: 67, people: 71, data: 64, ai: 68 },
      level: "Developing",
    },
    {
      name: "Amy Walsh",
      email: "amy@shieldroofing.com",
      company: "Shield Roofing",
      scores: null, // In progress
      level: null,
    },
  ];

  for (const client of demoClients) {
    const password = await bcrypt.hash("demo1234", 12);
    const user = await prisma.user.upsert({
      where: { email: client.email },
      update: {},
      create: {
        name: client.name,
        email: client.email,
        password,
        company: client.company,
        role: "CLIENT",
      },
    });

    if (client.scores) {
      await prisma.assessment.create({
        data: {
          userId: user.id,
          status: "COMPLETED",
          overallScore: client.scores.overall,
          peopleScore: client.scores.people,
          dataScore: client.scores.data,
          aiScore: client.scores.ai,
          readinessLevel: client.level!,
          completedAt: new Date(),
        },
      });
      console.log(`✅ ${client.company}: Score ${client.scores.overall} (${client.level})`);
    } else {
      await prisma.assessment.create({
        data: {
          userId: user.id,
          status: "IN_PROGRESS",
        },
      });
      console.log(`✅ ${client.company}: In Progress`);
    }
  }

  console.log("\n🎉 Seed complete!");
  console.log("\nLogin credentials:");
  console.log("  Admin:  admin@igniteiq.com / igniteiq2026");
  console.log("  Demo:   mike@comfortair.com / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
