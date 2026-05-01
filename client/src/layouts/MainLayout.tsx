import { Outlet } from "react-router-dom";
import Navbar from "../components/main/Header";
import Footer from "../components/main/Footer";

function MainLayout() {
  return (
    <div className="w-full min-h-dvh flex flex-col bg-gray-50">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}

export default MainLayout;
