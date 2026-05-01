import { useEffect, useState } from "react";
import searchService from "../../../service/searchService";
import ExperienceList from "../account/components/ExperienceList";
import { JobPostType } from "../../../Types/JobPostType";
import { Tab, Tabs } from "@nextui-org/react";
import { UserCardType } from "../../../Types/UserCardType";
import UserSearchList from "./components/UserSearchList";

function SearchPage() {
  const searchParams = new URLSearchParams(window.location.search);
  const query = searchParams.get("query");
  const jobType = searchParams.get("jobType");
  const location = searchParams.get("location");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const status = searchParams.get("status");

  const [jobResults, setJobResults] = useState<JobPostType[]>([]);
  const [jobCount, setJobCount] = useState(0);

  const [userResults, setUserResults] = useState<UserCardType[]>([]);
  const [userCount, setUserCount] = useState(0);

  const [selected, setSelected] = useState("jobs");

  const [jobLoading, setJobLoading] = useState(true);
  const [userLoading, setUserLoading] = useState(true);

  const [isFirstFetch, setIsFirstFetch] = useState(false);
  const [currParams, setCurrParams] = useState("");

  // Create a string representation of all search params to detect changes
  const getParamsString = () => {
    return `${query}-${jobType}-${location}-${minPrice}-${maxPrice}-${status}`;
  };

  const fetchJobs = () => {
    setJobLoading(true);
    searchService
      .searchJobs(query!, {
        jobType: jobType || undefined,
        location: location || undefined,
        minPrice: minPrice ? parseInt(minPrice) : undefined,
        maxPrice: maxPrice ? parseInt(maxPrice) : undefined,
        status: status || undefined,
      })
      .then((res) => {
        setJobResults(res.data.jobs);
        setJobCount(res.data.pagination.total);
        setUserCount(res.data.pagination.totalUsers);
      })
      .catch((e) => {
        console.error("Error fetching jobs:", e);
        setJobResults([]);
        setJobCount(0);
      })
      .finally(() => {
        setJobLoading(false);
      });
  };

  const fetchUsers = () => {
    setUserLoading(true);
    searchService
      .searchUsers(query!, {
        jobType: jobType || undefined,
        location: location || undefined,
        minPrice: minPrice ? parseInt(minPrice) : undefined,
        maxPrice: maxPrice ? parseInt(maxPrice) : undefined,
        status: status || undefined,
      })
      .then((res) => {
        setUserResults(res.data.users);
        setUserCount(res.data.pagination.total);
        setJobCount(res.data.pagination.totalJobs);
      })
      .catch((e) => {
        console.error("Error fetching users:", e);
        setUserResults([]);
        setUserCount(0);
      })
      .finally(() => {
        setUserLoading(false);
      });
  };

  useEffect(() => {
    const paramsString = getParamsString();
    if (query && currParams !== paramsString) {
      setCurrParams(paramsString);
      setJobResults([]);
      setUserResults([]);
      setJobCount(0);
      setUserCount(0);
      setIsFirstFetch(true);
      if (selected == "jobs") {
        fetchJobs();
      } else {
        fetchUsers();
      }
    }
  }, [query, jobType, location, minPrice, maxPrice, status]);

  useEffect(() => {
    if (isFirstFetch && query) {
      setIsFirstFetch(false);
      if (selected == "jobs" && jobCount != 0) {
        fetchJobs();
      } else if (userCount != 0) {
        fetchUsers();
      } else if (selected == "users") {
        setUserLoading(false);
      }
    }
  }, [selected]);

  if (!query) {
    return (
      <div className="w-full max-w-[660px] mx-auto flex flex-col gap-2 max-lg:px-5 mt-5">
        <h1 className="border-1 border-gray-200 px-5 py-3 rounded-lg bg-white flex gap-3 justify-between items-center mb-3">
          Search to find jobs and users
        </h1>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[660px] mx-auto flex flex-col gap-2 max-lg:px-5 mt-5">
      <Tabs
        aria-label="Dynamic tabs"
        selectedKey={selected}
        onSelectionChange={(e) => setSelected(e.toString())}
      >
        <Tab key="jobs" title={`Jobs (${jobCount})`}>
          <ExperienceList
            experiences={jobResults}
            setExperiences={setJobResults}
            jobsLoading={jobLoading}
            ownerDescription="No jobs found."
            userDescription="No jobs found."
          />
        </Tab>
        <Tab key="users" title={`Users (${userCount})`}>
          <UserSearchList userResults={userResults} isLoading={userLoading} />
        </Tab>
      </Tabs>
    </div>
  );
}

export default SearchPage;
