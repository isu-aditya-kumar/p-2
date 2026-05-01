import { Button, Skeleton, useDisclosure } from "@nextui-org/react";
import { useContext, useState } from "react";
import { FaCamera } from "react-icons/fa";
import ImageCropper from "../../../../components/main/ImageCropper";
import { ProfileContext } from "../../../../context/profileContext";
import userService from "../../../../service/userService";

function CoverPic() {
  const { userData, setUserData, isOwner } = useContext(ProfileContext);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [image, setImage] = useState<string | null>(null);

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
    await userService.updateCoverPic(file).then((res) => {
      if (res.data) {
        setUserData({ ...userData, coverPic: res.data.url });
      }
    });
  };
  return (
    <div className="relative w-full h-52">
      {userData ? (
        <img
          src={userData.coverPic}
          alt="cover photo"
          className=" w-full h-full object-cover"
        />
      ) : (
        <Skeleton className=" w-full h-full" />
      )}
      {isOwner && (
        <>
          <Button
            startContent={<FaCamera />}
            className="absolute bottom-3 right-5"
          >
            <input
              type="file"
              name="cover"
              id="coverPhoto"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full h-full absolute top-0 left-0 opacity-0 rounded-full cursor-pointer"
            />
            Edit cover photo
          </Button>
          <ImageCropper
            title="Edit Cover Photo"
            isOpen={isOpen}
            image={image}
            submit={submit}
            viewport={{ width: 1000, height: 208 }}
            onOpenChange={onOpenChange}
          />
        </>
      )}
    </div>
  );
}

export default CoverPic;
