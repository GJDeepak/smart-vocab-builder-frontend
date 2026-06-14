export default function DevModeToggle({
  enabled,
  onChange,
}) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e) =>
            onChange(e.target.checked)
          }
          className="w-5 h-5"
        />

        <span className="font-semibold text-slate-800">
          Developer Test Mode
        </span>
      </label>

      <p className="mt-3 text-sm text-slate-600">
        Wrong Answer → 1 Minute
      </p>

      <p className="text-sm text-slate-600">
        Correct Answer → 3 Minutes
      </p>
    </div>
  );
}