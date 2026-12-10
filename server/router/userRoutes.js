import express from "express";

import {
    registerUser,
    login,
    getUser,
    logout,
    forgetPassword,
    resetPassword
} from "../controllers/userController.js";
import { isAuthenticated } from "../middleware/userMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", login);

router.get("/me",isAuthenticated, getUser);

router.get("/logout",isAuthenticated, logout);

router.post("/password/forgot", forgetPassword);

router.put("/password/reset/:token", resetPassword);

export default router;