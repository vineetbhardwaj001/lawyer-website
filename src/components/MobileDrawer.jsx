import { MOBILE_NAV_LINKS } from '../data/firmData';

export default function MobileDrawer({ isOpen, activeNav, onClose, onNavigate, onOpenBooking }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex items-start justify-center p-4 pt-14"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#161513] border border-white/15 rounded-[18px] w-full max-w-[360px] p-6 text-[#F5F2EB] shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Menu"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm"
        >
          &times;
        </button>
        <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#E6511A] uppercase">NAVIGATION // DELHI NCR</div>
        <nav aria-label="Mobile Navigation" className="mt-4 flex flex-col gap-3 text-[18px] font-serif-ed">
          {MOBILE_NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className={`mobile-nav-link ${activeNav === link.id ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => onOpenBooking('Confidential Consultation')}
          className="mt-6 w-full py-3 rounded-full bg-[#E6511A] text-white text-[13px] font-semibold"
        >
          Book Confidential Call &rarr;
        </button>
      </div>
    </div>
  );
}
