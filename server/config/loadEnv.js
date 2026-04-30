import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Project root .env (server/config -> .. -> ..)
dotenv.config({ path: path.join(__dirname, "..", "..", ".env") });
// Fallback: server/.env
dotenv.config({ path: path.join(__dirname, "..", ".env") });
