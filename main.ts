import {Database} from "./database.ts";
import { Application } from "./deps.ts";
import router from "./routes.ts";

const database = new Database('api', Deno.env.get("MONGO_URI")!);
await database.connect();

const app = new Application();

app.use(router.routes());
app.use(router.allowedMethods());

console.log(`Server running on 9000`);
await app.listen({ port: 9000 });