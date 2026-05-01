import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  Button,
  ModalBody,
} from "@nextui-org/react";
import { useState } from "react";

import FirstPage from "./JobScreens/FirstPage";
import SecondPage from "./JobScreens/SecondPage";
import FinalPage from "./JobScreens/FinalPage";
import { JobFormData } from "../../Types/JobFormType";
import { toast } from "react-toastify";
import { toastConfig } from "../../utils/configs";
import jobService from "../../service/jobService";
function CreateJob({
  isOpen,
  onOpenChange,
  onSuccess,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: (id: String) => void;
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
  const [currentStep, setCurrentStep] = useState(1);
  const [images, setImages] = useState<File[]>([]);

  const updateJobDetails = (key: string, value: any) => {
    setJobDetails((prevDetails) => ({
      ...prevDetails,
      [key]: value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSubmitLoading(true);
    if (currentStep == 3) {
      try {
        const response = await jobService.createJob(
          jobDetails,
          images,
          categories
        );
        setJobDetails({
          coordinates: { lat: 0, lng: 0 },
          title: "",
          description: "",
          price: 0,
          isNegotiable: false,
          jobType: "task",
          location: "",
          locationName: "",
        });
        setImages([]);
        setCategories([]);
        setCurrentStep(1);
        onSuccess(response.data.id);
      } catch (err) {
        console.error(err);
        toast.error("Failed to Create Job", toastConfig);
      } finally {
        setSubmitLoading(false);
      }
    } else if (currentStep == 1) {
      setCurrentStep(2);
      setSubmitLoading(false);
    } else {
      try {
        const response = await jobService.analyzeJob(
          jobDetails.title,
          jobDetails.description
        );
        setCategories(response.data.titles);
        setCurrentStep(3);
      } catch (err) {
        console.log(err);
      } finally {
        setSubmitLoading(false);
      }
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
        {(_) => (
          <form onSubmit={handleSubmit}>
            <ModalHeader className="flex flex-col gap-1">
              Create a Job
            </ModalHeader>

            <ModalBody>
              {currentStep == 1 && (
                <FirstPage
                  jobDetails={jobDetails}
                  updateJobDetails={updateJobDetails}
                />
              )}

              {currentStep == 2 && (
                <SecondPage images={images} setImages={setImages} />
              )}

              {currentStep == 3 && (
                <FinalPage
                  categories={categories}
                  setCategories={setCategories}
                />
              )}
            </ModalBody>

            <ModalFooter>
              <Button
                isDisabled={currentStep == 1}
                color="danger"
                variant="light"
                onPress={() => {
                  if (currentStep > 1) {
                    setCurrentStep(currentStep - 1);
                  }
                }}
              >
                Back
              </Button>
              <Button isLoading={submitLoading} type="submit" color="primary">
                {currentStep == 3 ? "Create Job" : "Next"}
              </Button>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
}

export default CreateJob;
