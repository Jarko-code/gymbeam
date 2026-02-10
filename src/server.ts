import express from "express";
import pickingRouter from "./routes/picking.route.js";

export function createServer() {
    const app = express();

    app.use(express.json());
    app.use("/picking", pickingRouter);

    app.use((err: any, _req: any, res: any, _next: any) => {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    });

    return app;
}
