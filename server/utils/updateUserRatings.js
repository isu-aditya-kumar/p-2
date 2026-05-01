import Job from "../models/Job.js";
import User from "../models/User.js";

export const updateUserRatings = async (userId) => {
  try {
    const employerJobs = await Job.find({ postedBy: userId, status: "closed" })
      .populate("employeeReview")
      .select("employeeReview");

    const employeeJobs = await Job.find({ acceptedOffer: { $ne: null } })
      .populate({
        path: "acceptedOffer",
        populate: {
          path: "applicant",
          select: "_id",
        },
      })
      .populate("employerReview")
      .select("acceptedOffer employerReview");

    const userAsEmployeeJobs = employeeJobs.filter(
      (job) =>
        job.acceptedOffer?.applicant?._id.toString() === userId.toString()
    );

    const employerReviews = employerJobs
      .map((job) => job.employeeReview)
      .filter((review) => review?.rate);

    const employerRatingSum = employerReviews.reduce(
      (sum, review) => sum + review.rate,
      0
    );
    const employerRatingCount = employerReviews.length;
    const employerRating =
      employerRatingCount > 0 ? employerRatingSum / employerRatingCount : 0;

    const employeeReviews = userAsEmployeeJobs
      .map((job) => job.employerReview)
      .filter((review) => review?.rate);

    const employeeRatingSum = employeeReviews.reduce(
      (sum, review) => sum + review.rate,
      0
    );
    const employeeRatingCount = employeeReviews.length;
    const employeeRating =
      employeeRatingCount > 0 ? employeeRatingSum / employeeRatingCount : 0;

    const totalReviews = employerRatingCount + employeeRatingCount;
    const totalSum = employerRatingSum + employeeRatingSum;
    const overallRating = totalReviews > 0 ? totalSum / totalReviews : 0;

    await User.findByIdAndUpdate(userId, {
      ratings: {
        employer: {
          average: Math.round(employerRating * 10) / 10,
          count: employerRatingCount,
        },
        employee: {
          average: Math.round(employeeRating * 10) / 10,
          count: employeeRatingCount,
        },
        overall: {
          average: Math.round(overallRating * 10) / 10,
          count: totalReviews,
        },
      },
    });
  } catch (error) {
    console.error("Error updating user ratings:", error);
  }
};
