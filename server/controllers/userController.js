import { deleteFileFromUrl, uploadImages } from "../services/ImageUploader.js";
import User from "../models/User.js";
import Job from "../models/Job.js";
import userDetailsToResponse from "../mapping/userDetailsToResponse.js";
import userToResponse from "../mapping/userToResponse.js";

export const getCurrentUser = (req, res) => {
  return res.status(200).json(userToResponse(req.user));
};

export const getUserDetails = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(userDetailsToResponse(user));
  } catch (e) {
    next(e);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const user = req.user;
    const { fName, lName, about, jobTitle } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { $set: { fname: fName, lname: lName, about, jobTitle } },
      { new: true }
    );

    res.status(200).json(userDetailsToResponse(updatedUser));
  } catch (e) {
    next(e);
  }
};

export const uploadProfilePic = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No image uploaded." });
    }

    const image = await uploadImages(req.files, "profilePics");
    const user = req.user;

    if (user.profilePic) {
      await deleteFileFromUrl(user.profilePic);
    }

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { $set: { profilePic: image[0] } },
      { new: true }
    );

    res.status(200).json({ url: updatedUser.profilePic });
  } catch (e) {
    next(e);
  }
};

export const uploadCoverPic = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No image uploaded." });
    }

    const image = await uploadImages(req.files, "coverPics");
    const user = req.user;

    if (user.coverPic) {
      await deleteFileFromUrl(user.coverPic);
    }

    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { $set: { coverPic: image[0] } },
      { new: true }
    );

    res.status(200).json({ url: updatedUser.coverPic });
  } catch (e) {
    next(e);
  }
};

export const deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Find the user
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found." });

    // Delete profile and cover pics
    if (user.profilePic) await deleteFileFromUrl(user.profilePic);
    if (user.coverPic) await deleteFileFromUrl(user.coverPic);

    // Delete all jobs posted by the user
    const jobs = await Job.find({ postedBy: userId });
    for (const job of jobs) {
      if (job.images && job.images.length > 0) {
        for (const imageUrl of job.images) {
          await deleteFileFromUrl(imageUrl);
        }
      }
    }
    await Job.deleteMany({ postedBy: userId });

    // Delete user from DB
    await User.findByIdAndDelete(userId);

    // Clear the auth cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "None",
      path: "/",
    });

    res
      .status(200)
      .json({ message: "Account and related data deleted successfully." });
  } catch (err) {
    next(err);
  }
};
