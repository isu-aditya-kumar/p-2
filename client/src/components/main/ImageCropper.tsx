import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@nextui-org/react";
import { useEffect, useRef, useState } from "react";
import Croppie from "croppie";
import "croppie/croppie.css";
import { base64ToBlob } from "../../utils/tools";
import { toast } from "react-toastify";
import { toastConfig } from "../../utils/configs";

function ImageCropper({
  isOpen,
  image,
  onOpenChange,
  submit,
  viewport,
  title,
}: {
  isOpen: boolean;
  image: string | null;
  onOpenChange: (open: boolean) => void;
  submit: (file: Blob) => void;
  viewport: {
    width: number;
    height: number;
    type?: Croppie.CropType | undefined;
  };
  title: string;
}) {
  const croppieRef = useRef<HTMLDivElement | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);
  const [croppieInstance, setCroppieInstance] = useState<Croppie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  // Initialize Croppie
  useEffect(() => {
    var width = viewport.width;
    var height = viewport.height;
    if (modalBodyRef.current) {
      var modalWidth = modalBodyRef.current.offsetWidth - 100;
      if (modalWidth < width) {
        width = modalWidth;
        height = (viewport.height / viewport.width) * modalWidth;
      }
    }
    if (isOpen && croppieRef.current) {
      const instance = new Croppie(croppieRef.current, {
        viewport: { width, height, type: viewport.type },
        boundary: { width: width + 50, height: height + 50 },
        showZoomer: true,
        enableResize: false,
        enableOrientation: true,
      });

      setCroppieInstance(instance);
    }

    return () => {
      croppieInstance?.destroy();
      setCroppieInstance(null);
    };
  }, [isOpen]);

  // Bind image once Croppie instance is set
  useEffect(() => {
    if (image && croppieInstance) {
      croppieInstance
        .bind({ url: image })
        .catch((err) => console.error("Croppie bind error:", err));
    }
  }, [image, croppieInstance]);

  const handleSubmit = async () => {
    if (croppieInstance) {
      try {
        setIsLoading(true);
        const croppedImage = await croppieInstance.result({
          type: "base64",
          size: "viewport",
        });
        const blob = base64ToBlob(croppedImage);
        await submit(blob);
        toast.success("Image Updated", toastConfig);
        onOpenChange(false);
      } catch (e) {
        toast.warning("Failed to update", toastConfig);
      } finally {
        setIsLoading(false);
      }
    }
  };
  return (
    <Modal
      size="xl"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      ref={modalBodyRef}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              {title}
            </ModalHeader>
            <ModalBody>
              <div>
                <div ref={croppieRef}></div>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Close
              </Button>
              <Button
                isLoading={isLoading}
                color="primary"
                onPress={handleSubmit}
              >
                Save Photo
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

export default ImageCropper;
