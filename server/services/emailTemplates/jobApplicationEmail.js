import { mainLayout } from "./layouts/main.js";

export const jobApplicationEmail = (fname, jobTitle, employerName,jobId) => {
  const content = `
    <h2>Application Submitted</h2>
    <p>Hello ${fname},</p>
    <p>Your application for <strong>${jobTitle}</strong> has been successfully submitted to ${employerName}.</p>
    <p>What happens next:</p>
    <ul>
      <li>The employer will review your application</li>
      <li>You may be contacted for additional details</li>
      <li>If selected, you'll receive an offer notification</li>
    </ul>
    <a href="${process.env.CLIENT_URL}/job/${jobId}" class="btn">View Your Applications</a>
    <p>Best of luck with your application!</p>
    <p>Best regards,<br>The Jobberoo Team</p>
  `;

  return {
    subject: `Application Submitted: ${jobTitle}`,
    html: mainLayout(content, "Application Confirmation"),
  };
};
