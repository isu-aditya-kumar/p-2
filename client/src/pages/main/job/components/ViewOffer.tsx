import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  Button,
  ModalBody,
} from "@nextui-org/react";
import { useState } from "react";
import { toast } from "react-toastify";
import { OfferType } from "../../../../Types/JobPostType";
import { toastConfig } from "../../../../utils/configs";
import { convertNumberToCurrency } from "../../../../utils/tools";
import jobService from "../../../../service/jobService";

function ViewOffer({
  isOpen,
  onOpenChange,
  offer,
  acceptedOffer,
  jobId,
  setAcceptedOffer,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  offer: OfferType;
  jobId: string;
  acceptedOffer?: OfferType;
  setAcceptedOffer: (offer: OfferType | null) => void;
}) {
  const [submitLoading, setSubmitLoading] = useState(false);
  const applyJobHandle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitLoading(true);
    try {
      const response = await jobService.acceptOffer(jobId, offer._id);
      toast.success(response.data.message, toastConfig);
      setAcceptedOffer(offer);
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
              {offer.applicant.fname + " " + offer.applicant.lname + "'s offer"}
            </ModalHeader>

            <ModalBody>
              <div className="bg-gray-100 p-2 rounded-lg">
                <p className="text-gray-600">Note:</p>
                <p className="text-gray-800">{offer.note}</p>
              </div>
              <div className="bg-gray-100 p-2 rounded-lg">
                <p className="text-gray-600">Job Type:</p>
                <p className="text-gray-800">{offer.jobType}</p>
              </div>
              <div className="bg-gray-100 p-2 rounded-lg">
                <p className="text-gray-600">Salary:</p>
                <p className="text-gray-800">
                  {convertNumberToCurrency(offer.salary)}
                </p>
              </div>
            </ModalBody>

            <ModalFooter>
              <Button
                isDisabled={acceptedOffer !== null}
                color={"danger"}
                variant="light"
                onPress={onClose}
              >
                Cancel
              </Button>
              <Button
                isDisabled={acceptedOffer !== null}
                isLoading={submitLoading}
                type="submit"
                color={"primary"}
              >
                Accept Offer
              </Button>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
}

export default ViewOffer;
