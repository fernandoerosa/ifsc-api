import { Router } from "./deps.ts";

const router = new Router();

router.get("/api/v1/hello", (context) => {
    context.response.body = { success: true, msg: "Hello World" };
});

router.post("/api/v1/data", async (context) => {
    const body = await context.request.body.json();
    context.response.body = { success: true, received: body };
});

export default router;