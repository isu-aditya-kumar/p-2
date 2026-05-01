import express from "express";
import multer from "multer";
import {
  authenticateUser,
  isAuthenticated,
} from "../middlewares/authentication.js";
import validateDto from "../middlewares/dtoValidation.js";
import jobDto from "../dtos/jobDto.js";
import editJobDto from "../dtos/editJobDto.js";
import applyJobDto from "../dtos/applyJobDto.js";
import acceptOfferDto from "../dtos/acceptOfferDto.js";
import reviewDto from "../dtos/reviewDto.js";

import {
  createJob,
  analyzeJob,
  getJobById,
  getJobsByUser,
  editJobById,
  deleteJob,
  getJobsBySelectedOfferApplicant,
} from "../controllers/jobController.js";

import {
  acceptOffer,
  applyToJob,
  cancelSubmission,
} from "../controllers/jobOffer.js";
import { addReview, updateReviewById } from "../controllers/jobReview.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Root job routes
router.post(
  "/",
  authenticateUser,
  upload.array("images", 5),
  validateDto(jobDto),
  createJob
);

// Job analysis endpoint
router.post("/analyze", authenticateUser, analyzeJob);

// Jobs by user
router.get("/all/:userId", isAuthenticated, getJobsByUser);

// Jobs by selected offer applicant
router.get(
  "/selected-offers/:userId",
  isAuthenticated,
  getJobsBySelectedOfferApplicant
);

// Specific job endpoints
router
  .route("/:id")
  .get(isAuthenticated, getJobById)
  .put(
    authenticateUser,
    upload.array("images", 5),
    validateDto(editJobDto),
    editJobById
  )
  .delete(authenticateUser, deleteJob);

// Job application endpoints
router
  .route("/:id/apply")
  .post(authenticateUser, validateDto(applyJobDto), applyToJob)
  .delete(authenticateUser, cancelSubmission);

// Job offer acceptance
router.post(
  "/:id/accept-offer",
  authenticateUser,
  validateDto(acceptOfferDto),
  acceptOffer
);

// Job review
router
  .route("/:id/review")
  .post(authenticateUser, validateDto(reviewDto), addReview)
  .put(authenticateUser, validateDto(reviewDto), updateReviewById);


export default router;
