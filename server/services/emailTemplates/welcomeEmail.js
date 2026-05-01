import { mainLayout } from "./layouts/main.js";

export const welcomeEmail = (fname,id) => {
  const content = `
    <h2>Welcome, ${fname}!</h2>
    <p>We're excited to have you join our platform. Your account has been successfully created.</p>
    <p>With Jobberoo, you can:</p>
    <ul>
      <li>Browse thousands of job listings</li>
      <li>Connect with top employers</li>
      <li>Apply for positions with your profile</li>
      <li>Track your applications</li>
    </ul>
    <p>Get started by completing your profile to stand out to potential employers.</p>
    <a href="${process.env.CLIENT_URL}/account/${id}" class="btn">Complete Your Profile</a>
    <p>If you have any questions, please contact our support team.</p>
    <p>Best regards,<br>The Job Portal Team</p>
  `;

  return {
    subject: "Welcome to Jobberoo!",
    html: mainLayout(content, "Welcome to Jobberoo"),
  };
};
