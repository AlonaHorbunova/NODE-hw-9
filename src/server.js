import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

const startServer = () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/", (req, res) => res.send("Я родился!"));

  app.use("/api/auth", authRoutes);
  app.use("/api/user", userRoutes);

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => console.log(`Сервер запущен на порту ${port}`));
};
export default startServer;
