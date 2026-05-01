import Job from "../models/Job.js";
import Offer from "../models/Offer.js";
import { jobApplicationEmail } from "../services/emailTemplates/jobApplicationEmail.js";
import agenda from "../services/BackgroundService.js";
import { newOfferEmail } from "../services/emailTemplates/newOfferEmail.js";
import { offerAcceptedEmail } from "../services/emailTemplates/offerAcceptedEmail.js";

export const applyToJob = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { note, jobType, salary } = req.body;
    if (!id) {
      return res.status(400).json({ message: "Job ID is required" });
    }
    const job = await Job.findById(id)
      .populate("offers", "applicant")
      .populate("postedBy", "fname email");
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    if (job.postedBy._id.toString() === req.user._id.toString()) {
      return res
        .status(400)
        .json({ message: "You cannot apply to your own job" });
    }
    const existingOffer = job.offers.find(
      (offer) => offer.applicant.toString() === req.user._id.toString()
    );
    if (existingOffer) {
      return res
        .status(400)
        .json({ message: "You have already applied to this job" });
    }
    const newOffer = new Offer({
      note,
      jobType,
      salary,
      applicant: req.user._id,
      job: id,
    });
    const savedOffer = await newOffer.save();
    job.offers.push(savedOffer._id);
    await job.save();

    const populatedOffer = await Offer.findById(savedOffer._id).populate(
      "applicant",
      "fname lname profilePic ratings"
    );

    //email notify
    await agenda.now("email sender", {
      email: req.user.email,
      content: jobApplicationEmail(
        req.user.fname,
        job.title,
        job.postedBy.fname,
        job._id
      ),
    });
    await agenda.now("email sender", {
      email: job.postedBy.email,
      content: newOfferEmail(
        job.postedBy.fname,
        job.title,
        req.user.fname,
        job._id,
        {
          note,
          jobType,
          salary,
        }
      ),
    });

    res
      .status(200)
      .json({ message: "Applied to job successfully", offer: populatedOffer });
  } catch (err) {
    next(err);
  }
};

export const cancelSubmission = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Job ID is required" });
    }
    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Find the offer directly instead of using the populated offers array
    const offer = await Offer.findOne({
      job: id,
      applicant: req.user._id,
    });

    if (!offer) {
      return res
        .status(400)
        .json({ message: "You have not applied to this job" });
    }

    // Remove offer ID from job.offers array
    await Job.findByIdAndUpdate(id, {
      $pull: { offers: offer._id },
    });

    // Delete the offer
    await Offer.findByIdAndDelete(offer._id);

    res.status(200).json({
      message: "Application cancelled successfully",
      offerId: offer._id,
    });
  } catch (err) {
    next(err);
  }
};

export const acceptOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { offerId } = req.body;
    if (!id || !offerId) {
      return res
        .status(400)
        .json({ message: "Job ID and Offer ID are required" });
    }

    const job = await Job.findById(id).populate("postedBy", "fname email");
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy._id.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You are not authorized to accept this offer" });
    }

    if (job.acceptedOffer) {
      return res
        .status(400)
        .json({ message: "An offer has already been accepted for this job" });
    }

    const offer = await Offer.findById(offerId).populate(
      "applicant",
      "fname email"
    );
    if (!offer) {
      return res.status(404).json({ message: "Offer not found" });
    }

    // Update the job to set the accepted offer
    job.acceptedOffer = offer._id;
    job.status = "in-progress";
    await job.save();

    //email notify
    await agenda.now("email sender", {
      email: offer.applicant.email,
      content: offerAcceptedEmail(
        offer.applicant.fname,
        job.title,
        req.user.fname,
        job._id
      ),
    });

    res.status(200).json({ message: "Offer accepted successfully" });
  } catch (err) {
    next(err);
  }
};
