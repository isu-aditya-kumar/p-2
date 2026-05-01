import api from "./api";
import { JobFormData } from "../Types/JobFormType";

const jobService = {
  // Get job by ID
  getJobById: (id: string) => {
    return api.get(`/job/${id}`);
  },

  // Get all jobs for a specific user
  getJobsByUser: (userId: string, limit?: number) => {
    const limitParam = limit ? `?limit=${limit}` : "";
    return api.get(`/job/all/${userId}${limitParam}`);
  },

  getJobsBySelectedOfferApplicant: (userId: string, limit?: number) => {
    const limitParam = limit ? `?limit=${limit}` : "";
    return api.get(`/job/selected-offers/${userId}${limitParam}`);
  },

  // Create a new job
  createJob: (jobData: JobFormData, images: File[], categories: string[]) => {
    const formData = new FormData();

    // Add job details
    formData.append("title", jobData.title);
    formData.append("description", jobData.description);
    formData.append("salary", jobData.price.toString());
    formData.append("jobType", jobData.jobType);
    formData.append("isNegotiable", jobData.isNegotiable.toString());
    formData.append("location", jobData.location);
    formData.append("locationName", jobData.locationName);
    formData.append("latitude", jobData.coordinates.lat.toString());
    formData.append("longitude", jobData.coordinates.lng.toString());

    // Add categories
    categories.forEach((category, index) => {
      formData.append(`categories[${index}]`, category);
    });

    // Add images
    if (images.length > 0) {
      images.forEach((image) => {
        formData.append("images", image);
      });
    }

    return api.post("/job/", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  // Update an existing job
  updateJob: (
    jobId: string,
    jobData: JobFormData,
    newImages: File[],
    existingImages: string[],
    categories: string[]
  ) => {
    const formData = new FormData();

    // Add job details
    formData.append("title", jobData.title);
    formData.append("description", jobData.description);
    formData.append("salary", jobData.price.toString());
    formData.append("jobType", jobData.jobType);
    formData.append("isNegotiable", jobData.isNegotiable.toString());
    formData.append("location", jobData.location);
    formData.append("locationName", jobData.locationName);
    formData.append("latitude", jobData.coordinates.lat.toString());
    formData.append("longitude", jobData.coordinates.lng.toString());

    // Add categories
    categories.forEach((category, index) => {
      formData.append(`categories[${index}]`, category);
    });

    // Add new images
    if (newImages.length > 0) {
      newImages.forEach((image) => {
        formData.append("images", image);
      });
    }

    // Add existing images
    if (existingImages.length > 0) {
      existingImages.forEach((image, index) => {
        formData.append(`existingImages[${index}]`, image);
      });
    }

    return api.put(`/job/${jobId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  // Delete a job
  deleteJob: (jobId: string) => {
    return api.delete(`/job/${jobId}`);
  },

  // Analyze job to get suggested categories
  analyzeJob: (title: string, description: string) => {
    return api.post("/job/analyze", { title, description });
  },

  //apply to job
  applyToJob: (
    jobId: string,
    payload: { note: string; jobType: string; salary: number }
  ) => {
    return api.post(`/job/${jobId}/apply`, payload);
  },

  cancelApplication: (jobId: string) => {
    return api.delete(`/job/${jobId}/apply`);
  },

  acceptOffer: (jobId: string, offerId: string) => {
    return api.post(`/job/${jobId}/accept-offer`, { offerId });
  },

  addReview: (id: string, payload: { rate: number; comment: string }) => {
    return api.post(`/job/${id}/review`, payload);
  },

  updateReview: (id: string, payload: { rate: number; comment: string }) => {
    return api.put(`/job/${id}/review`, payload);
  },
};

export default jobService;
