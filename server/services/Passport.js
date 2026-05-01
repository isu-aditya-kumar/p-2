import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/User.js";
import dotenv from "dotenv";
import agenda from "./BackgroundService.js";
import { welcomeEmail } from "./emailTemplates/welcomeEmail.js";
dotenv.config();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      const existingUser = await User.findOne({
        email: profile.emails[0].value,
      });
      if (existingUser) return done(null, existingUser);

      const user = await new User({
        googleId: profile.id,
        email: profile.emails[0].value,
        fname: profile.name.givenName,
        lname: profile.name.familyName,
        profilePic: profile.photos[0].value,
      }).save();

      await agenda.now("email sender", {
        email: profile.emails[0].value,
        content: welcomeEmail(profile.name.givenName, user._id.toString()),
      });

      done(null, user);
    }
  )
);
