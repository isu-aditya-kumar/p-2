import api from "./api";

const searchService = {
  searchJobs: (
    query: string,
    filters?: {
      jobType?: string;
      location?: string;
      minPrice?: number;
      maxPrice?: number;
      status?: string;
    }
  ) => {
    return api.get(
      makeSearchParams(`/search/jobs?query=${query}`, filters)
    );
  },
  searchUsers: (
    query: string,
    filters?: {
      jobType?: string;
      location?: string;
      minPrice?: number;
      maxPrice?: number;
      status?: string;
    }
  ) => {
    return api.get(
      makeSearchParams(`/search/users?query=${query}`, filters)
    );
  },
};

export default searchService;

const makeSearchParams = (url: string, filters: any) => {
  if (filters) {
    if (filters.jobType) url += `&jobType=${filters.jobType}`;
    if (filters.location) url += `&location=${filters.location}`;
    if (filters.minPrice) url += `&minPrice=${filters.minPrice}`;
    if (filters.maxPrice) url += `&maxPrice=${filters.maxPrice}`;
    if (filters.status) url += `&status=${filters.status}`;
  }
  return url;
};
