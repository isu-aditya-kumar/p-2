import { Outlet } from "react-router-dom";
import { ProfileContextProvider } from "../context/profileContext";

function AccountLayout() {
  return (
    <ProfileContextProvider>
      <Outlet />
    </ProfileContextProvider>
  );
}

export default AccountLayout
