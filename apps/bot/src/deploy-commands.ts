import { config } from "dotenv";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "./env";
import { registerGuildCommands } from "./register";

const here = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.resolve(here, "../.env") });

const env = loadEnv();
await registerGuildCommands(env);
console.log(`Registered /checkin on guild ${env.DISCORD_GUILD_ID}.`);
