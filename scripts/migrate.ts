import { migrate } from "../lib/migrate";

async function main() {
  try {
    await migrate();
    console.log("Migrasi selesai!");
  } catch (err) {
    console.error("Migrasi gagal:", err);
  } finally {
    process.exit(0);
  }
}

main();
