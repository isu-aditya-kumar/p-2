import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import jobService from "../../../service/jobService";
import { JobPostType } from "../../../Types/JobPostType";
import ExperienceList from "./components/ExperienceList";
import { ProfileContext } from "../../../context/profileContext";
function WorkingJobs() {
  const { id } = useParams();

  const [selectedJobs, setSelectedJobs] = useState<JobPostType[]>([]);
  const [selectedLoading, setSelectedLoading] = useState(true);

  const { userData } = useContext(ProfileContext);

  useEffect(() => {
    setSelectedLoading(true);
    jobService
      .getJobsBySelectedOfferApplicant(id as string)
      .then((res) => {
        setSelectedJobs(res.data);
        setSelectedLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  return (
    <div className="w-full max-w-[660px] mx-auto flex flex-col gap-2 max-lg:px-5 mt-5">
      <h1 className="font-medium text-lg px-1 text-gray-700">
        {userData && userData?.fname + "'s "}Working Experiences
      </h1>
      <ExperienceList
        experiences={selectedJobs}
        setExperiences={setSelectedJobs}
        jobsLoading={selectedLoading}
        ownerDescription="No working experiences found. apply for jobs to gain experiences!"
        userDescription="This user hasn't enrolled in any jobs yet."
      />
    </div>
  );
}

export default WorkingJobs;
