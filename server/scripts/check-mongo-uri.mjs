/**
 * Safe diagnostics: verifies MONGO_URI shape and tests Atlas login (password never printed).
 * Run from project root: node server/scripts/check-mongo-uri.mjs
 * Or: cd server && node scripts/check-mongo-uri.mjs
 */
import "../config/loadEnv.js";

const uri = process.env.MONGO_URI?.trim();
if (!uri) {
  console.error("MONGO_URI is missing.");
  process.exit(1);
}

// Parse mongodb(+srv)://user:pass@host/... as https:// for WHATWG URL
const forUrl = uri.replace(/^mongodb(\+srv)?:\/\//, "https://");
let parsed;
try {
  parsed = new URL(forUrl);
} catch {
  console.error("MONGO_URI is not a valid URL (check spaces, missing ? before options).");
  process.exit(1);
}

const user = parsed.username ? decodeURIComponent(parsed.username) : "";
const hasPassword = Boolean(parsed.password);

console.log("MONGO_URI check:");
console.log("  Username:", user || "(empty — not valid for Atlas DB user)");
console.log("  Password:", hasPassword ? "present (hidden)" : "MISSING — add :password@ before host");
console.log("  Host:", parsed.hostname || "(missing)");
console.log("  DB path:", parsed.pathname?.replace(/^\//, "") || "(default)");

if (!user || !hasPassword) {
  console.error("\nAtlas expects mongodb+srv://USERNAME:PASSWORD@cluster.../dbname");
  process.exit(1);
}

console.log("\nAttempting connection...");
try {
  const mongoose = (await import("mongoose")).default;
  await mongoose.connect(uri);
  console.log("Result: OK — MongoDB accepted this username and password.");
  await mongoose.disconnect();
  process.exit(0);
} catch (e) {
  console.error("Result:", e.message);
  if (String(e.message).includes("bad auth")) {
    console.error(
      "\nCredentials are being sent, but Atlas rejected them. In Atlas → Database Access, reset this user's password and update MONGO_URI. Encode special characters in the password: @ %40, # %23, : %3A, / %2F, ? %3F"
    );
  }
  process.exit(1);
}
