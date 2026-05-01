import { LuSearch, LuSettings2 } from "react-icons/lu";
import {
  Input,
  NavbarContent,
  Modal,
  ModalContent,
  ModalBody,
  useDisclosure,
  Select,
  SelectItem,
  Slider,
} from "@nextui-org/react";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import { customStyles } from "./JobScreens/createJobStyles";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function SearchComponent() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, onOpenChange } = useDisclosure();
  const [searchText, setSearchText] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<any>(null);
  const [jobType, setJobType] = useState<string>("none");
  const [range, setRange] = useState<number[]>([0, 100000]);
  const [status, setStatus] = useState<string>("none");

  // Initialize filter values if window location has search params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const queryParam = params.get("query");
    if (queryParam) {
      setSearchText(queryParam);
    }

    const jobTypeParam = params.get("jobType");
    if (jobTypeParam) {
      setJobType(jobTypeParam);
    }

    const locationParam = params.get("location");
    if (locationParam) {
      setSelectedLocation({ label: locationParam, value: {} });
    }

    const minPrice = params.get("minPrice");
    const maxPrice = params.get("maxPrice");
    const newRange = [...range];

    if (minPrice) {
      newRange[0] = parseInt(minPrice);
    }

    if (maxPrice) {
      newRange[1] = parseInt(maxPrice);
    }

    if (minPrice || maxPrice) {
      setRange(newRange);
    }

    const statusParam = params.get("status");
    if (statusParam) {
      setStatus(statusParam);
    }
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateToResults();
  };

  useEffect(() => {
    if (!isOpen) {
      navigateToResults();
    }
  }, [isOpen]);

  const navigateToResults = () => {
    if (searchText.trim() === "") {
      return;
    }
    navigate(
      `/search?query=${encodeURIComponent(searchText)}${
        jobType != "none" ? `&jobType=${jobType}` : ""
      }${
        selectedLocation != null ? `&location=${selectedLocation.label}` : ""
      }${range[0] != 0 ? `&minPrice=${range[0]}` : ""}${
        range[1] != 100000 ? `&maxPrice=${range[1]}` : ""
      }${status != "none" ? `&status=${status}` : ""}`
    );
  };

  return (
    <NavbarContent className="hidden sm:flex gap-2" justify="center">
      <form onSubmit={handleSearchSubmit}>
        <Input
          classNames={{
            base: "w-[500px] h-10",
            mainWrapper: "h-full",
            input: "text-small",
            inputWrapper:
              "h-full font-normal text-default-500 bg-default-400/20",
          }}
          value={searchText}
          type="search"
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Type to search..."
          startContent={
            <button
              type="submit"
              className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
            >
              <LuSearch />
            </button>
          }
        />
      </form>
      <div
        onClick={() => onOpenChange()}
        className="flex items-center justify-center w-10 h-10 rounded-full cursor-pointer hover:bg-default-400/30 transition-colors duration-200"
      >
        <LuSettings2 className="text-xl" />
      </div>
      <Modal
        placement="top"
        closeButton={<></>}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(_) => (
            <>
              <ModalBody>
                <div className="flex">
                  <div className="flex-1">
                    <GooglePlacesAutocomplete
                      apiKey={import.meta.env.VITE_GOOGLE_PLACES_API_KEY}
                      selectProps={{
                        required: true,
                        styles: customStyles,
                        placeholder: "Select location",
                        value: selectedLocation,
                        onChange: setSelectedLocation,
                      }}
                    />
                  </div>
                  {selectedLocation && (
                    <button
                      type="button"
                      onClick={() => setSelectedLocation(null)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="flex gap-2">
                  <Select
                    label="Job Type"
                    size="sm"
                    isRequired
                    selectedKeys={[jobType]}
                    onChange={(e) => setJobType(e.target.value)}
                  >
                    <SelectItem key="none">All Types</SelectItem>
                    <SelectItem key="task">Task Based</SelectItem>
                    <SelectItem key="day">Day Payment</SelectItem>
                    <SelectItem key="hour">Hour Payment</SelectItem>
                  </Select>
                  <Select
                    label="Status"
                    size="sm"
                    isRequired
                    selectedKeys={[status]}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <SelectItem key="none">All</SelectItem>
                    <SelectItem key="open">Open</SelectItem>
                    <SelectItem key="in-progress">In progress</SelectItem>
                    <SelectItem key="closed">Closed</SelectItem>
                  </Select>
                </div>
                <Slider
                  className="max-w-md"
                  defaultValue={[100, 100000]}
                  formatOptions={{ style: "currency", currency: "LKR" }}
                  label="Price Range"
                  maxValue={100000}
                  minValue={0}
                  value={range}
                  onChange={(e) => setRange(Array.isArray(e) ? e : [e])}
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLocation(null);
                    setJobType("none");
                    setRange([0, 100000]);
                    setStatus("none");
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors duration-200"
                >
                  Clear All Filters
                </button>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </NavbarContent>
  );
}

export default SearchComponent;
