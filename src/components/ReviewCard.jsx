import { useState } from "react";

export default function ReviewCard({ word, onReview }) {
  const [revealed, setRevealed] = useState(false);

  return (
    // <div className="bg-white rounded-xl shadow-sm p-6">
    <div className="bg-white rounded-[16px] shadow-lg border p-10">
      {/* <h2 className="text-3xl font-bold"> */}
      <h2 className="text-5xl font-black text-center">
        {word.word}
      </h2>

      {!revealed ? (
        <button
          onClick={() =>
            setRevealed(true)
          }
          className="mt-8 px-8 py-3 bg-black text-white rounded-2xl font-semibold hover:scale-105 transition"
        >
          Reveal
        </button>
      ) : (
        <>
          <div className="mt-6">
            <h3 className="font-semibold">
              Definition
            </h3>

            <p className="mt-2 text-gray-700">
              {word.definition}
            </p>
          </div>

          {word.example && (
            <div className="mt-4">
              <h3 className="font-semibold">
                Example
              </h3>

              <p className="italic text-gray-500 mt-2">
                "{word.example}"
              </p>
            </div>
          )}

          {/* <div className="flex gap-4 mt-8">
            <button
              onClick={() =>
                onReview("correct")
              }
              className="flex-1 bg-green-600 text-white py-3 rounded-lg"
              >
              Got It Right
            </button>

            <button
              onClick={() =>
                onReview("wrong")
              }
              className="flex-1 bg-red-600 text-white py-3 rounded-lg"
              >
              Needs Work
            </button>
          </div> */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <button
              onClick={() =>
                onReview("correct")
              }
              className="bg-emerald-600 hover:bg-emerald-800 text-white py-4 rounded-2xl font-semibold"
            >
              ✅ Got It Right
            </button>

            <button
                onClick={() =>
                  onReview("wrong")
                }
              className="bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-semibold"
            >
              ❌ Needs Work
            </button>
          </div>
        </>
      )}
    </div>
  );
}