export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-16 right-5 z-50 px-4 py-2.5 rounded-full bg-[#141413] text-[#F5F2EB] border border-[#E6511A]/60 font-mono-tech text-[11.5px] shadow-xl"
    >
      {message}
    </div>
  );
}
