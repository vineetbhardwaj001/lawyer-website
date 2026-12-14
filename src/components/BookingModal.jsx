import { useEffect, useState } from 'react';
import {
  DESKTOP_BOOKING_CHAMBERS,
  DESKTOP_MATTER_TYPES,
  DESKTOP_TIME_SLOTS,
  MOBILE_CHAMBERS,
  MOBILE_MATTER_TYPES,
  MOBILE_TIME_SLOTS
} from '../data/firmData';

export default function BookingModal({ isOpen, initialMatter, initialChamber, onClose }) {
  const [selectedChamber, setSelectedChamber] = useState(initialChamber || 'Preet Vihar HQ');
  const [selectedMatter, setSelectedMatter] = useState(initialMatter || 'Matrimonial');
  const [selectedSlot, setSelectedSlot] = useState('12:00 PM');
  const [mobileSlot, setMobileSlot] = useState('Today, 4:30 PM');

  const [desktopName, setDesktopName] = useState('');
  const [desktopPhone, setDesktopPhone] = useState('');
  const [desktopEmail, setDesktopEmail] = useState('');
  const [desktopNote, setDesktopNote] = useState('');
  const [desktopSuccessMsg, setDesktopSuccessMsg] = useState('');

  const [mobileName, setMobileName] = useState('');
  const [mobilePhone, setMobilePhone] = useState('');
  const [mobileSuccessMsg, setMobileSuccessMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setSelectedMatter(initialMatter || 'Matrimonial');
    setSelectedChamber(initialChamber || 'Preet Vihar HQ');
    setDesktopSuccessMsg('');
    setMobileSuccessMsg('');
  }, [isOpen, initialMatter, initialChamber]);

  if (!isOpen) return null;

  const handleDesktopSubmit = (e) => {
    e.preventDefault();
    const ref = 'SGA-' + Math.floor(100000 + Math.random() * 900000);
    setDesktopSuccessMsg(
      `Thank you, ${desktopName.trim()}. Your privileged consultation (${ref}) for ${selectedMatter} at ${selectedChamber} (${selectedSlot}) has been registered. Protected under Section 126 of the Indian Evidence Act.`
    );
    setDesktopName('');
    setDesktopPhone('');
    setDesktopEmail('');
    setDesktopNote('');
  };

  const handleMobileSubmit = (e) => {
    e.preventDefault();
    const ref = 'SGA-' + Math.floor(100000 + Math.random() * 900000);
    setMobileSuccessMsg(
      `Confirmed for ${mobileName.trim()} (${ref}) — ${selectedMatter} at ${selectedChamber} (${mobileSlot}). Our associate desk will contact you shortly.`
    );
    setMobileName('');
    setMobilePhone('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Schedule a Confidential Consultation"
      className="fixed inset-0 z-50 modal-backdrop overflow-y-auto no-scrollbar"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* DESKTOP FULL-SCREEN SPLIT VIEW */}
      <div
        className="desktop-only min-h-full w-full flex justify-center p-4 lg:p-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="my-auto w-full max-w-[1160px] rounded-[16px] overflow-hidden shadow-2xl grid grid-cols-12 border border-white/10">
          <div className="col-span-5 relative bg-[#11100E] text-[#F5F2EB] p-7 xl:p-8 flex flex-col justify-between overflow-hidden booking-obsidian-col">
            <div>
              <div className="font-serif-ed text-[16px] tracking-[0.04em] uppercase">SANDHYA GUPTA &amp; ASSOCIATES</div>
              <div className="font-mono-tech text-[9px] tracking-[0.18em] text-[#8A847C] uppercase mt-0.5">ADVOCATES &amp; SOLICITORS</div>

              <div className="mt-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6511A]/15 border border-[#E6511A]/40 font-mono-tech text-[9.5px] tracking-[0.12em] text-[#F28C63] uppercase">
                <span>&#128274;</span>
                <span>ATTORNEY-CLIENT PRIVILEGE</span>
              </div>

              <h3 className="mt-3 font-serif-ed font-bold text-[36px] xl:text-[40px] leading-[1.03] tracking-[-0.01em] uppercase text-white">
                SCHEDULE A<br />CONFIDENTIAL<br />CONSULTATION
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-[#A8A29A] max-w-[330px]">
                Privileged legal counsel for critical matrimonial, corporate, civil, and criminal matters.
              </p>

              <div className="mt-5">
                <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#8A847C] uppercase mb-2">
                  &#9906; SELECT CHAMBER / OFFICE
                </div>
                <div className="space-y-2">
                  {DESKTOP_BOOKING_CHAMBERS.map((ch) => {
                    const active = ch === selectedChamber;
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setSelectedChamber(ch)}
                        className={`bk-ch-btn ${active ? 'is-active' : ''}`}
                      >
                        <span className="bk-ch-check">{active ? '✓' : ''}</span>
                        <span>{ch}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-[12px] text-[#B9B3AA] space-y-1">
              <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#C89B54] uppercase mb-2">CONFIDENTIAL PRIVILEGE DESK</div>
              <div>&#9742; &nbsp;+91 9911077828</div>
              <div>&#9993; &nbsp;lawyersandhya@gmail.com</div>
              <div>&#9201; &nbsp;Mon&ndash;Sat &middot; 9:00 AM &ndash; 6:00 PM</div>
              <div className="pt-2 text-[10.5px] text-[#7D7870]">Protected under Section 126 of the Indian Evidence Act, 1872.</div>
            </div>
          </div>

          <div className="col-span-7 bg-[#EFECE7] text-[#141413] p-7 xl:p-9 relative flex flex-col justify-center">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking dialog"
              className="absolute top-6 right-7 flex flex-col items-center gap-1 group"
            >
              <span className="w-9 h-9 rounded-full border border-[#141413]/20 group-hover:bg-[#141413] group-hover:text-white flex items-center justify-center text-[18px] transition-colors">
                &times;
              </span>
              <span className="font-mono-tech text-[8.5px] tracking-[0.14em] text-[#6B655D]">CLOSE</span>
            </button>

            <div className="max-w-[560px] w-full mx-auto">
              <div className="font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#3A3732] uppercase">
                CONFIDENTIAL CONSULTATION BOOKING
              </div>

              {!desktopSuccessMsg ? (
                <form onSubmit={handleDesktopSubmit} className="mt-4 space-y-3.5">
                  <div>
                    <label htmlFor="bkName" className="booking-label">
                      YOUR FULL NAME <span className="text-[#E6511A]">*</span>
                    </label>
                    <input
                      type="text"
                      id="bkName"
                      required
                      value={desktopName}
                      onChange={(e) => setDesktopName(e.target.value)}
                      placeholder="e.g., Vikram Malhotra"
                      className="booking-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="bkPhone" className="booking-label">
                      PHONE / WHATSAPP NUMBER <span className="text-[#E6511A]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="bkPhone"
                      required
                      value={desktopPhone}
                      onChange={(e) => setDesktopPhone(e.target.value)}
                      placeholder="+91 99110 77828"
                      className="booking-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="bkEmail" className="booking-label">
                      EMAIL ADDRESS <span className="text-[#E6511A]">*</span>
                    </label>
                    <input
                      type="email"
                      id="bkEmail"
                      required
                      value={desktopEmail}
                      onChange={(e) => setDesktopEmail(e.target.value)}
                      placeholder="e.g., v.malhotra@domain.com"
                      className="booking-input"
                    />
                  </div>

                  <div>
                    <span className="booking-label mb-2">
                      SELECT MATTER TYPE <span className="text-[#E6511A]">*</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {DESKTOP_MATTER_TYPES.map((val) => {
                        const active = val === selectedMatter;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setSelectedMatter(val)}
                            className={`bk-matter-btn ${active ? 'is-active' : ''}`}
                          >
                            {active ? `✓ ${val}` : val}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="booking-label mb-2">
                      PREFERRED TIME SLOT <span className="text-[#E6511A]">*</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {DESKTOP_TIME_SLOTS.map((val) => {
                        const active = val === selectedSlot;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setSelectedSlot(val)}
                            className={`bk-slot-btn ${active ? 'is-active' : ''}`}
                          >
                            {active ? `• ${val}` : val}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bkNote" className="booking-label">
                      BRIEF SUMMARY OF MATTER / QUERY (OPTIONAL)
                    </label>
                    <textarea
                      id="bkNote"
                      rows={2}
                      value={desktopNote}
                      onChange={(e) => setDesktopNote(e.target.value)}
                      placeholder="Briefly describe your legal requirement or urgent matter..."
                      className="booking-input resize-none no-scrollbar"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white font-semibold text-[14px] shadow-lg shadow-[#E6511A]/20 transition-all"
                  >
                    Confirm Confidential Appointment &rarr;
                  </button>
                  <div className="text-center text-[11px] text-[#6B655D]">
                    &#10003; Secure &amp; Encrypted &middot; Appointment confirmation details will be sent via SMS &amp; Email
                  </div>
                </form>
              ) : (
                <div className="mt-6 rounded-[14px] bg-white border border-[#E6511A]/40 p-6 shadow-md">
                  <div className="font-mono-tech text-[11px] text-[#E6511A] uppercase tracking-[0.12em]">
                    PRIVILEGED APPOINTMENT CONFIRMED
                  </div>
                  <p className="mt-2.5 text-[14.5px] text-[#1D1B18] leading-relaxed">{desktopSuccessMsg}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 px-5 py-2 rounded-full bg-[#141413] text-white text-[12.5px] font-medium"
                  >
                    Return to Website
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE BOTTOM-SHEET OVERLAY */}
      <div
        className="mobile-only min-h-full w-full flex items-end justify-center pt-10"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="w-full max-w-[402px] mx-auto bg-[#EFECE7] text-[#141413] rounded-t-[26px] px-5 pt-3 pb-7 shadow-2xl border-t border-white">
          <div className="w-10 h-1 rounded-full bg-[#141413]/20 mx-auto mb-4" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#141413]">Book Confidential Call</h3>
              <p className="text-[12px] text-[#6B655D] mt-0.5">Direct consultation with Senior Associates</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking sheet"
              className="w-8 h-8 rounded-full bg-[#141413]/8 flex items-center justify-center text-[18px] text-[#141413]"
            >
              &times;
            </button>
          </div>

          {!mobileSuccessMsg ? (
            <form onSubmit={handleMobileSubmit} className="mt-5 space-y-4">
              <div>
                <div className="font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] text-[#4C4841] uppercase mb-2">
                  SELECT MATTER TYPE
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MOBILE_MATTER_TYPES.map((val) => {
                    const active = selectedMatter.toLowerCase().includes(val.toLowerCase());
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setSelectedMatter(val)}
                        className={`m-matter-btn ${active ? 'is-active' : ''}`}
                      >
                        {active ? `✓ ${val}` : val}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] text-[#4C4841] uppercase mb-2">
                  CHAMBER / LOCATION
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MOBILE_CHAMBERS.map((val) => {
                    const active = selectedChamber.toLowerCase().includes(val.split(' ')[0].toLowerCase());
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setSelectedChamber(val)}
                        className={`m-bk-ch-btn ${active ? 'is-active' : ''}`}
                      >
                        {val === 'Preet Vihar HQ' ? `⚲ ${val}` : val}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] text-[#4C4841] uppercase mb-2">
                  AVAILABLE TIME SLOTS
                </div>
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {MOBILE_TIME_SLOTS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setMobileSlot(val)}
                      className={`m-slot-btn ${val === mobileSlot ? 'is-active' : ''}`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] text-[#4C4841] uppercase">
                  CONTACT DETAILS
                </div>
                <input
                  type="text"
                  required
                  value={mobileName}
                  onChange={(e) => setMobileName(e.target.value)}
                  placeholder="Enter full name"
                  className="mobile-booking-input"
                />
                <input
                  type="tel"
                  required
                  value={mobilePhone}
                  onChange={(e) => setMobilePhone(e.target.value)}
                  placeholder="+91 • Phone number"
                  className="mobile-booking-input"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white text-[14px] font-semibold shadow-lg"
              >
                Confirm Appointment &rarr;
              </button>
            </form>
          ) : (
            <div className="mt-5 rounded-[12px] bg-white border border-[#E6511A]/40 p-4">
              <div className="font-mono-tech text-[10px] text-[#E6511A] uppercase">APPOINTMENT CONFIRMED</div>
              <p className="mt-1.5 text-[13px] text-[#1D1B18] leading-relaxed">{mobileSuccessMsg}</p>
              <button
                type="button"
                onClick={onClose}
                className="mt-3 w-full py-2 rounded-full bg-[#141413] text-white text-[12px] font-medium"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
