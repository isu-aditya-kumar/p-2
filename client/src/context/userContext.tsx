import { createContext, ReactNode, useEffect, useState } from "react";
import userService from "../service/userService";
import LoadingSection from "../components/LoadingSection";

type userType = {
  id: string;
  email: string;
  fname: string;
  lname: string;
  role: string;
  profilePic: string;
};

type contextType = {
  userInfo?: userType | null;
  setUserInfo?: (data: userType | null) => void;
  updateUserInfo?: (data: any) => void;
};
export const UserContext = createContext<contextType>({});

export function UserContextProvider({ children }: { children: ReactNode }) {
  const [userInfo, setUserInfo] = useState<userType | null>();
  const [loading, setLoading] = useState(true);
  const verifyUser = async () => {
    userService
      .getUser()
      .then((res) => {
        setUserInfo(res.data);
      })
      .catch((err) => {
        console.error("Error fetching user data:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  useEffect(() => {
    verifyUser();
  }, []);

  const updateUserInfo = (data: any) => {
    if (userInfo) setUserInfo({ ...userInfo, ...data });
  };
  return (
    <UserContext.Provider value={{ userInfo, setUserInfo, updateUserInfo }}>
      {loading ? <LoadingSection classNames="h-screen" /> : children}
    </UserContext.Provider>
  );
}
