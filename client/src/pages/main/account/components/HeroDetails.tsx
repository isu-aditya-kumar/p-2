import { Button, Skeleton, useDisclosure } from "@nextui-org/react";
import { useContext } from "react";
import { AiFillMessage } from "react-icons/ai";
import { FaUserPlus } from "react-icons/fa";
import { ProfileContext } from "../../../../context/profileContext";

import EditDetailsModal from "./EditDetailsModal";
import { timeAgo } from "../../../../utils/timeAgo";

function HeroDetails() {
  const { userData, isOwner } = useContext(ProfileContext);

  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <div className="px-5 pb-2 flex max-md:flex-col gap-2  justify-between">
      <div>
        {!userData && (
          <>
            <Skeleton className="h-8 w-[300px]  rounded-full" />
            <Skeleton className="h-4 mt-2 w-[150px] rounded-full" />
            <Skeleton className="h-4 mt-2 w-[200px] rounded-full" />
          </>
        )}
        {userData && (
          <h1 className="text-3xl font-semibold">
            {`${userData.fname} ${userData.lname}`}
          </h1>
        )}
        {userData && userData.jobTitle && (
          <p className="text-gray-500">{userData.jobTitle}</p>
        )}
        {userData && (
          <p className="text-gray-500">{`Joined ${timeAgo(
            userData.joined
          )}`}</p>
        )}
      </div>
      <div className="flex gap-2 items-end">
        {isOwner ? (
          <Button onPress={onOpen} color="primary" className="flex-1">
            Edit Profile
          </Button>
        ) : (
          <>
            <Button
              color="primary"
              className="flex-1"
              startContent={<FaUserPlus />}
            >
              Follow
            </Button>
            <Button
              color="primary"
              className="flex-1"
              startContent={<AiFillMessage />}
            >
              Message
            </Button>
          </>
        )}
      </div>
      <EditDetailsModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </div>
  );
}

export default HeroDetails;
