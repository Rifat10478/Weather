import { useQuery } from "@tanstack/react-query";
import { getForecast } from "../api/weatherApi";

export default function useForecast(city, unit) {
  return useQuery({
    queryKey: ["forecast", city, unit],
    queryFn: () => getForecast(city, unit),
    enabled: !!city,
    staleTime: 1000 * 60 * 10,
  });
}