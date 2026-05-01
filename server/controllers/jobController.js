import Job from "../models/Job.js";
import Categories from "../models/Categories.js";
import {  uploadImages } from "../services/ImageUploader.js";
import { jobAnalyzer } from "../services/AiModel.js";
import { transformJobResponse } from "../services/JobService.js";
import agenda from "../services/BackgroundService.js";

export const createJob = async (req, res, next) => {
  try {
    const {
      title,
      description,
      location,
      locationName,
      salary,
      jobType,
      latitude,
      longitude,
      isNegotiable,
      categories,
    } = req.body;

    const images = await uploadImages(req.files, "jobImages");

    const categoryIds = await processCategoriesAndGetIds(categories);

    const job = await Job.create({
      title,
      description,
      location,
      locationName,
      salary,
      jobType,
      latitudes: latitude,
      longitutes: longitude,
      isNegotiable,
      postedBy: req.user._id,
      categories: categoryIds,
      images,
    });

    res.status(201).json({ id: job._id });
  } catch (err) {
    next(err);
  }
};

export const editJobById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Job ID is required" });
    }
    var job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You are not authorized to edit this job" });
    }
    const {
      title,
      description,
      location,
      locationName,
      salary,
      jobType,
      latitude,
      longitude,
      isNegotiable,
      categories,
      existingImages,
    } = req.body;

    const images = await uploadImages(req.files, "jobImages");
    const categoryIds = await processCategoriesAndGetIds(categories);

    //update images with new images and existing images (some of existingImages can be deleted)
    if (existingImages) images.push(...existingImages);

    await Job.findByIdAndUpdate(id, {
      title,
      description,
      location,
      locationName,
      salary,
      jobType,
      latitudes: latitude,
      longitutes: longitude,
      isNegotiable,
      categories: categoryIds,
      images,
    });

    const updatedJob = await Job.findById(id)
      .populate("postedBy", "fname lname profilePic ratings")
      .populate("categories", "name")
      .populate("employeeReview", "rate comment createdAt")
      .populate("employerReview", "rate comment createdAt")
      .populate({
        path: "acceptedOffer",
        populate: {
          path: "applicant",
          select: "fname lname profilePic ratings",
        },
        select: "applicant note jobType salary createdAt",
      })
      .populate({
        path: "offers",
        populate: {
          path: "applicant",
          select: "fname lname profilePic ratings",
        },
        select: "applicant note jobType salary createdAt",
      });

    return res.status(200).json(updatedJob);
  } catch (err) {
    next(err);
  }
};

export const analyzeJob = async (req, res, next) => {
  try {
    const { description, title } = req.body;
    const categories = await Categories.find();
    const result = await jobAnalyzer.sendMessage(
      `post title: ${title}\ndescription: ${description}\npreviousJobTitles: ${categories}`
    );
    res.status(200).json(JSON.parse(result?.response?.text()));
  } catch (err) {
    next(err);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id)
      .populate("postedBy", "fname lname profilePic ratings")
      .populate("categories", "name")
      .populate("employeeReview", "rate comment createdAt")
      .populate("employerReview", "rate comment createdAt")
      .populate({
        path: "acceptedOffer",
        populate: {
          path: "applicant",
          select: "fname lname profilePic ratings",
        },
        select: "applicant note jobType salary createdAt",
      })
      .populate({
        path: "offers",
        populate: {
          path: "applicant",
          select: "fname lname profilePic ratings",
        },
        select: "applicant note jobType salary createdAt",
      });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    var plainJob = await transformJobResponse(job, req.user);

    res.status(200).json(plainJob);
  } catch (err) {
    next(err);
  }
};

export const getJobsByUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const limit = parseInt(req.query.limit);
    var query;
    query = Job.find({ postedBy: userId })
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
      .sort({ createdAt: -1 });

    if (!isNaN(limit) && limit > 0) {
      query.limit(limit);
    }

    const jobs = await query.exec();

    const plainJobs = await Promise.all(
      jobs.map(async (job) => await transformJobResponse(job, req.user))
    );

    res.status(200).json(plainJobs);
  } catch (err) {
    next(err);
  }
};

export const getJobsBySelectedOfferApplicant = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const limit = parseInt(req.query.limit);
    var query = Job.find({ acceptedOffer: { $ne: null } })
      .populate("postedBy", "fname lname profilePic ratings")
      .populate("categories", "name")
      .populate({
        path: "acceptedOffer",
        select: "applicant",
      })
      .populate({
        path: "offers",
        select: "applicant",
      })
      .sort({ createdAt: -1 });

    if (!isNaN(limit) && limit > 0) {
      query.limit(limit);
    }

    const jobs = await query.exec();

    const filteredJobs = jobs.filter(
      (job) =>
        job.acceptedOffer &&
        job.acceptedOffer.applicant &&
        job.acceptedOffer.applicant._id.toString() === userId.toString()
    );

    const plainJobs = await Promise.all(
      filteredJobs.map(async (job) => await transformJobResponse(job, req.user))
    );

    res.status(200).json(plainJobs);
  } catch (err) {
    next(err);
  }
};

export const deleteJob = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Job ID is required" });
    }
    var job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this job" });
    }

    // trigger background task to delete job images
    if (job.images) {
      await agenda.now("delete job images", { images: job.images });
    }

    await Job.findByIdAndDelete(id);
    res.status(201).json({ message: "Job deleted successfully" });
  } catch (err) {
    next(err);
  }
};

const processCategoriesAndGetIds = async (categories) => {
  return await Promise.all(
    categories.map(async (categoryName) => {
      let category = await Categories.findOne({ name: categoryName });
      if (!category) {
        category = await Categories.create({ name: categoryName });
      }
      return category._id;
    })
  );
};
