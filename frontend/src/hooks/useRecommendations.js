import { useCallback } from "react";
import recommendationService from "../services/recommendation/recommendationService";
import useFetch from "./useFetch";

export default function useRecommendations(params = {}) {
  const fetcher = useCallback(
    () => recommendationService.getPersonalized(params),
    [params]
  );
  return useFetch(fetcher, false);
}
