import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes.js";
import pilotRoutes from "./modules/pilots/pilots.routes.js";
import chatRoutes from "./modules/chat/chat.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/pilots", pilotRoutes);
app.use("/chat", chatRoutes);

export default app;
