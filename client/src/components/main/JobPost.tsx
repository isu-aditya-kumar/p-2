import { Rating } from "@smastrom/react-rating";
import { FaMapMarkerAlt } from "react-icons/fa";
import { SlOptionsVertical } from "react-icons/sl";
import { JobPostType } from "../../Types/JobPostType";

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Link,
  useDisclosure,
} from "@nextui-org/react";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../context/userContext";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import SeeMore from "./SeeMore";
import EditJob from "./EditJob";
import { toast } from "react-toastify";
import { toastConfig } from "../../utils/configs";

import Confirmation from "../Confirmation";
import {
  capitalizeFirstLetter,
  convertNumberToCurrency,
} from "../../utils/tools";
import jobService from "../../service/jobService";
import ApplyJob from "./ApplyJob";
import { timeAgo } from "../../utils/timeAgo";

function JobPost({
  experience,
  update,
  deleteJob,
}: {
  experience: JobPostType;
  update: (newExperience: JobPostType) => void;
  deleteJob: (id: string) => void;
}) {
  const { userInfo } = useContext(UserContext);
  const [isOwner, setIsOwner] = useState(false);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const {
    isOpen: isConfirmOpen,
    onOpen: onConfirmOpen,
    onOpenChange: onConfirmOpenChange,
  } = useDisclosure();
  const {
    isOpen: isApplyOpen,
    onOpen: onApplyOpen,
    onOpenChange: onApplyOpenChange,
  } = useDisclosure();

  const [isConfirmLoading, setIsConfirmLoading] = useState(false);

  useEffect(() => {
    if (userInfo && userInfo.id === experience.postedBy._id) setIsOwner(true);
    else setIsOwner(false);
  }, [userInfo, experience.postedBy._id]);

  const updateJob = (newExperience: JobPostType) => {
    update!(newExperience);
    onOpenChange();
    toast.success("Job Updated", toastConfig);
  };

  const [jobStatusColor, setJobStatusColor] = useState("");

  useEffect(() => {
    setJobStatusColor(statusColor(experience.status));
  }, [experience.status]);

  const statusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-green-200 text-green-800";
      case "closed":
        return "bg-red-200 text-red-800";
      default:
        return "bg-yellow-200 text-yellow-800";
    }
  };

  const deleteJobById = async () => {
    setIsConfirmLoading(true);
    try {
      await jobService.deleteJob(experience._id);
      toast.success("Job Deleted", toastConfig);
      deleteJob(experience._id);
    } catch (err) {
      toast.error("Job is not deleted", toastConfig);
    } finally {
      setIsConfirmLoading(false);
    }
  };

  return (
    <div className="border-1 border-gray-200 px-5 py-3 rounded-lg bg-white  flex-col flex gap-3">
      <Confirmation
        isOpen={isConfirmOpen}
        onOpenChange={onConfirmOpenChange}
        isLoading={isConfirmLoading}
        isDeletion={true}
        onConfirm={deleteJobById}
        title="Delete Job"
        description="Are you sure you want to delete this job? This action cannot be undone."
      />
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img
            src={
              isOwner ? userInfo?.profilePic : experience.postedBy.profilePic
            }
            alt="profile picture"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex flex-col">
            <div className="flex gap-2 items-center">
              <Link className="text-black" href={"/job/" + experience._id}>
                <h1 className="font-medium">
                  {capitalizeFirstLetter(experience.title)}
                </h1>
              </Link>
            </div>
            <div className="text-xs flex gap-2">
              <div>Posted {timeAgo(experience.createdAt)}</div>
              <div className={`px-2 rounded-full ${jobStatusColor}`}>
                {experience.status}
              </div>
            </div>
            <p className="text-sm text-gray-500">
              {capitalizeFirstLetter(experience.jobType) +
                " - " +
                convertNumberToCurrency(experience.salary) +
                (experience.isNegotiable ? " (Negotiable)" : "")}
            </p>
          </div>
        </div>
        <div className="flex gap-2 items-center">
          {!isOwner && !experience.acceptedOffer && (
            <Button
              color="primary"
              variant={experience.isApplied && userInfo ? "faded" : "solid"}
              onPress={
                userInfo
                  ? onApplyOpen
                  : () => toast.error("Please login to apply", toastConfig)
              }
            >
              {experience.isApplied && userInfo ? "Applied" : "Apply Now"}
            </Button>
          )}
          <Dropdown>
            <DropdownTrigger>
              <div className="p-2  rounded-full text-gray-800 hover:bg-gray-100 cursor-pointer transition-all duration-200 ease-in-out">
                <SlOptionsVertical />
              </div>
            </DropdownTrigger>
            <DropdownMenu aria-label="Static Actions">
              <DropdownItem key="new">Save Job</DropdownItem>
              <DropdownItem key="copy">Copy link</DropdownItem>
              {isOwner ? (
                <DropdownItem onPress={onOpen} key="edit">
                  Edit job
                </DropdownItem>
              ) : null}
              {isOwner ? (
                <DropdownItem
                  key="delete"
                  className="text-danger"
                  color="danger"
                  onClick={onConfirmOpen}
                >
                  Delete job
                </DropdownItem>
              ) : null}
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>
      <p className="text-gray-500 text-sm">
        <SeeMore paragraph={experience.description} max={270} />
      </p>

      <div className="flex gap-2">
        {experience.categories.map((category) => (
          <div
            key={category._id}
            className="px-2 py-1 text-gray-500 bg-gray-200 text-sm rounded-lg font-semibold"
          >
            {category.name}
          </div>
        ))}
      </div>

      <div className="flex text-xs text-gray-500 font-semibold gap-5">
        <Link
          className="text-xs text-gray-500 font-semibold"
          href={"/account/" + experience.postedBy._id}
        >
          {"by " + experience.postedBy.fname + " " + experience.postedBy.lname}
        </Link>
        <Rating
          style={{ width: 80, height: 15 }}
          value={experience.postedBy.ratings.overall.average}
          readOnly
        />

        <div className="flex items-center gap-1">
          <FaMapMarkerAlt />
          <h2 className="font-semibold">{experience.locationName}</h2>
        </div>
      </div>
      <PhotoProvider>
        <div className="flex gap-2">
          {experience.images.map((image) => (
            <PhotoView src={image}>
              <img
                key={image}
                className="w-24 h-24 rounded-lg object-cover border-2 cursor-pointer border-gray-200 hover:border-gray-300 transition-all duration-200 ease-in-out"
                src={image}
                alt="job image"
              />
            </PhotoView>
          ))}
        </div>
      </PhotoProvider>
      <EditJob
        update={updateJob}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        experience={experience}
      />
      <ApplyJob
        update={update}
        isOpen={isApplyOpen}
        onOpenChange={onApplyOpenChange}
        experience={experience}
      />
    </div>
  );
}

export default JobPost;
