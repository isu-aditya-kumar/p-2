// agenda.js
import Agenda from "agenda";
import EmailService from "./EmailService.js";
import dotenv from "dotenv";
import { updateUserRatings } from "../utils/updateUserRatings.js";
dotenv.config();

const mongoConnectionString = process.env.MONGODB_URI;

const agenda = new Agenda({
  db: {
    address: mongoConnectionString,
  },
});

agenda.define("update user ratings", async (job) => {
  const { userId } = job.attrs.data;
  await updateUserRatings(userId);
});

agenda.define("delete job images", async (job) => {
  const { images } = job.attrs.data;
  for (let i = 0; i < images.length; i++) {
    await deleteFileFromUrl(images[i]);
  }
});

agenda.define("email sender", async (job) => {
  const { email, content } = job.attrs.data;
  await EmailService.sendEmail({
    to: email,
    subject: content.subject,
    html: content.html,
  });
});

// await agenda.start(); // Start processing jobs

export default agenda;
