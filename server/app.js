import cors from "cors";
import express from "express";

import { adminRoutes } from "./routes/adminRoutes.js";
import { publicRoutes } from "./routes/publicRoutes.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api", publicRoutes);
  app.use("/api", adminRoutes);

  app.use((error, _request, response, _next) => {
    console.error(error);
    response.status(500).json({
      error: error.message || "Erro interno do servidor.",
    });
  });

  return app;
}
