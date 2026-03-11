import { config } from "dotenv";

// Load env before creating DB client (ESM hoists imports, so we load here and use dynamic import below)
config({ path: ".env.local" });
config();

const tariffRows = [
  { name: "Honda", model: "Activa 4G", bookingPrice: 19, kmLimit: 5, excessKmCharges: 4.0, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/HONDA_ACTIVA_4G.png" },
  { name: "Yamaha", model: "Ray ZR", bookingPrice: 20, kmLimit: 10, excessKmCharges: 5.0, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/YAMAHA_RAY_ZR.png" },
  { name: "Honda", model: "Dio", bookingPrice: 20, kmLimit: 10, excessKmCharges: 5.0, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/HONDA_DIO.png" },
  { name: "TVS", model: "Apache RTR 180", bookingPrice: 39, kmLimit: 10, excessKmCharges: 5.0, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/TVS_APACHE_RTR_180.png" },
  { name: "Bajaj", model: "Pulsar 150 Neon", bookingPrice: 30, kmLimit: 10, excessKmCharges: 5.0, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/BAJAJ_PULSAR_150_NEON.png" },
  { name: "Yamaha", model: "FZ", bookingPrice: 32, kmLimit: 10, excessKmCharges: 5.0, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/YAMAHA_FZ.png" },
  { name: "Honda", model: "Hornet 160", bookingPrice: 32, kmLimit: 10, excessKmCharges: 5.5, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/HONDA_HORNET_160.png" },
  { name: "Royal Enfield", model: "Classic 350", bookingPrice: 47, kmLimit: 12, excessKmCharges: 5.5, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/ROYAL_ENFIELD_CLASSIC_350.png" },
  { name: "Royal Enfield", model: "Himalayan", bookingPrice: 47, kmLimit: 12, excessKmCharges: 5.5, image: "https://vintagemotors-images.s3.ap-south-1.amazonaws.com/ROYAL_ENFIELD_HIMALAYAN.png" },
];

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error("Seed failed: DATABASE_URL is not set. Add it to .env.local (see .env.example).");
    process.exit(1);
  }
  const { db } = await import("./index");
  const { tariff } = await import("./schema");
  console.log("Seeding tariff...");
  await db.insert(tariff).values(tariffRows);
  console.log("Seeded", tariffRows.length, "tariff rows.");
  process.exit(0);
}

seed().catch((err) => {
  const cause = err?.cause?.code ?? err?.code;
  if (cause === "ECONNREFUSED") {
    console.error("Seed failed: Cannot connect to the database (ECONNREFUSED).");
    console.error("Check that DATABASE_URL in .env.local is correct and use Session mode (port 5432) for Supabase.");
  } else {
    console.error("Seed failed:", err);
  }
  process.exit(1);
});
