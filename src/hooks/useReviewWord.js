import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { reviewWord } from "../api/word.api";

export const useReviewWord = () => {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: reviewWord,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["reviewWords"],
      });

      queryClient.invalidateQueries({
        queryKey: ["words"],
      });
    },
  });
};