import { useState } from 'react';
import {
  CASE_RECORD_DATA,
  CHAMBERS,
  DESKTOP_NAV_LINKS,
  DOSSIERS,
  PROCESS_STEPS
} from '../data/firmData';
import ScalesIcon from './ScalesIcon';

export default function DesktopExperience({
  activeNav,
  onNavigate,
  activeDossierId,
  onSelectDossier,
  onInspectDossier,
  onOpenBooking,
  onOpenStories,
  onCopy
}) {
  const [activeBarYear, setActiveBarYear] = useState('2026');
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activeChamberKey, setActiveChamberKey] = useState('sc');

  const activeBar = CASE_RECORD_DATA.find((b) => b.year === activeBarYear) || CASE_RECORD_DATA[5];
  const activeChamber = CHAMBERS[activeChamberKey];

  const handleNavClick = (e, id) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <div className="desktop-only">
      {/* STICKY DESKTOP NAVIGATION HEADER */}
      <header className="desktop-header text-[#141413]">
        <div className="max-w-[1380px] mx-auto px-8 lg:px-12 h-[74px] flex items-center justify-between gap-4">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="flex items-center gap-2.5 shrink-0 group">
            <img
              src="./assets/scales_logo_transparent.png"
              alt="Sandhya Gupta & Associates Scales Emblem"
              className="w-9 h-9 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <div className="font-serif-ed font-semibold text-[18px] tracking-[-0.01em] text-[#141413]">
                Sandhya Gupta &amp; Associates
              </div>
              <div className="font-mono-tech text-[9.5px] tracking-[0.22em] text-[#66615A] uppercase">DELHI NCR</div>
            </div>
          </a>

          <nav aria-label="Primary Navigation" className="flex items-center gap-2 text-[13.5px] font-medium">
            {DESKTOP_NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`nav-pill-link ${activeNav === link.id ? 'is-active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => onOpenBooking('General Legal Consultation')}
            className="px-5 py-2.5 rounded-full bg-[#141413] hover:bg-[#2A2825] text-[#F6F5F1] text-[13px] font-medium tracking-[0.01em] transition-all shadow-sm"
          >
            Book Appointment
          </button>
        </div>
      </header>

      {/* DESKTOP SECTION 01 — HERO */}
      <section id="home" className="hero-surface grain-light relative text-[#141413] overflow-hidden scroll-mt-[74px]">
        <div className="relative max-w-[1380px] mx-auto px-8 lg:px-12 pt-14 lg:pt-16 pb-12 min-h-[670px] flex flex-col justify-between">
          <div className="grid grid-cols-12 gap-8 items-start relative">
            <div className="col-span-7 relative z-10 flex flex-col justify-between">
              <h1 className="font-display uppercase text-[#141413] text-[86px] xl:text-[98px] leading-[0.92] tracking-[-0.01em] select-none">
                <span className="block whitespace-nowrap">SOLVING LEGAL</span>
                <span className="block whitespace-nowrap">MATTERS WITH</span>
                <span className="block whitespace-nowrap">CONFIDENCE</span>
              </h1>

              <div className="relative z-30 mt-8 max-w-[400px]">
                <p className="text-[16px] leading-[1.55] text-[#2F2D29]">
                  Advocates, Solicitors &amp; Legal Consultants &mdash; Member of Hon&apos;ble Supreme Court, Delhi High Court &amp; District Court Bar Associations since 2009.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenBooking('Supreme Court / High Court Consultation')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white text-[13.5px] font-medium transition-all shadow-md shadow-[#E6511A]/20"
                  >
                    <span>Book Consultation</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                  <a
                    href="#practice"
                    onClick={(e) => handleNavClick(e, 'practice')}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#F5F3EE]/85 hover:bg-white border border-[#141413]/15 text-[#141413] text-[13.5px] font-medium transition-all"
                  >
                    Our Expertise
                  </a>
                </div>
              </div>
            </div>

            <div className="col-span-5 relative z-30 flex flex-col items-end justify-between min-h-[520px] pt-2">
              <div className="text-right">
                <div className="font-display text-[66px] leading-[0.92] text-[#141413]">3,000+</div>
                <div className="mt-2 text-[13px] text-[#5B564E]">
                  Clients Served <span className="mx-1 text-[#E6511A]">&bull;</span> 89% Success Ratio
                </div>
              </div>

              <div className="frosted-card rounded-[18px] p-5 w-full max-w-[318px] mt-auto">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[13px] font-medium text-[#1D1C19]">Case Resolution Record</span>
                  <span className="font-mono-tech text-[10.5px] px-2 py-0.5 rounded-full bg-[#141413]/8 text-[#4A443C]">
                    {activeBar.year}: {activeBar.rate}
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-2.5 items-end h-[118px]">
                  {CASE_RECORD_DATA.map((item) => {
                    const isActive = item.year === activeBarYear;
                    return (
                      <button
                        key={item.year}
                        type="button"
                        onMouseEnter={() => setActiveBarYear(item.year)}
                        onClick={() => setActiveBarYear(item.year)}
                        onFocus={() => setActiveBarYear(item.year)}
                        className={`case-bar-col flex flex-col items-center gap-2 h-full focus:outline-none group ${isActive ? 'is-active' : ''}`}
                      >
                        <div className="w-full flex-1 rounded-[7px] bg-[#141413]/[0.07] relative overflow-hidden flex items-end">
                          <div className="case-bar-fill w-full rounded-[6px]" style={{ height: `${item.pct}%` }} />
                        </div>
                        <span className="font-mono-tech text-[9.5px] text-[#6D6860] group-hover:text-[#141413]">{item.year}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-20 pointer-events-none flex justify-center">
            <img
              src="./assets/lady_justice_transparent.png"
              alt="Antique Bronze Lady Justice Statue"
              className="statue-shadow w-[475px] xl:w-[515px] max-w-full h-auto object-contain object-bottom translate-x-[7%]"
            />
          </div>

          <div className="relative z-30 pt-4">
            <div className="font-mono-tech text-[11px] tracking-[0.16em] text-[#4C4841] uppercase">
              SUPREME COURT <span className="mx-1.5 text-[#9C968D]">&middot;</span> HIGH COURT{' '}
              <span className="mx-1.5 text-[#9C968D]">&middot;</span> DISTRICT COURTS
            </div>
          </div>
        </div>
      </section>

      {/* DESKTOP SECTION 02 — PRACTICE AREAS */}
      <section id="practice" className="relative overflow-hidden scroll-mt-[74px]">
        <div className="marquee-wrap bg-[#E6511A] text-[#141210] py-2.5 border-y border-[#141210]/15 overflow-hidden select-none">
          <div className="marquee-track font-mono-tech text-[13px] font-semibold tracking-[0.12em] uppercase">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex items-center gap-6 pr-6" aria-hidden={dupIdx === 1 || undefined}>
                <span>SUPREME COURT</span><span>+</span><span>DELHI HIGH COURT</span><span>+</span><span>MATRIMONIAL</span><span>+</span>
                <span>CRIMINAL DEFENSE</span><span>+</span><span>CORPORATE</span><span>+</span><span>RERA</span><span>+</span>
                <span>SUPREME COURT</span><span>+</span><span>DELHI HIGH COURT</span><span>+</span><span>MATRIMONIAL</span><span>+</span>
                <span>CRIMINAL DEFENSE</span><span>+</span><span>CORPORATE</span><span>+</span><span>RERA</span><span>+</span>
              </div>
            ))}
          </div>
        </div>

        <div className="practice-surface grain-dark relative py-20 lg:py-24">
          <div className="relative z-10 max-w-[1380px] mx-auto px-8 lg:px-12">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10 font-mono-tech text-[11px] tracking-[0.14em] uppercase">
              <span className="text-[#9E9890]">SANDHYA GUPTA &amp; ASSOCIATES &mdash; ADVOCATES &amp; LEGAL CONSULTANTS</span>
              <span className="text-[#8E877E]">
                01 &mdash; 04 / <span className="text-[#E6511A]">LEGAL DOSSIERS</span>
              </span>
            </div>

            <div className="mt-11 flex items-end justify-between gap-6">
              <div>
                <h2 className="font-display uppercase text-[78px] lg:text-[86px] leading-[0.92]">
                  <span className="block text-[#F5F2EB]">PRACTICE AREAS</span>
                  <span className="block text-[#E6511A]">THAT PROTECT</span>
                </h2>
                <div className="mt-5 pt-3 border-t border-white/10 inline-block font-mono-tech text-[11px] tracking-[0.14em] text-[#8E877E] uppercase">
                  [ CASE FILES &mdash; PRACTICE PORTFOLIO // EST. 2009 ]
                </div>
              </div>
              <p className="text-[13px] font-mono-tech text-[#8E877E] max-w-[300px]">
                Select any confidential dossier below to inspect jurisdiction &amp; litigation brief.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-4 gap-7">
              {DOSSIERS.map((d) => {
                const isActive = d.id === activeDossierId;
                return (
                  <div
                    key={d.id}
                    className="dossier-card"
                    onClick={() => {
                      if (!isActive) onSelectDossier(d.id);
                    }}
                  >
                    {isActive ? (
                      <>
                        <div className="inline-flex items-center self-start px-3.5 py-1.5 rounded-t-[8px] bg-[#EFE6CE] border-b border-[#E5D8B8]">
                          <span className="font-display text-[14px] tracking-[0.03em] text-[#C94B1D] uppercase">{d.tab}</span>
                        </div>
                        <div className="relative rounded-b-[10px] rounded-tr-[10px] bg-[#EFE6CE] text-[#1D1B18] min-h-[300px] flex flex-col justify-between overflow-hidden shadow-2xl border border-[#DED0AE]">
                          <div className="mx-2.5 mt-2 bg-[#FAF9F6] rounded-t-[4px] px-4 pt-4 pb-5 shadow-sm border border-[#E6DFD0] relative z-10">
                            <p className="text-[12.5px] leading-[1.48] text-[#2B2926] font-medium">{d.openText}</p>
                          </div>
                          <div className="mx-6 h-2.5 bg-[#D85A34] rounded-t-[2px] -mt-2 relative z-10" />
                          <div className="relative z-20 bg-[#EFE6CE] px-4 pt-5 pb-4 border-t border-[#D9CAA8] flex-1 flex flex-col justify-between">
                            <span className="absolute left-2.5 top-5 w-2.5 h-2.5 rounded-full bg-[#3A352E] ring-2 ring-[#C9B996]" />
                            <span className="absolute left-2.5 bottom-16 w-2.5 h-2.5 rounded-full bg-[#3A352E] ring-2 ring-[#C9B996]" />
                            <div className="self-end -mr-2 mt-1 rotate-[11deg] border-[1.5px] border-[#C6472A]/75 px-2.5 py-0.5 font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] text-[#C6472A]/85 uppercase select-none">
                              DOSSIER // ACTIVE
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onInspectDossier(d);
                              }}
                              className="mt-6 w-full py-2.5 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white text-[13px] font-semibold shadow-md"
                            >
                              View Practice &rarr;
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div
                          className="inline-flex items-center self-start px-3.5 py-1.5 rounded-t-[8px]"
                          style={{ background: d.closedBg, filter: 'brightness(0.92)' }}
                        >
                          <span className="font-display text-[14px] tracking-[0.03em] text-[#F5F2EB] uppercase">{d.tab}</span>
                        </div>
                        <div
                          className="folder-spine relative rounded-b-[10px] rounded-tr-[10px] min-h-[300px] p-6 flex flex-col justify-between border border-white/10 shadow-xl"
                          style={{ background: d.closedBg }}
                        >
                          <div className="font-mono-tech text-[11px] leading-[1.85] tracking-[0.08em] text-[#E6E2DA]/85 uppercase pl-2">
                            {d.closedLines.map((line) => (
                              <div key={line}>{line}</div>
                            ))}
                          </div>
                          {d.accentStyle === 'clip' ? (
                            <img
                              src="./assets/brass_paperclip.svg"
                              alt=""
                              aria-hidden="true"
                              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1.5 w-11 h-5 pointer-events-none"
                            />
                          ) : (
                            <>
                              <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-white/20 rotate-45 pointer-events-none" />
                              <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/20 -rotate-45 pointer-events-none" />
                            </>
                          )}
                          <div className="pl-2 font-mono-tech text-[10px] tracking-[0.14em] text-white/40 uppercase">
                            CLICK TO OPEN DOSSIER &rarr;
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* DESKTOP SECTION 03 — PROCESS & CHAMBERS */}
      <section id="process" className="relative bg-[#11100E] border-t border-white/10 overflow-hidden scroll-mt-[74px]">
        <div className="border-b border-white/10 bg-[#0D0C0A]">
          <div className="max-w-[1380px] mx-auto px-8 lg:px-12 h-14 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ScalesIcon />
              <div className="leading-none">
                <div className="font-serif-ed text-[13px] tracking-[0.06em] text-[#F5F2EB] uppercase">SANDHYA GUPTA</div>
                <div className="font-mono-tech text-[8.5px] tracking-[0.18em] text-[#8A847C] uppercase mt-0.5">&amp; ASSOCIATES</div>
              </div>
            </div>
            <div className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[#8A847C] uppercase">
              PROCESS &amp; CHAMBERS // SECTION 03
            </div>
            <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.14em] text-[#7D7870] uppercase">
              <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="hover:text-white">OVERVIEW</a>
              <span>&bull;</span>
              <a href="#practice" onClick={(e) => handleNavClick(e, 'practice')} className="hover:text-white">PRACTICE</a>
              <span>&bull;</span>
              <span className="text-[#F5F2EB]">PROCESS &amp; CHAMBERS</span>
              <span>&bull;</span>
              <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="hover:text-white">CONTACT</a>
            </div>
          </div>
        </div>

        <div id="chambers" className="grid grid-cols-12 min-h-[680px] scroll-mt-[74px]">
          <div className="col-span-6 px-14 xl:px-16 py-16 flex flex-col justify-between border-r border-white/10">
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-[6px] bg-[#E6511A] font-mono-tech text-[10.5px] font-semibold tracking-[0.14em] text-white uppercase">
                THE WAY WE WORK
              </span>
              <h2 className="mt-6 font-serif-ed text-[52px] xl:text-[56px] leading-[1.06] tracking-[-0.015em]">
                <span className="block font-bold text-[#F5F2EB]">Structured strategy,</span>
                <span className="block italic font-semibold text-[#E6511A]">zero guesswork.</span>
              </h2>
              <div className="mt-10 relative pl-7 space-y-6">
                <div className="absolute left-[7px] top-2 bottom-4 w-[1.5px] bg-gradient-to-b from-[#E6511A] via-[#E6511A]/85 to-[#E6511A]/35" />
                {PROCESS_STEPS.map((step, idx) => (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`process-step w-full text-left relative group ${activeStepIdx === idx ? 'is-active' : ''}`}
                  >
                    <span className="step-dot absolute -left-[25px] top-1.5 w-3 h-3 rounded-full ring-4 ring-[#E6511A]/20" />
                    <div className="text-[15.5px] font-medium text-[#F5F2EB]">
                      <span className="text-[#E6511A] font-mono-tech font-semibold">{step.num} &mdash;</span> {step.title}
                    </div>
                    <p className="mt-1 text-[13px] text-[#928C84]">{step.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-11 bg-[#F2EFE9] text-[#141413] rounded-[14px] px-6 py-5 max-w-[440px] shadow-xl">
              <div className="grid grid-cols-3 gap-4 items-center">
                <div>
                  <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#6B655D] uppercase">EST.</div>
                  <div className="font-serif-ed font-bold text-[26px] leading-tight">2009</div>
                </div>
                <div className="border-l border-[#141413]/12 pl-4">
                  <div className="font-serif-ed font-bold text-[26px] leading-tight">10+</div>
                  <div className="text-[10.5px] text-[#5B564E] mt-0.5 leading-tight">Experienced Attorneys</div>
                </div>
                <div className="border-l border-[#141413]/12 pl-4">
                  <div className="font-serif-ed font-bold text-[26px] leading-tight">89%</div>
                  <div className="text-[10.5px] text-[#5B564E] mt-0.5 leading-tight">Success Ratio</div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-6 relative bg-[#0C0B09] overflow-hidden select-none">
            <img
              src="./assets/courthouse_backlit.jpg"
              alt="Neoclassical Courthouse Facade"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#11100E]/50 via-transparent to-[#0D0B0A]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B0A]/80 via-transparent to-[#0D0B0A]/45" />

            <div className="absolute top-6 left-6 z-20 font-mono-tech text-[10.5px] tracking-[0.16em] text-[#D8D3CA]/80 uppercase leading-relaxed">
              <div>CHAMBER TELEMETRY //</div>
              <div>DELHI NCR JURISDICTION</div>
            </div>

            <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="42" y1="41" x2="32" y2="32" stroke="rgba(245,242,235,0.75)" strokeWidth="0.22" />
              <line x1="57" y1="49" x2="67" y2="43" stroke="rgba(245,242,235,0.75)" strokeWidth="0.22" />
              <line x1="44" y1="66" x2="34" y2="60" stroke="rgba(245,242,235,0.75)" strokeWidth="0.22" />
              <line x1="69" y1="64" x2="69" y2="71" stroke="rgba(245,242,235,0.75)" strokeWidth="0.22" />
            </svg>

            {Object.values(CHAMBERS).map((ch) => (
              <div key={ch.key}>
                <button
                  type="button"
                  onClick={() => setActiveChamberKey(ch.key)}
                  aria-label={ch.pinLabel}
                  className={`chamber-pin absolute ${ch.pinPos} -translate-x-1/2 -translate-y-1/2 z-30`}
                >
                  <span className="relative flex items-center justify-center w-9 h-9">
                    <span className="reticle-ring absolute inset-0 rounded-full border border-white/75" />
                    <span className="w-4 h-4 rounded-full border border-[#E6511A] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveChamberKey(ch.key)}
                  className={`chamber-label ${activeChamberKey === ch.key ? 'is-active' : ''} absolute ${ch.labelPos} z-30 px-3 py-1.5 rounded-[7px] bg-[#141311]/85 border backdrop-blur-md text-[11px] font-medium text-[#F5F2EB] flex items-center gap-2 shadow-lg`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E6511A]" />
                  <span>{ch.badgeLabel}</span>
                </button>
              </div>
            ))}

            <div className="absolute bottom-5 left-5 right-5 z-30 rounded-[10px] bg-[#11100E]/88 border border-white/15 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <div className="font-mono-tech text-[11px] text-[#E6511A] uppercase tracking-[0.12em]">
                  {activeChamber.title}
                </div>
                <div className="text-[12px] text-[#D8D3CA] mt-0.5">{activeChamber.meta}</div>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking('Chamber Consultation', activeChamber.selectVal)}
                className="px-3.5 py-1.5 rounded-full bg-[#E6511A] hover:bg-[#CF4410] text-white font-mono-tech text-[10.5px] uppercase shrink-0"
              >
                Schedule Here &rarr;
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#0D0C0A]">
          <div className="max-w-[1380px] mx-auto px-8 lg:px-12 h-11 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-[#7A756D] uppercase">
            <span>LAT 28.6139&deg; N / LON 77.2090&deg; E</span>
            <a href="#testimonials" onClick={(e) => handleNavClick(e, 'testimonials')} className="hover:text-[#F5F2EB]">
              SCROLL FOR DETAILED BRIEFS &darr;
            </a>
            <span>03 / 06</span>
          </div>
        </div>
      </section>

      {/* DESKTOP SECTION 04 — CLIENT VOICES & KINETIC FOOTER */}
      <section id="testimonials" className="bento-grid-bg relative pt-20 pb-20 border-t border-white/10 scroll-mt-[74px]">
        <div className="max-w-[1380px] mx-auto px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] text-[#9A938A] uppercase">
                <svg className="w-3.5 h-3.5 text-[#C89B54]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="8" r="5" />
                  <path d="M9 13l-1 8 4-2 4 2-1-8" />
                </svg>
                <span>[ 03 // TESTIMONIALS ]</span>
              </div>
              <h2 className="mt-2 font-display uppercase text-[68px] leading-[0.94] text-[#F5F2EB]">CLIENT VOICES</h2>
            </div>
            <div className="text-right">
              <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#9A938A] uppercase">
                3,000+ HAPPY CLIENTS <span className="mx-1.5 text-[#E6511A]">&bull;</span> 89% SUCCESS RATIO
              </div>
              <button
                type="button"
                onClick={onOpenStories}
                className="mt-2.5 inline-flex items-center px-3.5 py-1.5 rounded-[5px] border border-white/20 hover:border-white/50 hover:bg-white/5 font-mono-tech text-[10.5px] tracking-[0.1em] text-[#E6E2DA] uppercase"
              >
                [ READ ALL CLIENT STORIES &rarr; ]
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6">
            <article className="rounded-[12px] bg-[#F4F2EC] text-[#141413] p-8 flex flex-col justify-between min-h-[268px] shadow-xl">
              <div>
                <div className="flex items-start justify-between">
                  <span className="font-serif-ed text-[44px] leading-none font-bold">&ldquo;</span>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#6E6A63] uppercase">01 // DISPUTE RESOLUTION</span>
                </div>
                <div className="flex items-center gap-1 text-[#141413] text-[13px] mt-1">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p className="mt-4 text-[19px] font-semibold leading-[1.38]">
                  Mrs. Sandhya guided me well and hand held the process proactively. All the paperwork and guidance was taken care of in an organised manner.
                </p>
              </div>
              <div className="mt-7 pt-4 border-t border-[#141413]/10">
                <div className="text-[12.5px] font-bold tracking-[0.06em] uppercase">ANKITA SINGH</div>
                <div className="text-[11.5px] text-[#68635B] mt-0.5">Client &middot; Divorce &amp; Family Law</div>
              </div>
            </article>

            <article className="rounded-[12px] bg-[#E6511A] text-white p-8 flex flex-col justify-between min-h-[268px] shadow-xl">
              <div>
                <div className="flex items-start justify-between">
                  <span className="font-serif-ed text-[44px] leading-none font-bold text-white/95">&ldquo;</span>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-white/80 uppercase">02 // LITIGATION</span>
                </div>
                <div className="flex items-center gap-1 text-white text-[13px] mt-1">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p className="mt-4 text-[19px] font-semibold leading-[1.38]">
                  Incredibly amazing and professional team with top notch expertise in all matters. Worth every single penny to finalize my high contentious divorce case.
                </p>
              </div>
              <div className="mt-7 pt-4 border-t border-white/20">
                <div className="text-[12.5px] font-bold tracking-[0.06em] uppercase">VIVEK RAJORIA</div>
                <div className="text-[11.5px] text-white/85 mt-0.5">Client &middot; Contested Divorce &amp; Litigation</div>
              </div>
            </article>

            <article className="rounded-[12px] bg-[#171614] text-[#F5F2EB] border border-[#6E5835]/75 p-8 flex flex-col justify-between min-h-[268px] shadow-xl">
              <div>
                <div className="flex items-start justify-between">
                  <span className="font-serif-ed text-[44px] leading-none font-bold text-[#C89B54]">&ldquo;</span>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#8E877E] uppercase">03 // CIVIL DEFENSE</span>
                </div>
                <div className="flex items-center gap-1 text-[#C89B54] text-[13px] mt-1">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p className="mt-4 text-[19px] font-semibold leading-[1.38]">
                  Environment of the law firm was very amicable and sociable. Sandhya ma&apos;am heard my problems carefully and gave me the right solution.
                </p>
              </div>
              <div className="mt-7 pt-4 border-t border-white/10">
                <div className="text-[12.5px] font-bold tracking-[0.06em] uppercase">DEVANAND KASHYAP</div>
                <div className="text-[11.5px] text-[#928C84] mt-0.5">Client &middot; Legal Advisory &amp; Resolution</div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <footer id="contact" className="kinetic-footer-bg relative overflow-hidden scroll-mt-[74px]">
        <div className="relative py-7 overflow-hidden select-none">
          {[
            'kinetic-row-left font-display uppercase text-[124px] kinetic-text-solid',
            'kinetic-row-right font-display uppercase text-[124px] kinetic-text-solid -mt-1',
            'kinetic-row-left font-display uppercase text-[124px] kinetic-text-outline-mid -mt-1',
            'kinetic-row-right font-display uppercase text-[124px] kinetic-text-outline-fade -mt-1'
          ].map((rowCls, rIdx) => (
            <div key={rIdx} className={rowCls}>
              {[0, 1, 2].map((sIdx) => (
                <span key={sIdx} className="pr-8">
                  LET&apos;S TALK &nbsp; LET&apos;S TALK &nbsp; LET&apos;S TALK
                </span>
              ))}
            </div>
          ))}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4">
            <button
              type="button"
              onClick={() => onOpenBooking('Confidential Legal Call')}
              className="px-10 py-4 rounded-full bg-[#11100E] hover:bg-[#1E1C19] text-white text-[16px] font-semibold shadow-2xl border border-white/15 transition-all hover:scale-[1.03]"
            >
              Book Confidential Call &rarr;
            </button>
            <div className="mt-2.5 font-mono-tech text-[10px] tracking-[0.16em] text-white/90 uppercase bg-[#11100E]/45 backdrop-blur-sm px-3 py-1 rounded-full">
              STRICT PRIVACY GUARANTEED &middot; PRIVILEGED CONSULTATION
            </div>
          </div>
        </div>
        <div className="bg-[#0B0A09] border-t border-white/10">
          <div className="max-w-[1380px] mx-auto px-8 lg:px-12 py-6 flex items-center justify-between gap-4">
            <div>
              <div className="font-display text-[20px] tracking-[0.04em] text-[#F5F2EB] uppercase">SANDHYA GUPTA &amp; ASSOCIATES</div>
              <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#7D7870] uppercase mt-1">NEW DELHI, INDIA</div>
            </div>
            <div className="flex items-center gap-3 text-[12.5px] text-[#B9B3AA]">
              <button type="button" onClick={() => onCopy('+91 9911077828')} className="hover:text-white">
                +91 9911077828
              </button>
              <span className="text-[#E6511A]">&bull;</span>
              <button type="button" onClick={() => onCopy('lawyersandhya@gmail.com')} className="hover:text-white">
                lawyersandhya@gmail.com
              </button>
            </div>
            <div className="text-right">
              <div className="text-[12px] text-[#B9B3AA]">Preet Vihar &bull; Supreme Court &bull; Tis Hazari &bull; Karkardooma</div>
              <div className="font-mono-tech text-[10px] tracking-[0.12em] text-[#7D7870] uppercase mt-1">
                &copy; 2009&ndash;2026 ADVOCATE SANDHYA GUPTA &middot; ALL RIGHTS RESERVED
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
