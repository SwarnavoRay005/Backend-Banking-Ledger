import express from "express";
import {authMiddleware} from "../middleware/auth.middleware.js"
import {createAccountController, getAccountbalance} from "../controllers/account.controller.js"

const router = express.Router();

router.post("/",authMiddleware,createAccountController)
router.get("/balance/:accountID",authMiddleware,getAccountbalance)


export default router;