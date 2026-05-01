import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Textarea,
} from "@nextui-org/react";
import { Rating } from "@smastrom/react-rating";

function AddEditReviewModal({
  isOpen,
  onOpenChange,
  title,
  isEditing,
  modalData,
  setModalData,
  isLoading,
  update,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  isEditing: boolean;
  modalData: {
    comment: string;
    rate: number;
  };
  setModalData: (data: { comment: string; rate: number }) => void;
  isLoading: boolean;
  update: () => void;
}) {
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    update();
  };
  return (
    <Modal size="xl" isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <form onSubmit={handleSubmit}>
            <ModalHeader className="flex flex-col gap-1">
              <h1 className="text-xl font-semibold">
                {isEditing ? "Edit" : "Add"} {title}
              </h1>
              <p className="text-gray-800 text-sm font-normal">
                Please provide your review and rating.
              </p>
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col gap-1">
                <p className="text-sm">Your Rate</p>
                <Rating
                  style={{ width: 150, height: 26 }}
                  value={modalData.rate || 0}
                  onChange={(value: number) =>
                    setModalData({ ...modalData, rate: value || 0 })
                  }
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm">Your Review</p>
                <Textarea
                  placeholder="Write your review here..."
                  value={modalData.comment}
                  onChange={(e) =>
                    setModalData({
                      ...modalData,
                      comment: e.target.value,
                    })
                  }
                  isRequired
                  rows={4}
                  className="w-full"
                />
              </div>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Close
              </Button>
              <Button isLoading={isLoading} color="primary" type="submit">
                {isEditing ? "Update" : "Add"} Review
              </Button>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
}

export default AddEditReviewModal;
