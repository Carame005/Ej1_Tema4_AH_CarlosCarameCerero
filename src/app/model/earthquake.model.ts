export interface EarthquakeResponse {
  features: Feature[];
}

export interface Feature {
  properties: {
    mag: number;
    place: string;
    time: number;
  };
}
