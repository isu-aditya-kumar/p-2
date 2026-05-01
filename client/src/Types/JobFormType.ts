interface Coordinates {
  lat: number;
  lng: number;
}


export interface JobFormData {
  coordinates: Coordinates;
  title: string;
  description: string;
  price: number;
  isNegotiable: boolean;
  jobType: string;
  location: string;
  locationName: string;
}
