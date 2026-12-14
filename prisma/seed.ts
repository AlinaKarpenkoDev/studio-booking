import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.booking.deleteMany();
  await prisma.studio.deleteMany();
  await prisma.studio.createMany({
    data: [
      {
        name: "Loft Studio",
        description: "Spacious loft with panoramic windows and natural light.",
        pricePerHour: 50,
        imageUrl:
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
      },
      {
        name: "Cyclorama Pro",
        description:
          "Professional white cyclorama for commercial and portrait photography.",
        pricePerHour: 85,
        imageUrl:
          "https://images.unsplash.com/photo-1526040652367-ac003a0475fe?auto=format&fit=crop&w=1000&q=80",
      },
      {
        name: "Podcast & Audio Room",
        description:
          "Soundproof room with 4 Shure SM7B microphones and video switcher.",
        pricePerHour: 65,
        imageUrl:
          "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80",
      },
      {
        name: "Cinema Lighting Kit (Aputure)",
        description:
          "Complete continuous lighting setup for commercial video shoots.",
        pricePerHour: 40,
        imageUrl:
          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80",
      },
    ],
    skipDuplicates: true,
  });

  console.log("Test studios seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
