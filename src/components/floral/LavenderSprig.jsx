export default function LavenderSprig({ className = '', flip = false }) {
  return (
    <svg
      className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
      viewBox="0 0 48 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M24 78V28"
        stroke="#8b7aa8"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <ellipse cx="24" cy="18" rx="6" ry="10" fill="#c4b4de" opacity="0.9" />
      <ellipse cx="18" cy="26" rx="5" ry="8" fill="#a894c8" opacity="0.85" />
      <ellipse cx="30" cy="26" rx="5" ry="8" fill="#a894c8" opacity="0.85" />
      <ellipse cx="24" cy="34" rx="5" ry="7" fill="#ddd2ee" />
      <ellipse cx="16" cy="38" rx="4" ry="6" fill="#c4b4de" opacity="0.8" />
      <ellipse cx="32" cy="38" rx="4" ry="6" fill="#c4b4de" opacity="0.8" />
      <circle cx="24" cy="12" r="2" fill="#e8c874" opacity="0.7" />
    </svg>
  )
}
