import Navbar from "../components/Navbar";
import AddWordForm from "../components/AddWordForm";
import WordCard from "../components/WordCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

import { useWords } from "../hooks/useWords";

export default function DashboardPage() {
  const {
    data,
    isLoading,
    isError,
  } = useWords();

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto p-4 md:p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">
            My Vocabulary
          </h1>

          <p className="text-gray-500 mt-2">
            Save and review words using
            spaced repetition.
          </p>
        </div>

        <AddWordForm />

        <div className="mt-8">
          {isLoading && <Loader />}

          {isError && (
            <EmptyState
              title="Something went wrong"
            />
          )}

          {!isLoading &&
            data?.length === 0 && (
              <EmptyState
                title="No words added yet"
              />
            )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data?.map((word) => (
              <WordCard
                key={word._id}
                word={word}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}