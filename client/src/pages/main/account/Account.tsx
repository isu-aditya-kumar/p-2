import Ratings from "./components/Ratings";
import Experiences from "./components/Experiences";
import About from "./components/About";
import ProfilePic from "./components/ProfilePic";
import CoverPic from "./components/CoverPic";
import HeroDetails from "./components/HeroDetails";

function Account() {
  return (
    <div className="w-full max-w-[1000px] mx-auto flex flex-col gap-2 max-lg:px-5">
      <div className="bg-white rounded-lg border-1 border-gray-200">
        <CoverPic />
        <ProfilePic />
        <HeroDetails />
      </div>
      <div className="flex flex-col md:flex-row gap-2">
        <div className="md:w-1/3">
          <Ratings />
        </div>
        <div className="md:w-2/3 flex flex-col gap-5">
          <About />
          <Experiences />
        </div>
      </div>
    </div>
  );
}

export default Account;
