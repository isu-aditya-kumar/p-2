export const customStyles = {
  control: (provided: any) => ({
    ...provided,
    backgroundColor: "#F4F4F5", // White background
    borderColor: "#ffffff", // Light gray border
    color: "#000000", // Black text
    borderRadius: "8px", // Rounded corners
    padding: "4px", // Inner padding
    boxShadow: "none", // Remove default shadow
    "&:hover": {
      borderColor: "#ffffff", // Slightly darker on hover
      backgroundColor: "#E4E4E7",
    },
  }),
  input: (provided: any) => ({
    ...provided,
    color: "#000000", // Input text color
  }),
  menu: (provided: any) => ({
    ...provided,
    backgroundColor: "#ffffff", // White background for dropdown
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)", // Subtle shadow
    zIndex: 10, // Ensure dropdown appears above other elements
  }),
  option: (provided: any, { isFocused }: any) => ({
    ...provided,
    backgroundColor: isFocused ? "#f0f0f0" : "#ffffff", // Highlight on hover
    color: "#000000", // Black text for options
  }),
};
