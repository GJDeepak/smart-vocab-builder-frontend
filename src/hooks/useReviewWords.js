import { useQuery } from "@tanstack/react-query";
import { getReviewWords } from "../api/word.api";

export const useReviewWords = () => {
  return useQuery({
    queryKey: ["reviewWords"],
    queryFn: getReviewWords,
  });
};