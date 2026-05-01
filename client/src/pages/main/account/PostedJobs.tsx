import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { JobPostType } from "../../../Types/JobPostType";
import jobService from "../../../service/jobService";
import ExperienceList from "./components/ExperienceList";
import { ProfileContext } from "../../../context/profileContext";

function PostedJobs() {
  const { id } = useParams();
  const [postedJobs, setPostedJobs] = useState<JobPostType[]>([]);
  const [postedLoading, setPostedLoading] = useState(true);

  const { userData } = useContext(ProfileContext);

  useEffect(() => {
    setPostedLoading(true);
    jobService
      .getJobsByUser(id as string)
      .then((res) => {
        setPostedJobs(res.data);
        setPostedLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  return (
    <div className="w-full max-w-[660px] mx-auto flex flex-col gap-2 max-lg:px-5 mt-5">
      <h1 className="font-medium text-lg px-1 text-gray-700">{userData&&userData?.fname+"'s "}Posted Jobs</h1>
      <ExperienceList
        experiences={postedJobs}
        setExperiences={setPostedJobs}
        jobsLoading={postedLoading}
        ownerDescription="No experiences found. Add your first job to start!"
        userDescription="This user hasn't posted any jobs yet."
      />
    </div>
  );
}

export default PostedJobs;
