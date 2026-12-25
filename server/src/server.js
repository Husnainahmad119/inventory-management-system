import "dotenv/config";
import cors from "cors";
import express from "express";
import healthRouter from "./routes/health.routes.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());

app.use("/api/health", healthRouter);

app.get("/", (req, res) => {
  res.send("Inventory API is running");
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
