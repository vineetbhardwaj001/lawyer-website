import { useEffect, useRef, useState } from 'react';

export default function DossierModal({ dossier, onClose, onBook, onCopy }) {
  const [activeScopeIdx, setActiveScopeIdx] = useState(0);
  const modalRef = useRef(null);

  useEffect(() => {
    setActiveScopeIdx(0);
    if (modalRef.current) modalRef.current.scrollTop = 0;
  }, [dossier]);

  if (!dossier) return null;

  return (
    <div ref={modalRef} className="fixed inset-0 z-50 bg-[#EAE7E1] text-[#141413] overflow-y-auto">
      {/* DESKTOP FULL-SCREEN PRACTICE DOSSIER DETAIL */}
      <div className="desktop-only min-h-screen flex flex-col">
        <div className="max-w-[1380px] w-full mx-auto px-10 pt-6 pb-4 flex items-center justify-between border-b border-[#141413]/20">
          <div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#141413] hover:text-[#E6511A] transition-colors"
            >
              <span>&larr;</span>
              <span>Back to Practice Areas</span>
            </button>
            <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#7A756D] uppercase mt-1">
              SANDHYA GUPTA &amp; ASSOCIATES &middot; ADVOCATES &amp; SOLICITORS
            </div>
          </div>
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.12em] text-[#141413] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#E6511A]" />
            <span>CASE DOSSIER // {dossier.num} OF 04</span>
          </div>
        </div>

        <div className="max-w-[1380px] w-full mx-auto px-10 pt-8 pb-7 border-b border-[#141413]/20">
          <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#9A7A4E] uppercase">{dossier.eyebrow}</div>
          <div className="inline-block mt-2">
            <h2 className="font-display uppercase text-[68px] xl:text-[78px] leading-[0.95] text-[#141413]">{dossier.title}</h2>
            <div className="h-[4px] bg-[#E6511A] w-full mt-1" />
          </div>
          <p className="mt-4 text-[15px] text-[#3F3C37] max-w-[680px]">{dossier.subtitle}</p>
        </div>

        <div className="max-w-[1380px] w-full mx-auto px-10 flex-1 grid grid-cols-12">
          <div className="col-span-8 pr-10 py-9 border-r border-[#141413]/20">
            <div className="font-mono-tech text-[10.5px] tracking-[0.14em] text-[#9A7A4E] uppercase mb-4">
              SERVICES &amp; LITIGATION SCOPE
            </div>
            <div className="border border-[#141413]/45 divide-y divide-[#141413]/45 bg-[#EFECE7]/60">
              {dossier.scopes.map((sc, idx) => {
                const isOpen = idx === activeScopeIdx;
                return (
                  <div key={sc.num} className={`p-6 transition-colors ${isOpen ? 'bg-[#F5F2EC]' : 'hover:bg-[#F5F2EC]/60'}`}>
                    <button
                      type="button"
                      onClick={() => setActiveScopeIdx(idx)}
                      className="w-full flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-[23px] tracking-[0.01em] text-[#141413]">
                        {sc.num} &mdash; {sc.name}
                      </span>
                      <span className={`text-[22px] font-light ${isOpen ? 'text-[#E6511A]' : 'text-[#141413]'}`}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <>
                        <p className="mt-3 text-[14px] leading-[1.6] text-[#3A3732] max-w-[660px]">{sc.desc}</p>
                        <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1 font-mono-tech text-[10.5px] text-[#9A7A4E]">
                          {sc.tags.map((tag) => (
                            <span key={tag}>&bull; {tag}</span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-span-4 pl-10 py-9">
            <div className="rounded-[16px] bg-[#11100E] text-[#F5F2EB] p-7 shadow-2xl sticky top-8">
              <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#9A7A4E] uppercase">
                {dossier.num} / RESOLUTION ROADMAP
              </div>
              <h3 className="mt-1 font-display uppercase text-[34px] leading-tight text-white">5-STEP RESOLUTION</h3>

              <div className="mt-6 relative pl-8 space-y-5">
                <div className="absolute left-[11px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-[#E6511A] via-[#E6511A]/60 to-white/15" />
                {dossier.steps.map((st, i) => {
                  const isFirst = i === 0;
                  return (
                    <div key={st} className="relative flex items-center gap-3.5">
                      <span
                        className={`absolute -left-[32px] w-6 h-6 rounded-full flex items-center justify-center font-mono-tech text-[10px] font-bold ${
                          isFirst ? 'bg-[#E6511A] text-white ring-4 ring-[#E6511A]/30' : 'bg-[#1D1B18] border border-white/25 text-[#A8A29A]'
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span className={`text-[13.5px] ${isFirst ? 'text-white font-semibold' : 'text-[#A8A29A]'}`}>{st}</span>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onBook(dossier.matterType)}
                className="mt-8 w-full py-3.5 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white text-[13.5px] font-semibold shadow-lg transition-all"
              >
                Book Confidential Review &rarr;
              </button>

              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="font-mono-tech text-[9px] tracking-[0.14em] text-[#8A847C] uppercase">DIRECT CONSULTATION LINE</div>
                <button
                  type="button"
                  onClick={() => onCopy('+91 9911077828')}
                  className="mt-1 text-[17px] font-bold tracking-[0.02em] text-white hover:text-[#E6511A] transition-colors"
                >
                  +91 9911077828
                </button>
                <div className="mt-3 px-3 py-1.5 rounded-[5px] border border-white/12 font-mono-tech text-[8.5px] tracking-[0.12em] text-[#8A847C] uppercase">
                  {dossier.courtBadge}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE PRACTICE DOSSIER DETAIL VIEW */}
      <div className="mobile-only min-h-screen flex justify-center bg-[#080706]">
        <div className="w-full max-w-[402px] mx-auto bg-[#EAE7E1] text-[#141413] min-h-screen flex flex-col justify-between pb-6">
          <div>
            <div className="px-5 py-4 border-b border-[#141413]/15 flex items-center justify-between">
              <button type="button" onClick={onClose} className="flex items-center gap-2.5 text-left">
                <span className="text-[18px] leading-none">&larr;</span>
                <div className="leading-tight">
                  <div className="text-[13px] font-bold">Back</div>
                  <div className="text-[10px] text-[#6B655D]">Practice Dossier</div>
                </div>
              </button>
              <span className="font-mono-tech text-[10px] text-[#E6511A] uppercase">{dossier.num} / DOSSIER</span>
            </div>

            <div className="px-5 pt-6">
              <div className="font-mono-tech text-[10px] font-semibold tracking-[0.1em] text-[#3A3732] uppercase pb-1.5 border-b border-[#141413]/40 inline-block">
                {dossier.num} / {dossier.title}
              </div>
              <h2 className="mt-3 font-serif-ed font-bold uppercase text-[32px] leading-[1.06] text-[#141413]">
                {dossier.title}
              </h2>

              <div className="mt-5 space-y-2.5">
                {dossier.scopes.map((sc, idx) => {
                  const isOpen = idx === activeScopeIdx;
                  return (
                    <div key={sc.num} className="rounded-[12px] bg-[#F5F3EE] border border-[#141413]/15 px-4 py-3.5 shadow-sm">
                      <button
                        type="button"
                        onClick={() => setActiveScopeIdx(idx)}
                        className="w-full flex items-center gap-2 text-left text-[13.5px] font-bold text-[#141413]"
                      >
                        <span className="text-[10px] text-[#3A3732]">{isOpen ? '▼' : '▶'}</span>
                        <span>{sc.name}</span>
                      </button>
                      {isOpen && <p className="mt-2 pl-4 text-[12px] leading-[1.5] text-[#4C4841]">{sc.desc}</p>}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-[14px] bg-[#161513] text-[#F5F2EB] p-4 shadow-lg">
                <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#C8C3BC] uppercase">5-STEP RESOLUTION SUMMARY</div>
                <div className="mt-3.5 grid grid-cols-5 gap-1 text-center">
                  {dossier.steps.map((st, i) => (
                    <div key={st}>
                      <div className={`font-mono-tech text-[10px] font-bold ${i === 0 ? 'text-[#E6511A]' : 'text-[#C8C3BC]'}`}>
                        0{i + 1}
                      </div>
                      <div className="text-[8.5px] text-[#9A938A] leading-tight mt-1">{st.split(' ')[0]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 pt-6">
            <button
              type="button"
              onClick={() => onBook(dossier.matterType)}
              className="w-full py-3.5 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white text-[14px] font-semibold shadow-lg"
            >
              Book Consultation &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
