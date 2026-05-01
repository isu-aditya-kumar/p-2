import React from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { LuImagePlus } from "react-icons/lu";

function SecondPage({
  images,
  setImages,
  existingImages,
  setExistingImages,
}: {
  images: File[];
  setImages: (images: File[]) => void;
  existingImages?: string[];
  setExistingImages?: (images: string[]) => void;
}) {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImages(filesArray);
    }
  };

  const removeImage = (image: any) => {
    const newImages = images.filter((img) => img !== image);
    setImages(newImages);
  };
  return (
    <>
      <div className="relative flex flex-col items-center gap-2 bg-zinc-100 hover:bg-zinc-200 p-5 rounded-lg  text-zinc-500">
        <LuImagePlus className="text-2xl" />
        <p className="text-sm">Click here to upload.</p>
        <input
          className="absolute top-0 opacity-0 right-0 w-full h-full cursor-pointer"
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageChange}
        />
      </div>
      <div className="grid grid-cols-3 gap-4">
        {existingImages &&
          existingImages.map((image, index) => (
            <ImagePreview
              key={index+"existing"}
              index={index}
              src={image}
              removeImage={() => {
                if (setExistingImages) {
                  const newImages = existingImages.filter(
                    (img) => img !== image
                  );
                  setExistingImages(newImages);
                }
              }}
            />
          ))}
        {images.map((image, index) => (
          <ImagePreview
            key={index+"new"}
            index={index}
            src={URL.createObjectURL(image)}
            removeImage={() => removeImage(image)}
          />
        ))}
      </div>
    </>
  );
}

export default SecondPage;

const ImagePreview = ({
  index,
  src,
  removeImage,
}: {
  index: number;
  src: string;
  removeImage: () => void;
}) => {
  return (
    <div
      className="border-2 aspect-square rounded shadow relative overflow-hidden"
    >
      <img
        src={src}
        alt={`Preview ${index}`}
        className="w-full h-full object-cover"
      />
      <div className="p-1 bg-gray-300 absolute top-1 right-1 cursor-pointer rounded-full">
        <IoIosCloseCircleOutline className="text-xl font-semibold" onClick={removeImage} />
      </div>
    </div>
  );
};
