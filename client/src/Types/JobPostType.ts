export type JobPostType = {
  _id: string;
  title: string;
  location: string;
  locationName: string;
  salary: number;
  jobType: string;
  description: string;
  status: string;
  postedBy: UserType;
  longitutes: number;
  latitudes: number;
  isNegotiable: boolean;
  categories: {
    _id: string;
    name: string;
  }[];
  images: string[];
  createdAt: string;
  __v: number;
  isApplied: boolean;
  myOffer?: {
    note: string;
    salary: number;
    jobType: string;
  };
  offers?: OfferType[];
  acceptedOffer?: OfferType;
  employeeReview: ReviewType | null;
  employerReview: ReviewType | null;
};

export type UserType = {
  _id: string;
  fname: string;
  lname: string;
  profilePic: string;
  ratings: {
    employer: rateType;
    employee: rateType;
    overall: rateType;
  };
};

export type rateType = {
  average: number;
  count: number;
};

export type OfferType = {
  _id: string;
  applicant: UserType;
  note: string;
  salary: number;
  jobType: string;
  createdAt: string;
};

export type ReviewType = {
  _id: string;
  rate: number;
  comment: string;
  createdAt: string;
};
