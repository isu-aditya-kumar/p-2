import { getStorage } from "firebase-admin/storage";
import admin from "firebase-admin";

export const uploadImages = async (files, folder) => {
  const bucket = getStorage().bucket();
  const uploadPromises = files.map((file) => {
    return new Promise((resolve, reject) => {
      const fileName = `${folder}/${Date.now()}_${file.originalname}`;
      const fileUpload = bucket.file(fileName);

      const blobStream = fileUpload.createWriteStream({
        metadata: {
          contentType: file.mimetype,
        },
      });

      blobStream.on("error", (err) => {
        reject(err);
      });

      blobStream.on("finish", async () => {
        try {
          await fileUpload.makePublic();
          resolve(fileUpload.publicUrl());
        } catch (error) {
          reject(error);
        }
      });

      blobStream.end(file.buffer);
    });
  });

  return Promise.all(uploadPromises);
};

export const deleteFileFromUrl = async (fileUrl) => {
  const bucket = admin.storage().bucket();
  try {
    // Decode URL to handle special characters like %20 (space) and %2F (slashes)
    const decodedUrl = decodeURIComponent(fileUrl);

    // Extract the file path correctly (for Firebase Storage URLs)
    let filePath = "";
    if (decodedUrl.includes("firebasestorage.googleapis.com")) {
      const matches = decodedUrl.match(/\/o\/(.*?)(\?|$)/);
      if (!matches || matches.length < 2) {
        throw new Error(
          "Invalid Firebase Storage URL: Cannot extract file path."
        );
      }
      filePath = matches[1]; // Extracted file path from standard Firebase Storage URL
    } else if (decodedUrl.includes("storage.googleapis.com")) {
      // Handle Google Cloud Storage direct URLs
      filePath = decodedUrl.split(".app/")[1]; // Extract path after the domain
    } else {
      return; // Invalid URL, return without deleting, probably a google account image link
    }

    if (!filePath) {
      throw new Error("File path is empty. Make sure the URL is correct.");
    }

    const file = bucket.file(filePath);

    // Check if file exists
    const [exists] = await file.exists();

    if (!exists) {
      return;
    }

    // Delete the file
    await file.delete();
  } catch (error) {
    console.error("Error deleting file:", error.message);
  }
};
