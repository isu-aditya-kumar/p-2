export function handleErrorResponse(req, res, error) {
  console.log(req.originalUrl," => ", error.message);
  return res
    .status(500)
    .json({ message: "Internal server error. Please try again later." });
}
