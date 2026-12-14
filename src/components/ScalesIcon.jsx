export default function ScalesIcon({ className = 'w-5 h-5 text-[#EAE6DD]', strokeMain = '3.2', strokePans = '2.6' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 8V54M14 18H50M22 54H42" stroke="currentColor" strokeWidth={strokeMain} strokeLinecap="round" />
      <path
        d="M16 18L9 36H23L16 18ZM48 18L41 36H55L48 18Z"
        stroke="currentColor"
        strokeWidth={strokePans}
        strokeLinejoin="round"
      />
    </svg>
  );
}
