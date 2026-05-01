import api from "./api";

const userService = {
  getUser: () => {
    return api.get("/user");
  },
  getUserById: (id: string) => {
    return api.get(`/user/${id}/details`);
  },
  updateUser: (data: {
    fName: string;
    lName: string;
    about: string;
    jobTitle: string;
  }) => {
    return api.put("/user", data);
  },
  updateProfilePic: (imageFile: Blob) => {
    const formData = new FormData();
    formData.append("image", imageFile, "profile-pic.png");

    return api.post("/user/profilePic", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  updateCoverPic: (file: Blob) => {
    const formData = new FormData();
    formData.append("image", file, "cover-pic.png");

    return api.post("/user/coverPic", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  deleteAccount: () => {
    return api.delete("/user");
  },
};

export default userService;
