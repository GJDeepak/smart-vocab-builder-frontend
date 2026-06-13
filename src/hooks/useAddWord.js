import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import { addWord } from "../api/word.api";

export const useAddWord = () => {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: addWord,

    onSuccess: () => {
      toast.success(
        "Word added successfully"
      );

      queryClient.invalidateQueries({
        queryKey: ["words"],
      });
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });
};