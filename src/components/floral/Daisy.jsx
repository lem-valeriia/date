export default function Daisy({ className = '', size = 40 }) {
  const petals = 8
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {Array.from({ length: petals }).map((_, i) => {
        const angle = (i * 360) / petals
        return (
          <ellipse
            key={i}
            cx="20"
            cy="10"
            rx="5"
            ry="9"
            fill="#fffbf3"
            stroke="#f5d99a"
            strokeWidth="0.5"
            transform={`rotate(${angle} 20 20)`}
          />
        )
      })}
      <circle cx="20" cy="20" r="6" fill="#e8c874" />
      <circle cx="18" cy="19" r="1" fill="#d4ad4f" opacity="0.5" />
    </svg>
  )
}
