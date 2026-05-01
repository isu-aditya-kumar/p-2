import { Button, Link, Skeleton } from "@nextui-org/react";
import { Rating } from "@smastrom/react-rating";
import { FaUserPlus } from "react-icons/fa";
import { UserCardType } from "../../../../Types/UserCardType";

function UserSearchList({
  userResults,
  isLoading,
}: {
  userResults: UserCardType[];
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <>
        <UserCardSkelton />
        <UserCardSkelton />
      </>
    );
  }
  return (
    <>
      {userResults.map((user) => (
        <div
          className="border-1 border-gray-200 px-5 py-3 rounded-lg bg-white flex gap-3 justify-between items-center mb-3"
          key={user._id}
        >
          <div className="flex items-center gap-3">
            <img
              src={user.profilePic}
              alt={`${user.fname} ${user.lname}`}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <Link
                href={"/account/" + user._id}
                className="text-lg font-semibold text-black"
              >
                {user.fname} {user.lname}
              </Link>
              <div className="text-sm text-gray-500">
                {user.jobTitle || "No job title"}
              </div>
              <Rating
                style={{ width: 80, height: 15 }}
                value={user.ratings.overall.average}
                readOnly
              />
            </div>
          </div>
          <Button color="primary" startContent={<FaUserPlus />}>
            Follow
          </Button>
        </div>
      ))}
      {!isLoading && userResults.length == 0 && (
        <div className="text-gray-500 text-sm px-1 account-box">
          There is no user found
        </div>
      )}
    </>
  );
}

export default UserSearchList;

const UserCardSkelton = () => (
  <div className="border-1 border-gray-200 px-5 py-3 rounded-lg bg-white flex gap-3 justify-between items-center mb-3">
    <div className="w-12 h-12 rounded-full">
      <Skeleton className="w-12 h-12 rounded-full" />
    </div>
    <div className="w-full flex flex-col gap-1">
      <Skeleton className="h-4 w-2/6 rounded-full" />
      <Skeleton className="h-2 w-1/6 rounded-full" />
      <Skeleton className="h-3 w-2/6 rounded-full" />
    </div>
  </div>
);
