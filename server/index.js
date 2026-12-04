import { createApp } from "./app.js";

const PORT = Number(process.env.PORT || 3001);

const app = createApp();

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Bundle server running on http://localhost:${PORT}`);
});
