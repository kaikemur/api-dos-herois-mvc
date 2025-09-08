import express from "express";
import { getALLViloes } from "../controllers/viloesControllers.js";

const router = express.Router();


router.get("/", getALLViloes);

export default router;
