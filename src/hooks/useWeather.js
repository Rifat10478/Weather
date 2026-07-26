import { useQuery } from "@tanstack/react-query";
import { getWeather } from "../api/weatherApi";

export default function useWeather(city, unit) {
  return useQuery({
    queryKey: ["weather", city, unit],
    queryFn: () => getWeather(city, unit),
    enabled: !!city,
    staleTime: 1000 * 60 * 10, // 10 minutes cache
  });
}