import { Route, Routes, useHref, useNavigate } from "react-router-dom";
import HomePage from "./pages/main/home/HomePage";
import LoginPage from "./pages/main/login/LoginPage";
import RegisterPage from "./pages/main/register/RegisterPage";
import MainLayout from "./layouts/MainLayout";
import { NextUIProvider } from "@nextui-org/react";
import { UserContextProvider } from "./context/userContext.tsx";
import { ToastContainer } from "react-toastify";
import Feed from "./pages/main/feed/Feed.tsx";
import Account from "./pages/main/account/Account.tsx";
import JobPage from "./pages/main/job/JobPage.tsx";
import AccountLayout from "./layouts/AccountLayout.tsx";
import PostedJobs from "./pages/main/account/PostedJobs.tsx";
import WorkingJobs from "./pages/main/account/WorkingJobs.tsx";
import SearchPage from "./pages/main/search/SearchPage.tsx";
function App() {
  const navigate = useNavigate();
  return (
    <NextUIProvider navigate={navigate} useHref={useHref}>
      <UserContextProvider>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/account/:id/" element={<AccountLayout />}>
              <Route index element={<Account />} />
              <Route path="posted-jobs" element={<PostedJobs />} />
              <Route path="working-jobs" element={<WorkingJobs />} />
            </Route>
            <Route path="/job/:id" element={<JobPage />} />
            <Route path="/search" element={<SearchPage />} />
          </Route>
        </Routes>
        <ToastContainer />
      </UserContextProvider>
    </NextUIProvider>
  );
}

export default App;
