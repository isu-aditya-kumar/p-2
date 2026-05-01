import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { JobPostType } from "../../../Types/JobPostType";
import JobPost from "../../../components/main/JobPost";
import JobPostSkelton from "../../../components/main/JobPostSkelton";
import jobService from "../../../service/jobService";
import OfferList from "./components/OfferList";
import ReviewBox from "./components/ReviewBox";
import { UserContext } from "../../../context/userContext";

function JobPage() {
  const { id } = useParams();
  const [job, setJob] = useState<JobPostType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { userInfo } = useContext(UserContext);

  useEffect(() => {
    setIsLoading(true);
    jobService
      .getJobById(id ?? "")
      .then((res) => {
        setJob(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id]);

  return (
    <div className="w-full max-w-[1100px] mx-auto flex gap-2 mt-2">
      <div className="w-7/12">
        {isLoading && <JobPostSkelton />}
        {!isLoading && job && (
          <JobPost
            deleteJob={() => {}}
            update={(a: JobPostType) => {
              setJob(a);
            }}
            experience={job}
          />
        )}
      </div>
      <div className="w-5/12 flex flex-col gap-2">
        {job && job.acceptedOffer && (
          <>
            <ReviewBox
              title="Employer Review"
              isOwner={job.postedBy._id === userInfo?.id}
              currentReview={{
                review: job.employerReview,
                user: job.postedBy,
                jobId: job._id,
              }}
              changeData={(data) => {
                setJob((prev) => {
                  if (!prev) return null;
                  return {
                    ...prev,
                    employerReview: data,
                    status: data && prev.employeeReview ? "completed" : "in-progress",
                  };
                });
              }}
            />
            <ReviewBox
              title="Employee Review"
              isOwner={job.acceptedOffer?.applicant._id === userInfo?.id}
              currentReview={{
                review: job.employeeReview,
                user: job.acceptedOffer?.applicant || null,
                jobId: job._id,
              }}
              changeData={(data) => {
                setJob((prev) => {
                  if (!prev) return null;
                  return {
                    ...prev,
                    employeeReview: data,
                    status: data && prev.employerReview ? "completed" : "in-progress",
                  };
                });
              }}
            />
          </>
        )}
        <OfferList
          job={job!}
          isLoading={isLoading}
          setAccepted={(offer) => {
            setJob((prev) => {
              if (!prev) return null;
              return {
                ...prev,
                status: "in-progress",
                acceptedOffer: offer || undefined,
              };
            });
          }}
        />
      </div>
    </div>
  );
}

export default JobPage;
