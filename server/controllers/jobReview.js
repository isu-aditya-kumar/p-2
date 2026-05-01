import Job from "../models/Job.js";
import Review from "../models/Review.js";
import agenda from "../services/BackgroundService.js";
import { jobCompletedEmail } from "../services/emailTemplates/jobCompletedEmail.js";
import { reviewReceivedEmail } from "../services/emailTemplates/reviewReceivedEmail.js";

export const addReview = async (req, res, next) => {
  try {
    const { rate, comment } = req.body;
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Job ID is required" });
    }

    const job = await Job.findById(id)
      .populate("postedBy", "fname email")
      .populate({
        path: "acceptedOffer",
        select: "applicant",
        populate: {
          path: "applicant",
          select: "fname email",
        },
      });
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.acceptedOffer === null) {
      return res.status(400).json({ message: "Job has no accepted offer" });
    }

    // Determine if user is employer or employee
    const isEmployer = job.postedBy._id.toString() === req.user._id.toString();

    // Check if user has already submitted a review
    if (isEmployer && job.employerReview) {
      return res
        .status(400)
        .json({ message: "You have already submitted a review for this job" });
    } else if (!isEmployer && job.employeeReview) {
      return res
        .status(400)
        .json({ message: "You have already submitted a review for this job" });
    }

    // Create a new Review document
    const review = new Review({
      rate,
      comment,
      postedBy: req.user._id,
      job: id,
    });

    // Save the review document
    const savedReview = await review.save();

    var rateUserId;
    let reviewedUser;
    let reviewedUserEmail;

    // Update the job with a reference to the review
    if (isEmployer) {
      job.employerReview = savedReview._id;
      rateUserId = job.acceptedOffer.applicant._id;
      reviewedUser = job.acceptedOffer.applicant.fname;
      reviewedUserEmail = job.acceptedOffer.applicant.email;
    } else {
      job.employeeReview = savedReview._id;
      rateUserId = job.postedBy;
      reviewedUser = job.postedBy.fname;
      reviewedUserEmail = job.postedBy.email;
    }

    if (job.employeeReview && job.employerReview) {
      job.status = "closed"; // Close the job if both reviews are present
    }

    await job.save();

    // Trigger background job to update user ratings
    await agenda.now("update user ratings", { userId: rateUserId });

    // Send review notification email
    await agenda.now("email sender", {
      email: reviewedUserEmail,
      content: reviewReceivedEmail(
        reviewedUser,
        job.title,
        rate,
        req.user.fname,
        id
      ),
    });

    if (job.status === "closed") {
      // Send to employer
      await agenda.now("email sender", {
        email: job.postedBy.email,
        content: jobCompletedEmail(
          job.postedBy.fname,
          job.title,
          job._id.toString()
        ),
      });

      // Send to employee
      await agenda.now("email sender", {
        email: job.acceptedOffer.applicant.email,
        content: jobCompletedEmail(
          job.acceptedOffer.applicant.fname,
          job.title,
          job._id.toString()
        ),
      });
    }

    res.status(201).json({
      message: "Review added successfully",
      review: savedReview,
    });
  } catch (err) {
    next(err);
  }
};

export const updateReviewById = async (req, res, next) => {
  try {
    const { rate, comment } = req.body;
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Review ID is required" });
    }

    const review = await Review.findById(id).populate({
      path: "job",
      select: "postedBy acceptedOffer",
      populate: {
        path: "acceptedOffer",
        select: "applicant",
      },
    });
    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Check if the user is the author of the review
    if (review.postedBy.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You can only update your own review" });
    }

    // Update the review fields
    review.rate = rate;
    review.comment = comment;

    const updatedReview = await review.save();

    var rateUserId;
    if (review.job.postedBy.toString() === req.user._id.toString()) {
      // User is the employer
      rateUserId = review.job.acceptedOffer.applicant;
    } else {
      // User is the employee
      rateUserId = review.job.postedBy;
    }
    // Trigger background job to update user ratings
    await agenda.now("update user ratings", { userId: rateUserId });

    res.status(200).json({
      message: "Review updated successfully",
      review: updatedReview,
    });
  } catch (err) {
    next(err);
  }
};
