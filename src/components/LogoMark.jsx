const LogoMark = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <defs>
      <linearGradient id="dropGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f3d27a" />
        <stop offset="1" stopColor="#c97a17" />
      </linearGradient>
    </defs>
    <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeOpacity="0.25" />
    <path d="M20 7c4.8 6.4 8.5 11 8.5 15.6A8.5 8.5 0 0 1 11.5 22.6C11.5 18 15.2 13.4 20 7z" fill="url(#dropGrad)" />
    <path d="M16.2 23.4a4 4 0 0 0 3.4 3.7" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" fill="none" />
  </svg>
);

export default LogoMark;
