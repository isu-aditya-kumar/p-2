export function errorHandlerMiddleware(err, req, res, next) {
  console.error(req.originalUrl, " => ", err.message);
  res
    .status(500)
    .json({ message: "Internal server error. Please try again later." });
}
