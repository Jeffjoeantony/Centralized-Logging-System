import "dotenv/config";
import express, { Request, Response } from "express";
import logger from "./config/logger";
import "./config/database"
import requestLogger from "./middleware/requestLogger";
import { errorHandler } from "./middleware/errorLogger";
import adminRoutes from "./routes/adminRoutes";
import userRoutes from "./routes/userRoutes";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(requestLogger);

app.use("/admin", adminRoutes);
app.use("/api", userRoutes);

app.get("/health", (req: Request, res: Response) => {
  res.json({
    message: "OK",
  });
});

app.get("/error", (req, res) => {
  throw new Error("Test error");
});

app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});