import { useState } from "react";
import { useAddWord } from "../hooks/useAddWord";

export default function AddWordForm() {
  const [word, setWord] =
    useState("");

  const mutation = useAddWord();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!word.trim()) return;

    mutation.mutate(
      { word },
      {
        onSuccess: () => {
          setWord("");
        },
      }
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl p-4 shadow-sm"
    >
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter a new word..."
          value={word}
          onChange={(e) =>
            setWord(e.target.value)
          }
          className="flex-1 border rounded-lg p-3"
        />

        <button
          type="submit"
          disabled={mutation.isPending}
          className="bg-black text-white px-5 rounded-lg"
        >
          {mutation.isPending
            ? "Adding..."
            : "Add"}
        </button>
      </div>
    </form>
  );
}