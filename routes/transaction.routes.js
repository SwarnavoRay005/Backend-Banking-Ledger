import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { createTransaction } from "../controllers/transaction.controller.js";

const transactionroutes = express.Router();

transactionroutes.post("/",authMiddleware,createTransaction)

export default transactionroutes;