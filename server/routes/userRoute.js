import express from "express";
import multer from "multer";
import { authenticateUser } from "../middlewares/authentication.js";
import validateDto from "../middlewares/dtoValidation.js";
import userDetailsDto from "../dtos/userDetailsDto.js";
import {
  getCurrentUser,
  getUserDetails,
  updateUser,
  uploadProfilePic,
  uploadCoverPic,
  deleteAccount,
} from "../controllers/userController.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get("/", authenticateUser, getCurrentUser);
router.get("/:id/details", getUserDetails);
router.put("/", validateDto(userDetailsDto), authenticateUser, updateUser);
router.post(
  "/profilePic",
  authenticateUser,
  upload.array("image", 1),
  uploadProfilePic
);
router.post(
  "/coverPic",
  authenticateUser,
  upload.array("image", 1),
  uploadCoverPic
);
router.delete("/", authenticateUser, deleteAccount);

export default router;
