import {Database} from "./database.ts";

const database = new Database('api', Deno.env.get("MONGO_URI")!);
await database.connect();