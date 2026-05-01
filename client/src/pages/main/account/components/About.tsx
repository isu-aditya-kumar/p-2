import { useContext } from "react";
import { ProfileContext } from "../../../../context/profileContext";
import { Skeleton } from "@nextui-org/react";

function About() {
  const { userData } = useContext(ProfileContext);
  if (!userData)
    return (
      <div className="account-box">
        <h1 className="font-medium text-lg">About</h1>
        <Skeleton className="h-3 mt-2 w-2/5 rounded-full" />
        <Skeleton className="h-3 mt-2 w-3/5 rounded-full" />
        <Skeleton className="h-3 mt-2 w-3/5 rounded-full" />
      </div>
    );

  if (!userData.about) {
    return null;
  }

  return (
    <div className="account-box">
      <h1 className="font-medium text-lg">About</h1>
      <p className="text-gray-500">{userData.about}</p>
    </div>
  );
}

export default About;
