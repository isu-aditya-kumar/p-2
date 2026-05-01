export default function userToResponse(user) {
  return {
    id: user._id,
    email: user.email,
    fname: user.fname,
    lname: user.lname,
    role: user.role,
    profilePic: user.profilePic,
  };
}
