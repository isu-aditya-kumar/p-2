import { FaCamera } from "react-icons/fa";
import { Skeleton, useDisclosure } from "@nextui-org/react";
import { useContext, useState } from "react";
import ImageCropper from "../../../../components/main/ImageCropper";
import { UserContext } from "../../../../context/userContext";
import { ProfileContext } from "../../../../context/profileContext";
import userService from "../../../../service/userService";

function ProfilePic() {
  const { userData, setUserData, isOwner } = useContext(ProfileContext);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [image, setImage] = useState<string | null>(null);
  const { updateUserInfo } = useContext(UserContext);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target?.result as string);
      reader.readAsDataURL(file);
      onOpen();
    }
    e.target.value = "";
  };

  const submit = async (file: Blob) => {
    await userService.updateProfilePic(file).then((res) => {
      if (res.data) {
        setUserData({ ...userData, profilePic: res.data.url });
        if (updateUserInfo) {
          updateUserInfo({ profilePic: res.data.url });
        }
      }
    });
  };
  return (
    <div className="relative p-3 flex justify-end">
      <div className="group w-40 absolute h-40 rounded-full bg-white border-4 border-white bottom-0 left-3 overflow-hidden">
        {userData ? (
          <img
            src={userData.profilePic}
            alt="profile picture"
            className="w-full h-full object-cover"
          />
        ) : (
          <Skeleton className="w-full h-full rounded-full" />
        )}
        {isOwner && (
          <>
            <div className="absolute w-full h-full rounded-full bg-black/50 top-0 text-white flex items-center ease-in-out duration-250 justify-center text-2xl opacity-0 group-hover:opacity-100">
              <FaCamera />
            </div>
            <input
              type="file"
              name="profile"
              id="profile"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full h-full absolute top-0 left-0 opacity-0 rounded-full cursor-pointer"
            />
          </>
        )}
      </div>
      <ImageCropper
        title="Edit Profile Picture"
        isOpen={isOpen}
        image={image}
        submit={submit}
        viewport={{ width: 250, height: 250, type: "circle" }}
        onOpenChange={onOpenChange}
      />
    </div>
  );
}

export default ProfilePic;
