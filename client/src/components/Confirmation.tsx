import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@nextui-org/react";

export default function Confirmaton({
  title,
  description,
  onConfirm,
  onOpenChange,
  isOpen,
  isLoading,
  isDeletion,
}: {
  title: string;
  description: string;
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
  isOpen: boolean;
  isLoading?: boolean;
  isDeletion?: boolean;
}) {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">{title}</ModalHeader>
            <ModalBody>
              <p>{description}</p>
            </ModalBody>
            <ModalFooter>
              <Button
                color={isDeletion ? "primary" : "danger"}
                variant="light"
                onPress={onClose}
              >
                Cancel
              </Button>
              <Button
                isLoading={isLoading}
                color={isDeletion ? "danger" : "primary"}
                onPress={onConfirm}
              >
                {isDeletion ? "Delete" : "Confirm"}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
