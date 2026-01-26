export default function FeedbackSettings() {
  return (
    <div className="space-y-4 max-w-xl">
      <h2 className="text-xl font-semibold">Feedback</h2>
      <textarea
        className="w-full h-32 p-2 rounded bg-[var(--os-hover)]/20"
        placeholder="Tell us what you think..."
      />
      <button className="px-4 py-2 rounded bg-blue-500 text-white">
        Submit
      </button>
    </div>
  );
}
