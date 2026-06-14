import { useState } from "react";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import ReviewCard from "../components/ReviewCard";
import DevModeToggle from "../components/DevModeToggle";

import { useReviewWords } from "../hooks/useReviewWords";
import { useReviewWord } from "../hooks/useReviewWord";

export default function ReviewPage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [devMode, setDevMode] =useState(false);

  
  const {
    data: words = [],
    isLoading,
  } = useReviewWords();
  
  const totalWords = words.length;

  const currentPosition =
    Math.min(
      currentIndex + 1,
      totalWords
    );

  const reviewMutation = useReviewWord();

  const currentWord = words[currentIndex];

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
  <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
    <Navbar />

    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold">
          Review Mode
        </h1>

        <p className="text-slate-500 mt-3">
          Strengthen your memory with spaced repetition
        </p>

        {totalWords > 0 && (
          <div className="mt-4 inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-medium">
            Reviewing {currentPosition} of {totalWords}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border p-5 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-slate-500">
              Words Due Today
            </p>

            <h2 className="text-3xl font-bold mt-1">
              {words.length}
            </h2>
          </div>

          <div className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-xl font-semibold">
            Review Session
          </div>
        </div>
      </div>

      {/* Dev Mode */}
      <div className="mb-6">
        <DevModeToggle
          enabled={devMode}
          onChange={setDevMode}
        />
      </div>

      {/* Content */}
      {isLoading && (
        <div className="bg-white rounded-3xl border p-12">
          <Loader />
        </div>
      )}

      {!isLoading &&
        words.length === 0 && (
          <div className="bg-white rounded-3xl border shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">
              🎉
            </div>

            <h2 className="text-2xl font-bold">
              All Done
            </h2>

            <p className="text-slate-500 mt-2">
              No words are due for review today.
            </p>
          </div>
        )}

      {!isLoading &&
        words.length > 0 &&
        currentWord && (
          <div className="animate-fadeIn">
            <ReviewCard
              word={currentWord}
              onReview={handleReview}
            />
          </div>
        )}

      {!isLoading &&
        currentIndex >= words.length &&
        words.length > 0 && (
          <div className="bg-white rounded-3xl border shadow-sm p-12 text-center">
            <div className="text-6xl mb-4">
              🚀
            </div>

            <h2 className="text-3xl font-bold">
              Session Completed
            </h2>

            <p className="text-slate-500 mt-2">
              Great work! All review items are finished.
            </p>
          </div>
        )}
    </div>
  </div>
);
}