import "@smastrom/react-rating/style.css";
import JobPost from "../../../../components/main/JobPost";
import { useContext } from "react";
import { JobPostType } from "../../../../Types/JobPostType";
import JobPostSkelton from "../../../../components/main/JobPostSkelton";
import { ProfileContext } from "../../../../context/profileContext";
function ExperienceList({
  experiences,
  setExperiences,
  jobsLoading,
  ownerDescription,
  userDescription,
}: {
  experiences: JobPostType[];
  setExperiences: React.Dispatch<React.SetStateAction<JobPostType[]>>;
  jobsLoading: boolean;
  ownerDescription: string;
  userDescription: string;
}) {
  const { isOwner } = useContext(ProfileContext);

  const updateExistingExperiences = (newExperience: JobPostType) => {
    setExperiences((prevExperiences: JobPostType[]) => {
      return prevExperiences.map((expe: JobPostType) =>
        expe._id === newExperience._id ? newExperience : expe
      );
    });
  };

  const deleteJob = (id: string) => {
    setExperiences((prevExperiences: JobPostType[]) => {
      return prevExperiences.filter((expe: JobPostType) => expe._id !== id);
    });
  };

  return (
    <div className="flex flex-col gap-1">
      {jobsLoading && (
        <>
          <JobPostSkelton />
          <JobPostSkelton />
        </>
      )}
      {experiences.map((experience: JobPostType) => (
        <JobPost
          deleteJob={deleteJob}
          key={experience._id}
          experience={experience}
          update={updateExistingExperiences}
        />
      ))}
      {experiences.length === 0 && !jobsLoading && (
        <div className="text-gray-500 text-sm px-1 account-box">
          {isOwner ? ownerDescription : userDescription}
        </div>
      )}
    </div>
  );
}

export default ExperienceList;
