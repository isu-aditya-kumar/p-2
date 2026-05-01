import { mainLayout } from "./layouts/main.js";

export const newOfferEmail = (
  fname,
  jobTitle,
  applicantName,
  jobId,
  offerDetails
) => {
  const { note, jobType, salary } = offerDetails;

  const formattedJobType =
    jobType === "task"
      ? "Task Based"
      : jobType === "day"
      ? "Daily Rate"
      : jobType === "hour"
      ? "Hourly Rate"
      : jobType;

  const content = `
    <h2>New Job Offer Received</h2>
    <p>Hello ${fname},</p>
    <p>Good news! ${applicantName} has submitted an offer for your job: <strong>${jobTitle}</strong>.</p>
    
    <div style="margin: 20px 0; padding: 15px; border: 1px solid #e0e0e0; border-radius: 5px; background-color: #f9f9f9;">
      <h3 style="margin-top: 0;">Offer Details:</h3>
      <p><strong>Job Type:</strong> ${formattedJobType}</p>
      <p><strong>Salary:</strong> Rs. ${salary}</p>
      ${note ? `<p><strong>Note from applicant:</strong> "${note}"</p>` : ""}
    </div>
    
    <p>Review the details of the offer and consider if this candidate meets your requirements.</p>
    <a href="${
      process.env.CLIENT_URL
    }/job/${jobId}" class="btn">Review Offer</a>
    <p>Best regards,<br>The Jobberoo Team</p>
  `;

  return {
    subject: `New Offer for ${jobTitle}`,
    html: mainLayout(content, "New Job Offer"),
  };
};
