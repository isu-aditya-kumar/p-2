import { mainLayout } from "./layouts/main.js";

export const jobCompletedEmail = (fname, jobTitle, jobId) => {
  const content = `
    <h2>Job Completed and Reviewed</h2>
    <p>Hello ${fname},</p>
    <p>The job <strong>${jobTitle}</strong> has been marked as completed and both parties have submitted their reviews.</p>
    <p>Thank you for sharing your feedback. Reviews help build trust and transparency in our community.</p>
    <a href="${process.env.CLIENT_URL}/job/${jobId}" class="btn">View Job Details</a>
    <p>Best regards,<br>The Jobberoo Team</p>
  `;

  return {
    subject: `Job Completed: ${jobTitle}`,
    html: mainLayout(content, "Job Completed and Reviewed"),
  };
};
