import express from "express";
import { isAuthenticated } from "../middlewares/authentication.js";
import { searchJobs, searchUsers } from "../controllers/searchController.js";
const router = express.Router();

router.get("/jobs", isAuthenticated, searchJobs);
router.get("/users", isAuthenticated, searchUsers);

export default router;
