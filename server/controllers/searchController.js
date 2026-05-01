import Job from "../models/Job.js";
import User from "../models/User.js";
import { transformJobResponse } from "../services/JobService.js";

export const searchJobs = async (req, res, next) => {
  try {
    const { query, page = 0, limit = 20 } = req.query;
    let filters = req.query;
    
    if (!query) {
      return res.status(200).json({ jobs: [] });
    }

    const jobFilters = getFilters(filters, query);

    const skip = Number(page) * Number(limit);

    const jobs = await Job.find(jobFilters)
      .populate("postedBy", "fname lname profilePic ratings")
      .populate("categories", "name")
      .populate({
        path: "acceptedOffer",
        select: "applicant note jobType salary createdAt",
      })
      .populate({
        path: "offers",
        select: "applicant note jobType salary createdAt",
      })
      .sort({ score: { $meta: "textScore" } })
      .skip(skip)
      .limit(Number(limit));

    const total = await Job.countDocuments(jobFilters);
    const totalUsers = await User.countDocuments({ $text: { $search: query } });

    const plainJobs = await Promise.all(
      jobs.map(async (job) => await transformJobResponse(job, req.user))
    );

    res.status(200).json({
      jobs: plainJobs,
      pagination: {
        total,
        page,
        totalPages: Math.ceil(total / limit),
        hasMore: skip + jobs.length < total,
        totalUsers,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const searchUsers = async (req, res, next) => {
  try {
    const { query, page = 0, limit = 20 } = req.query;
    let filters = req.query;

    if (!query) {
      return res.status(200).json({ users: [] });
    }

    const jobFilters = getFilters(filters, query);

    const skip = Number(page) * Number(limit);

    const users = await User.find({ $text: { $search: query } })
      .select("fname lname profilePic jobTitle ratings")
      .sort({ score: { $meta: "textScore" } })
      .skip(skip)
      .limit(Number(limit));

    const totalJobs = await Job.countDocuments(jobFilters);
    const total = await User.countDocuments({
      $text: { $search: query },
    });

    res.status(200).json({
      users,
      pagination: {
        total,
        page,
        totalPages: Math.ceil(total / limit),
        hasMore: skip + users.length < total,
        totalJobs,
      },
    });
  } catch (err) {
    next(err);
  }
};

const getFilters = (filters, query) => {
  if (filters && typeof filters === "string") {
    try {
      filters = JSON.parse(filters);
    } catch (err) {
      console.error("Error parsing filters:", err);
      filters = {};
    }
  }

  const jobFilters = { $text: { $search: query } };
  if (filters) {
    console.log(filters);

    if (filters.jobType) jobFilters.jobType = filters.jobType;
    if (filters.location) jobFilters.locationName = filters.location;

    if (filters.minPrice || filters.maxPrice) {
      jobFilters.salary = {};
      if (filters.minPrice) jobFilters.salary.$gte = Number(filters.minPrice);
      if (filters.maxPrice) jobFilters.salary.$lte = Number(filters.maxPrice);
    }

    if (filters.status) jobFilters.status = filters.status;
  }
  return jobFilters;
};
