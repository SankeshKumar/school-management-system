import express from "express";
import { payFees, getAllFees } from "../fees.controller.js";

const router = express.Router();

router.post("/pay", payFees);
router.get("/all", getAllFees);

export default router;