import express from "express";
import { getPilots, createPilot } from "./pilots.controller.js";

const router = express.Router();

router.get("/", getPilots);
router.post("/", createPilot);

export default router;
