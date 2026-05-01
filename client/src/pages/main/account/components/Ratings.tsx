import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import { useContext } from "react";
import { ProfileContext } from "../../../../context/profileContext";
import { Skeleton } from "@nextui-org/react";
function Ratings() {
  const { userData } = useContext(ProfileContext);
  return (
    <div className="account-box">
      <h1 className="font-medium text-lg">Reviews and ratings</h1>
      {!userData && (
        <>
          <div className="flex gap-5">
            <Skeleton className="h-10 w-1/5 rounded-full" />
            <div className="flex flex-col gap-1 w-full">
              <Skeleton className="h-5 w-3/5 rounded-full" />
              <Skeleton className="h-3 w-2/5 rounded-full" />
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-1">
            <div className="font-medium flex flex-col gap-1">
              <div>Employee Rating</div>
              <Skeleton className="h-1 w-full rounded-full" />
            </div>
            <div className="font-medium flex flex-col gap-1">
              <div>Employer Rating</div>
              <Skeleton className="h-1 w-full rounded-full" />
            </div>
          </div>
        </>
      )}
      {userData && (
        <>
          <div className="flex gap-5">
            <div className="font-semibold text-4xl">
              {userData.ratings
                ? userData.ratings.overall.average.toFixed(1)
                : "N/A"}
            </div>
            <div>
              <Rating
                style={{ width: 130, height: 25 }}
                value={userData.ratings ? userData.ratings.overall.average : 0}
                readOnly
              />
              <div className="text-gray-500 text-sm">
                {userData.ratings
                  ? `Based on ${userData.ratings.overall.count} rating${
                      userData.ratings.overall.count > 1 ? "s" : ""
                    }`
                  : "No ratings yet"}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-1">
            <div className="font-medium flex flex-col gap-1">
              <div className="flex justify-between">
                <div>Employee Rating</div>
                <div>
                  {userData.ratings && userData.ratings.employee.count > 0
                    ? userData.ratings.employee.average.toFixed(1)
                    : "N/A"}
                </div>
              </div>
              <div className="bg-gray-200 h-1 rounded-full overflow-hidden">
                <div
                  className={`bg-green-500 h-1`}
                  style={
                    userData.ratings && userData.ratings.employee.average > 0
                      ? { width: `${userData.ratings.employee.average * 20}%` }
                      : { width: 0, opacity: 0 }
                  }
                ></div>
              </div>
            </div>
            <div className="font-medium flex flex-col gap-1">
              <div className="flex justify-between font-medium">
                <div>Employer Rating</div>
                <div>
                  {userData.ratings && userData.ratings.employer.count > 0
                    ? userData.ratings.employer.average.toFixed(1)
                    : "N/A"}
                </div>
              </div>
              <div className="bg-gray-200 h-1 rounded-full overflow-hidden">
                <div
                  className={`bg-green-500 h-1`}
                  style={
                    userData.ratings && userData.ratings.employer.average > 0
                      ? { width: `${userData.ratings.employer.average * 20}%` }
                      : { width: 0, opacity: 0 }
                  }
                ></div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Ratings;
