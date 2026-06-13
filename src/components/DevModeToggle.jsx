export default function DevModeToggle({
  enabled,
  onChange,
}) {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) =>
            onChange(e.target.checked)
          }
        />

        <div>
          <p className="font-medium">
            Dev Mode
          </p>

          <p className="text-sm text-gray-600">
            Wrong = 1 minute
            <br />
            Correct = 3 minutes
          </p>
        </div>
      </div>
    </div>
  );
}