import { rateType } from "./JobPostType";

export type UserCardType = {
  _id: string;
  fname: string;
  lname: string;
  profilePic: string;
  jobTitle: string;
  ratings: {
    employer: rateType;
    employee: rateType;
    overall: rateType;
  };
};
