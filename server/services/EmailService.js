import { transporter } from "../config/emailConfig.js";
import { welcomeEmail } from "./emailTemplates/welcomeEmail.js";

class EmailService {

  async sendEmail({ to, subject, html }) {
    try {
      const result = await transporter.sendMail({
        from: process.env.EMAIL_FROM || '"Job Portal" <noreply@jobportal.com>',
        to,
        subject,
        html,
      });
      console.log("Email sent: %s", result.messageId);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error("Error sending email:", error);
      return { success: false, error: error.message };
    }
  }

  async sendWelcomeEmail(fname,email) {
    const { subject, html } = welcomeEmail(fname);
    return this.sendEmail({
      to: email,
      subject,
      html,
    });
  }
  
}

export default new EmailService();
