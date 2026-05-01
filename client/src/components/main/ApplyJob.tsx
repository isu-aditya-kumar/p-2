import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  Button,
  ModalBody,
  Input,
  Textarea,
  Select,
  SelectItem,
} from "@nextui-org/react";
import { useState } from "react";
import { JobPostType } from "../../Types/JobPostType";
import jobService from "../../service/jobService";
import { toastConfig } from "../../utils/configs";
import { toast } from "react-toastify";

function ApplyJob({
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
  const [offer, setOffer] = useState({
    jobType: experience.myOffer?.jobType
      ? experience.myOffer?.jobType
      : experience.jobType || "task",
    salary: experience.myOffer?.salary
      ? experience.myOffer?.salary
      : experience.salary || 0,
    note: experience.myOffer?.note || "",
  });

  const updateOffer = (key: string, value: any) => {
    setOffer((prev) => ({
      ...prev,
      [key]: value,
    }));
  };


  const [submitLoading, setSubmitLoading] = useState(false);
  const applyJobHandle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      if (experience.isApplied) {
        // Cancel application if already applied
        const res = await jobService.cancelApplication(experience._id);
        toast.success(res.data.message, toastConfig);
        const updatedOffers = experience.offers?.filter(
          (offerm) => offerm._id !== res.data.offerId
        );
        update({
          ...experience,
          isApplied: false,
          myOffer: undefined,
          offers: updatedOffers,
        });
      } else {
        // Apply to job if not yet applied
        const res = await jobService.applyToJob(experience._id, offer);
        toast.success(res.data.message, toastConfig);

        const currentOffers = experience.offers || [];
        update({
          ...experience,
          offers: [...currentOffers, res.data.offer],
          isApplied: true,
          myOffer: offer,
        });
      }
      onOpenChange(false);
    } catch (err: any) {
      toast.error(err.response.data.message, toastConfig);
    } finally {
      setSubmitLoading(false);
    }
  };
  return (
    <Modal size="md" isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <form onSubmit={applyJobHandle}>
            <ModalHeader className="flex flex-col gap-1">
              {experience.isApplied ? "My offer for" : "Apply to"}{" "}
              {experience.title}
            </ModalHeader>

            <ModalBody>
              <Textarea
                disabled={experience.isApplied}
                label="Note to the employer"
                size="sm"
                value={offer.note}
                onChange={(e) => updateOffer("note", e.target.value)}
              />
              {experience.isNegotiable && (
                <div className="flex flex-col gap-2 mt-4">
                  <div className="font-semibold text-gray-700">Your Offer</div>
                  <Select
                    disabled={experience.isApplied}
                    label="Job Type"
                    size="sm"
                    selectedKeys={[offer.jobType]}
                    isRequired
                    onChange={(e) => updateOffer("jobType", e.target.value)}
                  >
                    <SelectItem key="task">Task Based</SelectItem>
                    <SelectItem key="day">Day Payment</SelectItem>
                    <SelectItem key="hour">Hour Payment</SelectItem>
                  </Select>
                  <Input
                    disabled={experience.isApplied}
                    startContent={
                      <div className="pointer-events-none flex items-center">
                        <span className="text-default-400 text-small">Rs.</span>
                      </div>
                    }
                    type="number"
                    label="Salary"
                    size="sm"
                    placeholder="0.00"
                    isRequired
                    validate={(val: string) =>
                      parseFloat(val) > 0
                        ? null
                        : "Salary must be greater than 0"
                    }
                    value={String(offer.salary)}
                    onChange={(e) =>
                      updateOffer("salary", parseFloat(e.target.value))
                    }
                  />
                </div>
              )}
            </ModalBody>

            <ModalFooter>
              <Button
                color={experience.isApplied ? "primary" : "danger"}
                variant="light"
                onPress={onClose}
              >
                Cancel
              </Button>
              <Button
                isLoading={submitLoading}
                type="submit"
                color={experience.isApplied ? "danger" : "primary"}
              >
                {experience.isApplied ? "Cancel Submission" : "Apply Now"}
              </Button>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
}

export default ApplyJob;
