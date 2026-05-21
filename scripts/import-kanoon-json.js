import fs from "fs";
import path from "path";
import pkg from "@prisma/client";

const { PrismaClient } = pkg;

const prisma = new PrismaClient();

async function importCases() {
  try {
    const filePath = path.join(
      process.cwd(),
      "storage/kanoon-backups",
      "gst-backup-1779283376483.json",
    );

    const rawData = fs.readFileSync(filePath, "utf-8");

    const cases = JSON.parse(rawData);

    console.log(`📊 Total JSON cases: ${cases.length}`);

    let inserted = 0;
    let skipped = 0;

    for (const item of cases) {
      // REMOVE OLD DATA
      const year = new Date(item.publishdate).getFullYear();

      if (year < 2024) {
        skipped++;
        continue;
      }

      // CHECK DUPLICATE
const existing = await prisma.caseLaw.findUnique({
  where: {
    tid: Number(item.tid),
  },
});
      if (existing) {
        console.log(`⏭ Duplicate skipped: ${item.title}`);
        skipped++;
        continue;
      }

      await prisma.caseLaw.create({
  data: {
    tid: Number(item.tid),
    title: item.title || "",
    headline: item.headline || "",
    docsource: item.docsource || "",
    publishdate: item.publishdate || "",
    category: "GST",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
});

      console.log(`✅ Inserted: ${item.title}`);

      inserted++;
    }

    console.log("\n=====================");
    console.log(`✅ Inserted: ${inserted}`);
    console.log(`⏭ Skipped: ${skipped}`);
    console.log("=====================");

    await prisma.$disconnect();
  } catch (error) {
    console.error("❌ Import Error:", error);
  }
}

importCases();
