import { createServer } from "./server.js";

const PORT = 3000;

const app = createServer();

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
