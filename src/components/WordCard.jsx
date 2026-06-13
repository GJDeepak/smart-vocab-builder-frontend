export default function WordCard({
  word,
}) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <h3 className="text-lg font-bold">
        {word.word}
      </h3>

      <p className="mt-3 text-gray-700">
        {word.definition}
      </p>

      {word.example && (
        <p className="italic text-sm text-gray-500 mt-3">
          "{word.example}"
        </p>
      )}

      <div className="mt-4 text-sm text-blue-600">
        Next Review:
        {" "}
        {new Date(
          word.nextReviewDate
        ).toLocaleDateString()}
      </div>
    </div>
  );
}