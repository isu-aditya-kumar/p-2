export default function userDetailsToResponse(user) {
  return {
    id: user._id,
    email: user.email,
    fname: user.fname,
    lname: user.lname,
    profilePic: user.profilePic,
    joined: user.joined,
    about: user.about,
    jobTitle: user.jobTitle,
    coverPic: user.coverPic
      ? user.coverPic
      : "https://png.pngtree.com/thumb_back/fh260/background/20230408/pngtree-rainbow-curves-abstract-colorful-background-image_2164067.jpg",
    ratings: user.ratings,
  };
}
