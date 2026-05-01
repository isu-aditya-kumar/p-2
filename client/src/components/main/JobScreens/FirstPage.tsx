import {
  Checkbox,
  Input,
  Select,
  SelectItem,
  Textarea,
} from "@nextui-org/react";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import { customStyles } from "./createJobStyles";
import { JobFormData } from "../../../Types/JobFormType";
import { useState } from "react";

export default function FirstPage({
  jobDetails,
  updateJobDetails,
}: {
  jobDetails: JobFormData;
  updateJobDetails: (key: string, value: any) => void;
}) {
  const [placeDetail, setPlaceDetails] = useState<any>(
    jobDetails.locationName ? { label: jobDetails.locationName } : null
  );
  const handlePlaceSelect = async (place: any) => {
    const placeId = place?.value?.place_id;
    setPlaceDetails(place);
    updateJobDetails("locationName", place.label);
    updateJobDetails("location", placeId);

    if (placeId) {
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ placeId }, (results, status) => {
        if (results && status === "OK" && results.length > 0) {
          const location = results[0].geometry.location;
          updateJobDetails("coordinates", {
            lat: location.lat(),
            lng: location.lng(),
          });
        } else {
          console.error("Error fetching details:", status);
        }
      });
    }
  };

  return (
    <>
      <Input
        label="Job Title"
        size="sm"
        placeholder="EX: Gardener Needed for Lawn Maintenance"
        value={jobDetails.title}
        isRequired
        onChange={(e) => updateJobDetails("title", e.target.value)}
      />
      <Select
        label="Job Type"
        size="sm"
        selectedKeys={[jobDetails.jobType]}
        isRequired
        onChange={(e) => updateJobDetails("jobType", e.target.value)}
      >
        <SelectItem key="task">Task Based</SelectItem>
        <SelectItem key="day">Day Payment</SelectItem>
        <SelectItem key="hour">Hour Payment</SelectItem>
      </Select>
      <Textarea
        label="Job Description"
        size="sm"
        placeholder="EX: I am looking for an experienced gardener..."
        value={jobDetails.description}
        isRequired
        onChange={(e) => updateJobDetails("description", e.target.value)}
      />
      <div className="flex gap-2">
        <Input
          startContent={
            <div className="pointer-events-none flex items-center">
              <span className="text-default-400 text-small">Rs.</span>
            </div>
          }
          type="number"
          label="Price"
          size="sm"
          placeholder="0.00"
          isRequired
          validate={(val: string) =>
            parseFloat(val) > 0 ? null : "Price must be greater than 0"
          }
          value={String(jobDetails.price)}
          onChange={(e) =>
            updateJobDetails("price", parseFloat(e.target.value))
          }
        />
        <Checkbox
          isSelected={jobDetails.isNegotiable}
          onValueChange={() =>
            updateJobDetails("isNegotiable", !jobDetails.isNegotiable)
          }
          size="sm"
        >
          Negotiable
        </Checkbox>
      </div>
      <GooglePlacesAutocomplete
        apiKey={import.meta.env.VITE_GOOGLE_PLACES_API_KEY}
        selectProps={{
          required: true,
          value: placeDetail,
          styles: customStyles,
          onChange: handlePlaceSelect,
          placeholder: "Select location",
        }}
      />
    </>
  );
}
