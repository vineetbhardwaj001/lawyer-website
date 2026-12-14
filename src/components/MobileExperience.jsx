import { useEffect, useRef, useState } from 'react';
import { CHAMBERS, DOSSIERS, PROCESS_STEPS } from '../data/firmData';

export default function MobileExperience({
  onNavigate,
  activeDossierId,
  onSelectDossier,
  onInspectDossier,
  onOpenDrawer,
  onOpenBooking,
  onOpenStories,
  onCopy
}) {
  const mobileRootRef = useRef(null);
  const mTimelineRef = useRef(null);
  const mOrbRef = useRef(null);
  const mSpineFillRef = useRef(null);
  const mStepRefs = useRef([]);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [mActiveStepIdx, setMActiveStepIdx] = useState(0);

  const handleCarouselScroll = (e) => {
    const el = e.currentTarget;
    const idx = Math.min(3, Math.round(el.scrollLeft / (el.clientWidth * 0.82)));
    if (idx !== carouselIdx) setCarouselIdx(idx);
  };

  // Lightweight IntersectionObserver reveal + scroll-driven Section 03 white orb on Mobile
  useEffect(() => {
    const root = mobileRootRef.current;
    if (!root) return;

    const revealEls = root.querySelectorAll('.m-reveal');
    let observer = null;
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      revealEls.forEach((el) => observer.observe(el));
    }

    let rafId = null;
    const updateMobileTimeline = () => {
      rafId = null;
      const timeline = mTimelineRef.current;
      const orb = mOrbRef.current;
      const fill = mSpineFillRef.current;
      const first = mStepRefs.current[0];
      const last = mStepRefs.current[PROCESS_STEPS.length - 1];
      if (!timeline || !orb || !fill || !first || !last) return;

      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = vh * 0.72;
      const endY = vh * 0.3;
      const total = Math.max(1, rect.height + (startY - endY) * 0.35);
      const raw = (startY - rect.top) / total;
      const progress = Math.min(1, Math.max(0, raw));

      const yStart = first.offsetTop + first.offsetHeight / 2 - 7;
      const yEnd = last.offsetTop + last.offsetHeight / 2 - 7;
      const yNow = yStart + (yEnd - yStart) * progress;

      orb.style.transform = `translate3d(0, ${yNow}px, 0)`;
      fill.style.transform = `scaleY(${progress})`;

      const nextIdx = Math.min(PROCESS_STEPS.length - 1, Math.floor(progress * 3.99));
      setMActiveStepIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(updateMobileTimeline);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateMobileTimeline();

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={mobileRootRef} className="mobile-only">
      {/* MOBILE SECTION 01 — HERO (Header lives inside Hero only) */}
      <section id="m-home" className="hero-surface grain-light relative text-[#141413] overflow-hidden">
        <header className="mobile-header px-5 h-[62px] flex items-center justify-between text-[#141413]">
          <a
            href="#m-home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('m-home');
            }}
            className="flex items-center gap-2.5"
          >
            <img src="./assets/scales_logo_transparent.png" alt="Scales Logo" className="w-6 h-6 object-contain" />
            <span className="text-[14.5px] font-semibold tracking-[-0.01em] text-[#141413]">Sandhya Gupta &amp; Associates</span>
          </a>
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open Navigation Menu"
            className="w-9 h-9 flex flex-col items-end justify-center gap-[5px]"
          >
            <span className="w-5 h-[1.8px] bg-[#141413] rounded-full" />
            <span className="w-5 h-[1.8px] bg-[#141413] rounded-full" />
          </button>
        </header>
        <div className="relative z-10 px-5 pt-7 pb-6">
          <div className="font-mono-tech text-[10px] tracking-[0.13em] text-[#35322E] uppercase">
            SUPREME COURT <span className="text-[#E6511A] mx-1">&bull;</span> HIGH COURT{' '}
            <span className="text-[#E6511A] mx-1">&bull;</span> DISTRICT COURTS
          </div>

          <h1 className="mt-3 font-display uppercase text-[#141413] text-[44px] leading-[0.94] tracking-[-0.01em]">
            <span className="block whitespace-nowrap">SOLVING</span>
            <span className="block whitespace-nowrap">LEGAL MATTERS</span>
            <span className="block whitespace-nowrap">WITH CONFIDENCE</span>
          </h1>

          <p className="mt-4 text-[14.5px] leading-[1.48] text-[#3A3732] max-w-[260px]">
            Advocates, Solicitors &amp; Legal Consultants in Delhi NCR since 2009.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking('Mobile Consultation Request')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white text-[13px] font-semibold shadow-md shadow-[#E6511A]/20"
            >
              <span>Book Consultation</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
            <a
              href="#m-practice"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('m-practice');
              }}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-transparent border border-[#141413]/25 text-[#141413] text-[13px] font-semibold"
            >
              Expertise
            </a>
          </div>

          <div className="mt-4 flex justify-center relative z-10">
            <img
              src="./assets/lady_justice_mobile_full_transparent.png"
              alt="Full-Standing Bronze Lady Justice Statue"
              className="mobile-statue-shadow w-[238px] max-w-full h-auto object-contain -mb-5"
            />
          </div>

          <div className="m-reveal frosted-card relative z-20 rounded-[20px] px-4 py-4 grid grid-cols-3 divide-x divide-[#141413]/10 text-center">
            <div className="px-1">
              <div className="text-[19px] font-bold tracking-[-0.02em] text-[#141413]">3,000+</div>
              <div className="text-[11px] text-[#5B564E] mt-0.5">Clients</div>
              <div className="w-6 h-[2.5px] bg-[#C89B54] rounded-full mx-auto mt-2" />
            </div>
            <div className="px-1">
              <div className="text-[19px] font-bold tracking-[-0.02em] text-[#141413]">89%</div>
              <div className="text-[11px] text-[#5B564E] mt-0.5">Success</div>
              <div className="w-6 h-[2.5px] bg-[#C89B54] rounded-full mx-auto mt-2" />
            </div>
            <div className="px-1">
              <div className="text-[19px] font-bold tracking-[-0.02em] text-[#141413]">Est. 2009</div>
              <div className="text-[11px] text-[#5B564E] mt-0.5">Delhi NCR</div>
              <div className="w-6 h-[2.5px] bg-[#C89B54] rounded-full mx-auto mt-2" />
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE SECTION 02 — PRACTICE AREAS ACCORDION DOSSIERS */}
      <section id="m-practice" className="relative overflow-hidden bg-[#0D0B0A]">
        <div className="marquee-wrap bg-[#E6511A] text-[#141210] py-2 overflow-hidden select-none">
          <div className="marquee-track font-display text-[12.5px] tracking-[0.06em] uppercase">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-4 pr-4" aria-hidden={dupIdx === 1 || undefined}>
                <span>SUPREME COURT</span><span>+</span><span>MATRIMONIAL</span><span>+</span><span>CRIMINAL</span><span>+</span><span>RERA</span><span>+</span>
                <span>SUPREME COURT</span><span>+</span><span>MATRIMONIAL</span><span>+</span><span>CRIMINAL</span><span>+</span><span>RERA</span><span>+</span>
              </div>
            ))}
          </div>
        </div>

        <div className="practice-surface grain-dark relative px-5 pt-8 pb-7">
          <div className="relative z-10">
            <div className="m-reveal">
              <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9A938A] uppercase">01 &mdash; 04 / LEGAL DOSSIERS</div>
              <h2 className="mt-2 font-display uppercase text-[50px] leading-[0.94]">
                <span className="block text-[#F5F2EB]">PRACTICE AREAS</span>
                <span className="block text-[#E6511A]">THAT PROTECT</span>
              </h2>
            </div>

            <div className="m-reveal mt-7 space-y-3.5">
              {DOSSIERS.map((d) => {
                const isActive = d.id === activeDossierId;
                return (
                  <div key={d.id} className="relative">
                    {isActive ? (
                      <div className="dossier-active-sheet">
                        <div className="flex items-end">
                          <div className="px-3.5 py-1 rounded-t-[9px] bg-[#EFE6CE] font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] text-[#7D4B2A] uppercase">
                            CASE FILE
                          </div>
                          <div className="flex-1 h-[5px] bg-[#C95B2B] rounded-tr-[8px] -ml-1" />
                        </div>
                        <div className="rounded-b-[12px] rounded-tr-[8px] bg-[#EFE6CE] text-[#141413] p-4 shadow-2xl">
                          <div className="flex items-center justify-between gap-2">
                            <div className="font-display text-[21px] tracking-[0.02em] uppercase leading-none">
                              <span className="text-[#E6511A]">{d.num} /</span> <span className="text-[#141413]">{d.label}</span>
                            </div>
                            <span className="px-2 py-0.5 rounded-[4px] border border-[#E6511A]/60 bg-[#E6511A]/10 font-mono-tech text-[8.5px] font-semibold tracking-[0.08em] text-[#A83812] uppercase shrink-0">
                              ACTIVE DOSSIER
                            </span>
                          </div>
                          <div className="mt-3.5 rounded-[10px] bg-white p-4 shadow-sm border border-[#141413]/8">
                            <p className="text-[13px] leading-[1.5] text-[#22201D] font-medium">{d.openText}</p>
                            <div className="mt-3.5 pt-3 border-t border-[#141413]/10 font-mono-tech text-[9px] tracking-[0.12em] text-[#7A756D] uppercase">
                              ADVOCATES &amp; SOLICITORS &middot; EST. 2009
                            </div>
                            <button
                              type="button"
                              onClick={() => onInspectDossier(d)}
                              className="mt-3.5 w-full py-2.5 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white text-[13px] font-semibold shadow-md"
                            >
                              View Practice &rarr;
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button type="button" onClick={() => onSelectDossier(d.id)} className="w-full text-left group">
                        <div className="flex items-end">
                          <div className="px-3.5 py-1 rounded-t-[8px] bg-[#1B1A18] border-t border-l border-r border-white/10 font-mono-tech text-[9px] tracking-[0.12em] text-[#8E877E] uppercase">
                            CASE FILE
                          </div>
                          <div className="flex-1 h-[4px] bg-[#A8481D] rounded-tr-[6px] -ml-1" />
                        </div>
                        <div className="rounded-b-[11px] rounded-tr-[6px] bg-[#1B1A18] border border-white/10 px-4 py-3.5 flex items-center justify-between gap-2 group-hover:border-[#E6511A]/50 transition-colors">
                          <div className="font-display text-[19px] tracking-[0.02em] uppercase leading-none">
                            <span className="text-[#E6511A]">{d.num} /</span> <span className="text-[#F5F2EB]">{d.label}</span>
                          </div>
                          <span className="text-[#E6511A] text-[20px] leading-none font-light">+</span>
                        </div>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-center font-mono-tech text-[9.5px] tracking-[0.16em] text-[#7D7870] uppercase">
              ADVOCATESANDHYAGUPTA.COM &bull; NEW DELHI
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE SECTION 03 — PROCESS & CHAMBERS */}
      <section id="m-process" className="mobile-process-grid relative border-t border-white/10">
        <div className="px-4 pt-6 pb-8">
          <div className="m-reveal relative rounded-[16px] overflow-hidden border border-[#E6511A]/45 shadow-[0_0_32px_rgba(230,81,26,0.18)] bg-[#0C0B09]">
            <div className="relative h-[285px]">
              <img src="./assets/courthouse_backlit.jpg" alt="Delhi NCR Courthouse Backlit" loading="lazy" className="w-full h-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A]/90 via-[#0D0B0A]/20 to-[#0D0B0A]/45" />

              <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-[6px] bg-[#141311]/85 border border-white/15 backdrop-blur-md flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.1em] text-[#F5F2EB] uppercase">
                <span className="w-2 h-2 rounded-full border border-[#E6511A] flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-[#E6511A]" />
                </span>
                <span>DELHI NCR CHAMBERS</span>
              </div>
              <div className="absolute top-3.5 right-3.5 font-mono-tech text-[8px] tracking-[0.12em] text-white/55">HUD / CM-04</div>

              <div className="absolute bottom-7 inset-x-3 grid grid-cols-2 gap-2 z-20">
                {Object.values(CHAMBERS).map((ch) => (
                  <button
                    key={ch.key}
                    type="button"
                    onClick={() => onOpenBooking('Chamber Consultation', ch.selectVal)}
                    className="m-chamber-pill px-2.5 py-2 rounded-[8px] bg-[#161513]/88 hover:border-[#E6511A] border border-white/15 backdrop-blur-md text-left text-[10.5px] font-medium text-[#F5F2EB] flex items-center gap-1.5 transition-all"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E6511A] shrink-0" />
                    <span className="truncate">{ch.mobileLabel}</span>
                  </button>
                ))}
              </div>

              <div className="absolute bottom-2 inset-x-3.5 flex items-center justify-between font-mono-tech text-[7.5px] tracking-[0.12em] text-white/50">
                <span>LAT 28.6139&deg; N</span>
                <span>HUD / CM-04</span>
              </div>
            </div>
          </div>

          <div className="m-reveal mt-8 px-1">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-[10.5px] font-semibold tracking-[0.14em] text-[#E6511A] uppercase">THE WAY WE WORK</span>
              <span className="h-[1px] w-16 bg-gradient-to-r from-[#E6511A] to-transparent" />
            </div>

            <h2 className="mt-3 text-[34px] leading-[1.08] tracking-[-0.02em] text-[#F5F2EB]">
              <span className="block font-serif-ed font-normal">Structured strategy,</span>
              <span className="block font-bold">zero guesswork.</span>
            </h2>

            <div ref={mTimelineRef} className="mt-7 relative pl-7 space-y-5">
              <div className="absolute left-[7px] top-3 bottom-3 w-[2px] bg-[#E6511A]/20 rounded-full" />
              <div
                ref={mSpineFillRef}
                className="absolute left-[7px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-[#E6511A] via-[#F28C63] to-white rounded-full origin-top"
                style={{ transform: 'scaleY(0)' }}
              />
              <span ref={mOrbRef} className="process-orb" aria-hidden="true" />
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === mActiveStepIdx;
                return (
                  <button
                    key={step.num}
                    ref={(el) => {
                      mStepRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => setMActiveStepIdx(idx)}
                    className={`process-step w-full text-left relative flex items-center gap-3 ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="step-dot absolute -left-[26px] w-3 h-3 rounded-full" />
                    <span className="step-num-badge inline-flex items-center justify-center min-w-[34px] h-[24px] px-2 rounded-[6px] text-[13.5px] leading-none shrink-0">
                      {step.num}
                    </span>
                    <span className="step-title text-[14px] font-medium">{step.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-9 flex justify-center">
              <div className="px-5 py-2.5 rounded-full bg-[#F4F2EC] text-[#141413] text-[12px] font-semibold tracking-[0.01em] shadow-[0_0_24px_rgba(244,242,236,0.22)]">
                EST. 2009 <span className="mx-1.5 text-[#8A847C]">&middot;</span> 10+ Attorneys{' '}
                <span className="mx-1.5 text-[#8A847C]">&middot;</span> 89% Success
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE SECTION 04 — CLIENT VOICES CAROUSEL & STACKED KINETIC FOOTER */}
      <section id="m-testimonials" className="bg-[#11100E] border-t border-white/10">
        <div className="m-reveal py-7">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#1C1A17] border border-white/15 font-mono-tech text-[9.5px] tracking-[0.14em] text-[#E6E2DA] uppercase">
              <span className="text-[#F5F2EB]">&#10022;</span> CLIENT VOICES
            </span>
          </div>

          <div onScroll={handleCarouselScroll} className="mt-5 flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6">
            <article className="snap-center shrink-0 w-[82%] rounded-[14px] bg-[#F4F2EC] text-[#141413] p-6 shadow-xl flex flex-col justify-between min-h-[218px]">
              <div>
                <div className="font-serif-ed text-[46px] leading-[0.65] font-bold text-[#E6511A]">&ldquo;</div>
                <p className="mt-3 font-serif-ed font-bold text-[19px] leading-[1.32] text-[#141413]">
                  Mrs. Sandhya guided me well and hand held the process proactively. All the paperwork and guidance was taken care of in an organised manner.
                </p>
              </div>
              <div className="mt-6 flex items-end justify-between gap-2">
                <div>
                  <div className="text-[12px] font-bold text-[#141413]">Ankita Singh</div>
                  <div className="text-[10.5px] text-[#6B655D]">Client &middot; Legal Advisory</div>
                </div>
                <div className="text-[#E6511A] text-[13px] tracking-[0.06em]">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              </div>
            </article>

            <article className="snap-center shrink-0 w-[82%] rounded-[14px] bg-[#E6511A] text-white p-6 shadow-xl flex flex-col justify-between min-h-[218px]">
              <div>
                <div className="font-serif-ed text-[46px] leading-[0.65] font-bold text-white/95">&ldquo;</div>
                <p className="mt-3 font-serif-ed font-bold text-[19px] leading-[1.32] text-[#141413]">
                  Incredibly amazing and professional team with top notch expertise in all matters. Much recommended law firm.
                </p>
              </div>
              <div className="mt-6 flex items-end justify-between gap-2">
                <div>
                  <div className="text-[12px] font-bold text-[#141413]">Vivek Rajoria</div>
                  <div className="text-[10.5px] text-[#141413]/75">Client &middot; Supreme Court Counsel</div>
                </div>
                <div className="text-white text-[13px] tracking-[0.06em]">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              </div>
            </article>

            <article className="snap-center shrink-0 w-[82%] rounded-[14px] bg-[#171614] text-[#F5F2EB] border border-[#6E5835]/80 p-6 shadow-xl flex flex-col justify-between min-h-[218px]">
              <div>
                <div className="font-serif-ed text-[46px] leading-[0.65] font-bold text-[#C89B54]">&ldquo;</div>
                <p className="mt-3 font-serif-ed font-bold text-[19px] leading-[1.32] text-[#F5F2EB]">
                  Environment of the law firm was very amicable and sociable. Sandhya ma&apos;am heard my problems carefully and gave me the right solution.
                </p>
              </div>
              <div className="mt-6 flex items-end justify-between gap-2">
                <div>
                  <div className="text-[12px] font-bold text-[#F5F2EB]">Devanand Kashyap</div>
                  <div className="text-[10.5px] text-[#9A938A]">Client &middot; Civil Defense</div>
                </div>
                <div className="text-[#C89B54] text-[13px] tracking-[0.06em]">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              </div>
            </article>

            <article className="snap-center shrink-0 w-[82%] rounded-[14px] bg-[#1E1C19] text-[#F5F2EB] border border-white/15 p-6 shadow-xl flex flex-col justify-between min-h-[218px]">
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#E6511A] uppercase">3,000+ HAPPY CLIENTS &bull; 89% SUCCESS RATIO</div>
                <p className="mt-3 font-serif-ed font-bold text-[19px] leading-[1.32]">
                  Founded in 2009 and led by Advocate Sandhya Gupta — single-window legal solutions across Delhi NCR.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenStories}
                className="mt-5 w-full py-2.5 rounded-full bg-[#E6511A] text-white font-mono-tech text-[10.5px] uppercase tracking-[0.1em]"
              >
                Read All Client Stories &rarr;
              </button>
            </article>
          </div>

          <div className="mt-4 flex flex-col items-center gap-1.5">
            <div id="mobileCarouselDots" className="flex items-center gap-2">
              {[0, 1, 2, 3].map((dotIdx) => (
                <span key={dotIdx} className={`carousel-dot ${carouselIdx === dotIdx ? 'is-active' : ''}`} />
              ))}
            </div>
            <div className="font-mono-tech text-[9px] tracking-[0.16em] text-[#7D7870] uppercase">SWIPE FOR MORE &rarr;</div>
          </div>
        </div>

        <footer id="m-contact">
          <div className="mobile-kinetic-bg relative overflow-hidden pt-2 pb-1 text-center select-none">
            <div className="font-display uppercase text-white text-[72px] leading-[0.88] tracking-[0.01em]">
              {[0, 1, 2, 3, 4].map((idx) => (
                <div key={idx}>LET&apos;S TALK</div>
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-7 flex justify-center z-20 px-4">
              <button
                type="button"
                onClick={() => onOpenBooking('Confidential Legal Call')}
                className="px-7 py-3.5 rounded-full bg-[#11100E] hover:bg-[#1E1C19] text-white text-[14px] font-semibold shadow-2xl border border-white/15 transition-transform active:scale-[0.98]"
              >
                Book Confidential Call &rarr;
              </button>
            </div>
          </div>

          <div className="bg-[#181310] px-5 pt-6 pb-5 text-center space-y-2.5 text-[12px] text-[#D8D3CA]">
            <button type="button" onClick={() => onCopy('+91 9911077828')} className="inline-flex items-center gap-2 hover:text-white">
              <span>&#9742;</span>
              <span>+91 9911077828</span>
            </button>
            <div>
              <button type="button" onClick={() => onCopy('lawyersandhya@gmail.com')} className="inline-flex items-center gap-2 hover:text-white">
                <span>&#9993;</span>
                <span>lawyersandhya@gmail.com</span>
              </button>
            </div>
            <div className="text-[11px] text-[#B9B3AA]">&#9678; Preet Vihar &middot; Supreme Court &middot; Tis Hazari &middot; Karkardooma</div>
            <div className="pt-3 mt-3 border-t border-white/10 text-[10.5px] text-[#8A847C]">
              &copy; 2009&ndash;2026 Advocate Sandhya Gupta &amp; Associates
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}
