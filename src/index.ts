import express from "express";
import validatorRouter from "./routes/validator.js";
import dotenv from "dotenv";
import logger from "./utils/logger.js";
import { unknownEndpoint } from "./utils/middleware.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";
import cors from "cors";
import morgan from "morgan";

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("tiny"));
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
dotenv.config();

const PORT = process.env.PORT;

app.get("/ping", (_req, res) => {
  logger.info("someone pinged here");
  res.send("pong");
});

app.use("/api/validate", validatorRouter);
app.use(unknownEndpoint);

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
