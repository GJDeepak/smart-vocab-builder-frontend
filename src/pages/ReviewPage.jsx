import { useState } from "react";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import ReviewCard from "../components/ReviewCard";
import DevModeToggle from "../components/DevModeToggle";

import { useReviewWords } from "../hooks/useReviewWords";
import { useReviewWord } from "../hooks/useReviewWord";

export default function ReviewPage() {
  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [devMode, setDevMode] =
    useState(false);

  const {
    data: words = [],
    isLoading,
  } = useReviewWords();

  const reviewMutation =
    useReviewWord();

  const currentWord =
    words[currentIndex];

  const handleReview = async (
    result
  ) => {
    try {
      await reviewMutation.mutateAsync({
        wordId: currentWord._id,
        result,
        devMode,
      });

      setCurrentIndex((prev) =>
        prev + 1
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto p-4 md:p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">
              Review Mode
            </h1>

            <p className="text-gray-500">
              Words Due Today:
              {" "}
              {words.length}
            </p>
          </div>
        </div>

        <DevModeToggle
          enabled={devMode}
          onChange={setDevMode}
        />

        <div className="mt-6">
          {isLoading && <Loader />}

          {!isLoading &&
            words.length === 0 && (
              <EmptyState
                title="No words to review today 🎉"
              />
            )}

          {!isLoading &&
            words.length > 0 &&
            currentWord && (
              <ReviewCard
                word={currentWord}
                onReview={
                  handleReview
                }
              />
            )}

          {!isLoading &&
            currentIndex >=
              words.length &&
            words.length > 0 && (
              <EmptyState
                title="Review Session Completed 🎉"
              />
            )}
        </div>
      </div>
    </>
  );
}