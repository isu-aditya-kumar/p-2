import { mainLayout } from "./layouts/main.js";

export const offerAcceptedEmail = (fname, jobTitle, employerName, jobId) => {
  const content = `
    <h2>Offer Accepted!</h2>
    <p>Congratulations ${fname}!</p>
    <p>Your offer for <strong>${jobTitle}</strong> has been accepted by ${employerName}.</p>
    <p>Next steps:</p>
    <ul>
      <li>The job status has been changed to "in-progress"</li>
      <li>Contact the employer to coordinate the work details</li>
      <li>Complete the job to the best of your abilities</li>
      <li>Once finished, you'll be able to leave a review</li>
    </ul>
    <a href="${process.env.CLIENT_URL}/job/${jobId}" class="btn">View Job Details</a>
    <p>Best regards,<br>The Jobberoo Team</p>
  `;

  return {
    subject: `Great News! Your Offer for ${jobTitle} was Accepted`,
    html: mainLayout(content, "Offer Accepted"),
  };
};
