import axios from "axios";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.KANOON_API_KEY;

async function fetchData() {
  try {
    const allCases = [];

    for (let page = 0; page < 5; page++) {
      console.log(`📄 Fetching page ${page}...`);

      const params = new URLSearchParams();
      params.append(
        "formInput",
        "(GST OR goods and services tax OR customs)"
      );

      params.append("pagenum", page.toString());

      const response = await axios.post(
        "https://api.indiankanoon.org/search/",
        params,
        {
          headers: {
            Authorization: `Token ${API_KEY}`,
            Accept: "application/json",
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      const docs = response.data?.docs || [];

      console.log(`✅ ${docs.length} cases fetched`);

      allCases.push(...docs);

      // delay
      await new Promise((resolve) => setTimeout(resolve, 4000));
    }

    // remove duplicates
    const uniqueCases = Array.from(
      new Map(allCases.map((item) => [item.tid, item])).values()
    );

    console.log(`📊 Total unique cases: ${uniqueCases.length}`);

    // create backup folder
    const backupDir = path.join(process.cwd(), "storage/kanoon-backups");

    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }

    // save file
    const filePath = path.join(
      backupDir,
      `gst-backup-${Date.now()}.json`
    );

    fs.writeFileSync(
      filePath,
      JSON.stringify(uniqueCases, null, 2),
      "utf-8"
    );

    console.log(`💾 Backup saved at: ${filePath}`);
  } catch (error) {
    console.error(
      "❌ Error:",
      error.response?.data || error.message
    );
  }
}

fetchData();