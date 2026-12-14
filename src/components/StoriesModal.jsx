import { ARCHIVE_STORIES } from '../data/firmData';

export default function StoriesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#161513] border border-white/15 rounded-[16px] max-w-[660px] w-full max-h-[84vh] overflow-y-auto p-6 sm:p-7 text-[#F5F2EB] shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close client stories"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm"
        >
          &times;
        </button>
        <div className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[#C89B54] uppercase">
          3,000+ HAPPY CLIENTS &bull; VERIFIED CLIENT TESTIMONIALS
        </div>
        <h3 className="font-display text-[34px] uppercase mt-1">CLIENT VOICES ARCHIVE</h3>
        <div className="mt-5 space-y-4">
          {ARCHIVE_STORIES.map((story) => (
            <div key={story.tag} className="rounded-[10px] bg-[#1F1D1A] border border-white/10 p-4">
              <div className="font-mono-tech text-[10px] text-[#E6511A] uppercase">{story.tag}</div>
              <p className="mt-2 text-[14px] leading-relaxed">{story.quote}</p>
            </div>
          ))}
          <div className="rounded-[10px] bg-[#141311] border border-white/10 p-4 text-[12px] text-[#9A938A] leading-relaxed">
            <span className="text-[#C89B54] font-mono-tech uppercase text-[10px] block mb-1">BAR COUNCIL OF INDIA DISCLAIMER</span>
            As per the rules of the Bar Council of India, Advocates are not permitted to solicit or advertise their work. All information displayed is strictly for informational purposes and does not constitute solicitation or create a lawyer-client relationship.
          </div>
        </div>
      </div>
    </div>
  );
}
