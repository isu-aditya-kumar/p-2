import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { JobPostType } from "../../../../Types/JobPostType";
import jobService from "../../../../service/jobService";
import ExperienceList from "./ExperienceList";
import { Link } from "@nextui-org/react";
function Experiences() {
  const { id } = useParams();
  const [postedJobs, setPostedJobs] = useState<JobPostType[]>([]);
  const [postedLoading, setPostedLoading] = useState(true);

  const [selectedJobs, setSelectedJobs] = useState<JobPostType[]>([]);
  const [selectedLoading, setSelectedLoading] = useState(true);

  useEffect(() => {
    setPostedLoading(true);
    setSelectedLoading(true);
    jobService
      .getJobsByUser(id as string, 3)
      .then((res) => {
        setPostedJobs(res.data);
        setPostedLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });

    jobService
      .getJobsBySelectedOfferApplicant(id as string, 3)
      .then((res) => {
        setSelectedJobs(res.data);
        setSelectedLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);
  return (
    <>
      <div>
        <div className="flex justify-between items-center">
          <h1 className="font-medium text-lg px-1 text-gray-700">
            Posted Jobs
          </h1>
          {postedJobs.length > 0 && (
            <Link
              href={`account/${id}/posted-jobs`}
              className="text-blue-500 text-md px-1"
            >
              View All
            </Link>
          )}
        </div>
        <ExperienceList
          experiences={postedJobs}
          setExperiences={setPostedJobs}
          jobsLoading={postedLoading}
          ownerDescription="No experiences found. Add your first job to start!"
          userDescription="This user hasn't posted any jobs yet."
        />
      </div>
      <div>
        <div className="flex justify-between items-center">
          <h1 className="font-medium text-lg px-1 text-gray-700">
            Working Experiences
          </h1>
          {selectedJobs.length > 0 && (
            <Link
              href={`account/${id}/working-jobs`}
              className="text-blue-500 text-md px-1"
            >
              View All
            </Link>
          )}
        </div>
        <ExperienceList
          experiences={selectedJobs}
          setExperiences={setSelectedJobs}
          jobsLoading={selectedLoading}
          ownerDescription="No working experiences found. apply for jobs to gain experiences!"
          userDescription="This user hasn't enrolled in any jobs yet."
        />
      </div>
    </>
  );
}

export default Experiences;
