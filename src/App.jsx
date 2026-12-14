import { useCallback, useEffect, useRef, useState } from 'react';
import BookingModal from './components/BookingModal';
import DesktopExperience from './components/DesktopExperience';
import DossierModal from './components/DossierModal';
import MobileDrawer from './components/MobileDrawer';
import MobileExperience from './components/MobileExperience';
import StoriesModal from './components/StoriesModal';
import Toast from './components/Toast';

function resolveMatterType(topic) {
  if (!topic) return 'Matrimonial';
  const t = topic.toLowerCase();
  if (t.includes('supreme')) return 'Supreme Court';
  if (t.includes('criminal') || t.includes('bail')) return 'Criminal & Bail';
  if (t.includes('rera') || t.includes('property')) return 'Property & RERA';
  if (t.includes('corporate')) return 'Corporate';
  return 'Matrimonial';
}

function resolveChamberLabel(chamber) {
  if (!chamber) return 'Preet Vihar HQ';
  if (chamber.includes('Supreme')) return 'Supreme Court · Ch. 23';
  if (chamber.includes('Tis Hazari')) return 'Tis Hazari · Ch. 189';
  if (chamber.includes('Karkardooma')) return 'Karkardooma · G-401';
  return 'Preet Vihar HQ';
}

export default function App() {
  const [activeDesktopNav, setActiveDesktopNav] = useState('home');
  const [activeMobileNav, setActiveMobileNav] = useState('m-home');
  const [activeDossierId, setActiveDossierId] = useState(0);
  const [modalDossier, setModalDossier] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    matter: 'Matrimonial',
    chamber: 'Preet Vihar HQ'
  });
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const navigateToSection = useCallback((sectionId) => {
    setDrawerOpen(false);
    if (sectionId.startsWith('m-')) {
      setActiveMobileNav(sectionId);
    } else {
      setActiveDesktopNav(sectionId);
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `#${sectionId}`);
      }
    }
  }, []);

  const openBooking = useCallback((topic, chamber) => {
    setDrawerOpen(false);
    setBookingState({
      isOpen: true,
      matter: resolveMatterType(topic),
      chamber: resolveChamberLabel(chamber)
    });
  }, []);

  const closeBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleCopy = useCallback((val) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).catch(() => {});
    }
    setToastMessage(`Copied: ${val}`);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2400);
  }, []);

  // Scroll-spy for Desktop & Mobile navigation highlighting
  useEffect(() => {
    let rafId = null;
    const desktopIds = ['home', 'practice', 'process', 'chambers', 'contact'];
    const mobileIds = ['m-home', 'm-practice', 'm-process', 'm-testimonials', 'm-contact'];

    const updateActiveFromScroll = () => {
      rafId = null;
      const isMobile = window.innerWidth <= 1023;
      const ids = isMobile ? mobileIds : desktopIds;
      const threshold = isMobile ? 100 : 140;

      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.height > 0 && rect.top <= threshold) {
          current = id;
        }
      }

      if (!isMobile && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      } else if (isMobile && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'm-contact';
      }

      if (isMobile) {
        setActiveMobileNav(current);
      } else {
        setActiveDesktopNav(current);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Body scroll lock & Escape key handler for overlays
  useEffect(() => {
    const anyOverlayOpen = bookingState.isOpen || Boolean(modalDossier) || storiesOpen || drawerOpen;
    document.body.classList.toggle('is-modal-open', anyOverlayOpen);

    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (bookingState.isOpen) closeBooking();
      else if (modalDossier) setModalDossier(null);
      else if (storiesOpen) setStoriesOpen(false);
      else if (drawerOpen) setDrawerOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('is-modal-open');
    };
  }, [bookingState.isOpen, modalDossier, storiesOpen, drawerOpen, closeBooking]);

  useEffect(() => () => clearTimeout(toastTimerRef.current), []);

  return (
    <>
      <div id="appShell">
        <DesktopExperience
          activeNav={activeDesktopNav}
          onNavigate={navigateToSection}
          activeDossierId={activeDossierId}
          onSelectDossier={setActiveDossierId}
          onInspectDossier={setModalDossier}
          onOpenBooking={openBooking}
          onOpenStories={() => setStoriesOpen(true)}
          onCopy={handleCopy}
        />

        <MobileExperience
          onNavigate={navigateToSection}
          activeDossierId={activeDossierId}
          onSelectDossier={setActiveDossierId}
          onInspectDossier={setModalDossier}
          onOpenDrawer={() => setDrawerOpen(true)}
          onOpenBooking={openBooking}
          onOpenStories={() => setStoriesOpen(true)}
          onCopy={handleCopy}
        />
      </div>

      <MobileDrawer
        isOpen={drawerOpen}
        activeNav={activeMobileNav}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigateToSection}
        onOpenBooking={(topic) => openBooking(topic)}
      />

      <BookingModal
        isOpen={bookingState.isOpen}
        initialMatter={bookingState.matter}
        initialChamber={bookingState.chamber}
        onClose={closeBooking}
      />

      <DossierModal
        dossier={modalDossier}
        onClose={() => setModalDossier(null)}
        onBook={(matterType) => {
          setModalDossier(null);
          openBooking(matterType);
        }}
        onCopy={handleCopy}
      />

      <StoriesModal isOpen={storiesOpen} onClose={() => setStoriesOpen(false)} />

      <Toast message={toastMessage} />
    </>
  );
}
