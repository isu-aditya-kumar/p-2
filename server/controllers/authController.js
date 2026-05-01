import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userToResponse from "../mapping/userToResponse.js";

import agenda from "../services/BackgroundService.js";
import { welcomeEmail } from "../services/emailTemplates/welcomeEmail.js";

const salt = bcrypt.genSaltSync(10);

export const register = async (req, res, next) => {
  try {
    const { fname, lname, email, password } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const passwordHash = bcrypt.hashSync(password, salt);

    const user = await User.create({
      fname,
      lname,
      email,
      password: passwordHash,
    });

    await agenda.now("email sender", {
      email: email,
      content: welcomeEmail(fname, user._id.toString()),
    });

    res.status(201).json({ message: "Account created successfully." });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password, remember } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(404)
        .json({ message: "Account not found. Please register." });
    }

    if (user.status === "blocked") {
      return res.status(403).json({
        message:
          "Your account has been blocked. Contact support for assistance.",
      });
    }

    if (!user.password) {
      if (user.googleId) {
        return res.status(403).json({ message: "Please login with Google." });
      }
      return res.status(401).json({ message: "Incorrect email or password." });
    }

    const isPasswordMatch = bcrypt.compareSync(password, user.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Incorrect email or password." });
    }

    jwt.sign(
      { email, id: user._id, role: user.role },
      process.env.SECRET_KEY,
      { expiresIn: remember ? "4w" : "4h" },
      (err, token) => {
        if (err) {
          return res
            .status(500)
            .json({ message: "Failed to generate login token." });
        }

        return res
          .cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "None",
          })
          .json({
            user: userToResponse(user),
            message: "Login successful.",
          });
      }
    );
  } catch (err) {
    next(err);
  }
};

export const googleCallback = (req, res) => {
  jwt.sign(
    { email: req.user.email, id: req.user._id, role: req.user.role },
    process.env.SECRET_KEY,
    { expiresIn: "4d" },
    (err, token) => {
      if (err) {
        return res
          .status(500)
          .json({ message: "Failed to generate login token." });
      }
      return res
        .cookie("token", token, {
          httpOnly: true,
          secure: true,
          sameSite: "None",
        })
        .redirect(process.env.CLIENT_URL);
    }
  );
};

export const logout = (req, res) => {
  res
    .clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "None",
      path: "/",
    })
    .json({ message: "Logout successful." });
};
