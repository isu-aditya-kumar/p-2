import { JobPostType, OfferType } from "../../../../Types/JobPostType";
import { Rating } from "@smastrom/react-rating";
import { convertNumberToCurrency } from "../../../../utils/tools";
import { Skeleton, useDisclosure } from "@nextui-org/react";
import ViewOffer from "./ViewOffer";
import { useContext, useState } from "react";
import { UserContext } from "../../../../context/userContext";
import { timeAgo } from "../../../../utils/timeAgo";
function OfferList({
  job,
  isLoading,
  setAccepted,
}: {
  job: JobPostType;
  isLoading: boolean;
  setAccepted: (offer: OfferType | null) => void;
}) {
  const [selected, setSelected] = useState<OfferType>({
    _id: "",
    applicant: {
      _id: "",
      fname: "",
      lname: "",
      profilePic: "",
      ratings: {
        employer: { average: 0, count: 0 },
        employee: { average: 0, count: 0 },
        overall: { average: 0, count: 0 },
      },
    },
    note: "",
    salary: 0,
    jobType: "",
    createdAt: "",
  });
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { userInfo } = useContext(UserContext);

  const handleViewOffer = (offer: OfferType) => {
    if (job.postedBy._id !== userInfo?.id) {
      return;
    }
    setSelected(offer);
    onOpen();
  };

  return (
    <div className="account-box">
      <ViewOffer
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        offer={selected}
        acceptedOffer={job?.acceptedOffer}
        jobId={job ? job._id : ""}
        setAcceptedOffer={setAccepted}
      />
      <h1 className="font-medium text-lg">Offers Received</h1>
      <div className="flex flex-col gap-1 mt-2">
        {isLoading && (
          <>
            <Skeleton className="h-12 w-full rounded-lg" />
            <Skeleton className="h-12 w-full rounded-lg" />
          </>
        )}
        {job &&
          job.offers &&
          job.offers.map((offer) => (
            <div
              onClick={() => handleViewOffer(offer)}
              className={`w-full ${
                offer._id == job.acceptedOffer?._id
                  ? "bg-green-100 hover:bg-green-200 order-first"
                  : "bg-gray-100 hover:bg-gray-200"
              } p-2 flex flex-col gap-1 rounded-lg ${
                job.postedBy._id !== userInfo?.id ? "" : "cursor-pointer"
              }`}
            >
              {offer._id == job.acceptedOffer?._id && (
                <p className="text-sm font-semibold">Selected Offer</p>
              )}
              <div className="flex justify-between items-center">
                <div className="flex gap-1 items-center">
                  <img
                    src={offer.applicant.profilePic}
                    alt="profile pic"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h1 className="text-sm font-semibold">
                      {offer.applicant.fname + " " + offer.applicant.lname}
                    </h1>
                    <Rating
                      style={{ width: 80, height: 15 }}
                      value={offer.applicant.ratings.overall.average}
                      readOnly
                    />
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <h1 className="text-sm font-semibold">
                    {timeAgo(offer.createdAt)}
                  </h1>
                  <h1>{convertNumberToCurrency(offer.salary)}</h1>
                </div>
              </div>
            </div>
          ))}
        {!isLoading && job && job.offers && job.offers.length === 0 && (
          <div className="text-gray-500 text-sm">No offers received yet.</div>
        )}
      </div>
    </div>
  );
}

export default OfferList;
