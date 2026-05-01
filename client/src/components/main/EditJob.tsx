import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  Button,
  ModalBody,
} from "@nextui-org/react";
import { useEffect, useState } from "react";
import FirstPage from "./JobScreens/FirstPage";
import SecondPage from "./JobScreens/SecondPage";
import FinalPage from "./JobScreens/FinalPage";
import { JobFormData } from "../../Types/JobFormType";
import { JobPostType } from "../../Types/JobPostType";
import { toast } from "react-toastify";
import { toastConfig } from "../../utils/configs";
import jobService from "../../service/jobService";

function EditJob({
  isOpen,
  onOpenChange,
  experience,
  update,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  experience: JobPostType;
  update: (newExperience: JobPostType) => void;
}) {
  const [categories, setCategories] = useState<string[]>([]);

  const [jobDetails, setJobDetails] = useState<JobFormData>({
    coordinates: { lat: 0, lng: 0 },
    title: "",
    description: "",
    price: 0,
    isNegotiable: false,
    jobType: "task",
    location: "",
    locationName: "",
  });

  const [submitLoading, setSubmitLoading] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);

  useEffect(() => {
    setJobDetails({
      coordinates: { lat: experience.latitudes, lng: experience.longitutes },
      title: experience.title,
      description: experience.description,
      price: experience.salary,
      isNegotiable: experience.isNegotiable,
      jobType: experience.jobType,
      location: experience.location,
      locationName: experience.locationName,
    });
    setCategories(experience.categories.map((cat) => cat.name));
    setExistingImages(experience.images);
    setImages([]);
  }, [experience, isOpen]);

  const updateJobDetails = (key: string, value: any) => {
    setJobDetails((prevDetails) => ({
      ...prevDetails,
      [key]: value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      const response = await jobService.updateJob(
        experience._id,
        jobDetails,
        images,
        existingImages,
        categories
      );
      update(response.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to update", toastConfig);
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <Modal
      size="xl"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      scrollBehavior="outside"
    >
      <ModalContent>
        {(onClose) => (
          <form onSubmit={handleSubmit}>
            <ModalHeader className="flex flex-col gap-1">Edit Job</ModalHeader>

            <ModalBody>
              <FirstPage
                jobDetails={jobDetails}
                updateJobDetails={updateJobDetails}
              />
              <SecondPage
                images={images}
                setImages={setImages}
                existingImages={existingImages}
                setExistingImages={setExistingImages}
              />

              <FinalPage
                categories={categories}
                setCategories={setCategories}
              />
            </ModalBody>

            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Cancel
              </Button>
              <Button isLoading={submitLoading} type="submit" color="primary">
                Update Job
              </Button>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
}

export default EditJob;
