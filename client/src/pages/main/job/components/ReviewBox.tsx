import { Avatar, Button, Link, useDisclosure } from "@nextui-org/react";
import { Rating } from "@smastrom/react-rating";
import { MdAdd, MdEdit } from "react-icons/md";
import { ReviewType, UserType } from "../../../../Types/JobPostType";
import AddEditReviewModal from "./AddEditReviewModal";
import { useState } from "react";
import jobService from "../../../../service/jobService";
import { toast } from "react-toastify";
import { toastConfig } from "../../../../utils/configs";
import { timeAgo } from "../../../../utils/timeAgo";

function ReviewBox({
  title,
  isOwner,
  currentReview,
  changeData,
}: {
  title: string;
  isOwner: boolean;
  currentReview: {
    review: ReviewType | null;
    user: UserType | null;
    jobId: string;
  };
  changeData: (data: ReviewType) => void;
}) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [modalData, setModalData] = useState({
    comment: currentReview.review?.comment || "",
    rate: currentReview.review?.rate || 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  const updateReview = () => {
    setIsLoading(true);
    if (!currentReview.review) {
      jobService
        .addReview(currentReview.jobId, modalData)
        .then((res) => {
          setModalData({ comment: "", rate: 0 });
          toast.success(res.data.message, toastConfig);
          changeData(res.data.review);
          onOpenChange();
        })
        .catch((err) => {
          toast.error(
            err.response?.data?.message || "Failed to add review",
            toastConfig
          );
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      jobService
        .updateReview(currentReview.review._id, modalData)
        .then((res) => {
          setModalData({ comment: "", rate: 0 });
          toast.success(res.data.message, toastConfig);
          changeData(res.data.review);
          onOpenChange();
        })
        .catch((err) => {
          toast.error(
            err.response?.data?.message || "Failed to update review",
            toastConfig
          );
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  };

  const postedReview = () => (
    <div className="account-box flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <h1 className="font-medium text-lg">{title}</h1>
        {isOwner && (
          <div
            onClick={onOpen}
            className="p-2  rounded-full text-gray-800 hover:bg-gray-100 cursor-pointer transition-all duration-200 ease-in-out"
          >
            <MdEdit />
          </div>
        )}
      </div>

      <p className="text-gray-600 text-sm">{currentReview.review?.comment}</p>
      <div className="flex justify-between items-center">
        <Link
          href={"/account/" + currentReview.user?._id}
          className="flex items-center gap-3"
        >
          <Avatar
            src={currentReview.user?.profilePic || ""}
            alt="Profile picture"
            size="sm"
            className="flex-shrink-0"
          />
          <div>
            <div className="text-sm font-medium text-gray-900">
              {`${currentReview.user?.fname} ${currentReview.user?.lname}`}
            </div>
            <div className="text-xs text-gray-500">
              {timeAgo(currentReview.review?.createdAt)}
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Rating
            style={{ width: 80, height: 16 }}
            value={currentReview.review?.rate || 0}
            readOnly
          />
          <span className="text-sm font-medium">
            {currentReview.review?.rate || 0}
          </span>
        </div>
      </div>
    </div>
  );

  const addReview = () => (
    <div className="account-box flex flex-col gap-3">
      <h1 className="font-medium text-lg">{title}</h1>
      <p className="text-gray-600 text-sm">
        Share your experience about this job with others.
      </p>
      <Button
        className="w-full"
        color="primary"
        variant="solid"
        startContent={<MdAdd size={18} />}
        onPress={onOpen}
      >
        Add Your Review
      </Button>
    </div>
  );

  const noReview = () => (
    <div className="account-box flex flex-col gap-2">
      <h1 className="font-medium text-lg">{title}</h1>
      <p className="text-gray-600 text-sm">No reviews yet.</p>
    </div>
  );

  const renderContent = () => {
    if (currentReview.review) return postedReview();
    if (isOwner) return addReview();
    return noReview();
  };

  return (
    <>
      {renderContent()}
      <AddEditReviewModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        title={title}
        isEditing={currentReview.review ? true : false}
        modalData={modalData}
        setModalData={setModalData}
        isLoading={isLoading}
        update={updateReview}
      />
    </>
  );
}

export default ReviewBox;
