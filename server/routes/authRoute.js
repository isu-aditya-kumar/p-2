import express from "express";
import passport from "passport";
import validateDto from "../middlewares/dtoValidation.js";
import registerDto from "../dtos/registerDto.js";
import loginDto from "../dtos/loginDto.js";
import {
  register,
  login,
  logout,
  googleCallback,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", validateDto(registerDto), register);
router.post("/login", validateDto(loginDto), login);

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    session: false,
  }),
  googleCallback
);

router.post("/logout", logout);

export default router;
