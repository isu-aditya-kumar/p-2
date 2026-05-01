import { createContext, ReactNode } from "react";
import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import userService from "../service/userService";
import { UserContext } from "./userContext";

export const ProfileContext = createContext<any>({});

export function ProfileContextProvider({ children }: { children: ReactNode }) {
  const { id } = useParams();
  const { userInfo } = useContext(UserContext);
  const [userData, setUserData] = useState<any>();
  const [isOwner, setIsOwner] = useState(false);
  useEffect(() => {
    setUserData(null);
    setIsOwner(false);
    userService
      .getUserById(id ?? "")
      .then((res) => {
        setUserData(res.data);
        if (userInfo && userInfo.id === res.data.id) setIsOwner(true);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);
  return (
    <ProfileContext.Provider value={{ userData, setUserData, isOwner }}>
      {children}
    </ProfileContext.Provider>
  );
}
