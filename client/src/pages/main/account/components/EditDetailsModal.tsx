import { useContext, useEffect, useState } from "react";
import { ProfileContext } from "../../../../context/profileContext";
import {
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  Textarea,
} from "@nextui-org/react";
import userService from "../../../../service/userService";
import { toast } from "react-toastify";
import { toastConfig } from "../../../../utils/configs";
function EditDetailsModal({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { userData, setUserData } = useContext(ProfileContext);
  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [about, setAbout] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);

  useEffect(() => {
    setFName(userData?.fname);
    setLName(userData?.lname);
    setAbout(userData?.about);
    setJobTitle(userData?.jobTitle);
  }, [isOpen]);

  const submit = async (e: any) => {
    e.preventDefault();
    setBtnLoading(true);
    userService
      .updateUser({ fName, lName, about, jobTitle })
      .then((res) => {
        setUserData(res.data);
        toast.success("Profile Details Updated", toastConfig);
        onOpenChange(false);
      })
      .catch((_) => {
        toast.error("Profile Details Update failed", toastConfig);
      })
      .finally(() => {
        setBtnLoading(false);
      });
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="xl">
      <ModalContent>
        {(onClose) => (
          <form onSubmit={submit}>
            <ModalHeader className="flex flex-col gap-1">
              Edit Profile
            </ModalHeader>
            <ModalBody>
              <Input
                label="First Name"
                size="sm"
                value={fName}
                isRequired
                onChange={(e) => setFName(e.target.value)}
              />
              <Input
                label="Last Name"
                size="sm"
                value={lName}
                isRequired
                onChange={(e) => setLName(e.target.value)}
              />
              <Input
                label="Job Title"
                size="sm"
                value={jobTitle}
                isRequired
                onChange={(e) => setJobTitle(e.target.value)}
              />
              <Textarea
                label="About"
                size="sm"
                isRequired
                value={about}
                onChange={(e) => setAbout(e.target.value)}
              />
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Close
              </Button>
              <Button isLoading={btnLoading} color="primary" type="submit">
                Save
              </Button>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
}

export default EditDetailsModal;
