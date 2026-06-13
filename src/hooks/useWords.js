import { useQuery } from "@tanstack/react-query";
import { getWords } from "../api/word.api";

export const useWords = () => {
  return useQuery({
    queryKey: ["words"],
    queryFn: getWords,
  });
};