import { mainLayout } from "./layouts/main.js";

export const reviewReceivedEmail = (fname, jobTitle, rating, reviewerName, jobId) => {
  const content = `
    <h2>New Review Received</h2>
    <p>Hello ${fname},</p>
    <p>${reviewerName} has left a ${rating}-star review for your work on <strong>${jobTitle}</strong>.</p>
    <p>Reviews help build your reputation on Jobberoo and can help you get more opportunities in the future.</p>
    <a href="${process.env.CLIENT_URL}/job/${jobId}" class="btn">View Review</a>
    <p>Best regards,<br>The Jobberoo Team</p>
  `;

  return {
    subject: `New Review for ${jobTitle}`,
    html: mainLayout(content, "New Review"),
  };
};
